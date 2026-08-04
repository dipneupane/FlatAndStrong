import {
  fetchBaseQuery,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import type { BaseQueryFn, FetchArgs } from "@reduxjs/toolkit/query/react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "/api";

let cachedToken: string | null = null;

// Shared refresh promise — ensures only one refresh runs at a time even when
// multiple requests get a 401 simultaneously.
let refreshPromise: Promise<string | null> | null = null;

async function getToken(): Promise<string | null> {
  if (typeof window === "undefined") return null;
  const { getSession } = await import("next-auth/react");
  const session = await getSession();
  const token = session?.accessToken ?? null;
  cachedToken = token;
  return token;
}

/**
 * Force NextAuth to re-evaluate the JWT callback (which will call the refresh
 * endpoint if the access token has expired) and return the new access token.
 * Returns null when the refresh token itself is expired.
 *
 * `getSession()` always hits /api/auth/session (no client-side cache), which
 * runs the JWT callback server-side and sets a new cookie if the token refreshed.
 */
async function forceRefreshToken(): Promise<string | null> {
  if (typeof window === "undefined") return null;
  const { getSession } = await import("next-auth/react");
  const session = await getSession();
  if (!session || session.error === "RefreshTokenExpired") return null;
  const token = session.accessToken ?? null;
  cachedToken = token;
  return token;
}

const baseQueryInstance = fetchBaseQuery({
  baseUrl: API_URL,
  prepareHeaders: async (headers) => {
    const token = cachedToken ?? await getToken();
    if (token) {
      headers.set("authorization", `Bearer ${token}`);
    }
    return headers;
  },
});

export const baseQueryWithAuth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  const result = await baseQueryInstance(args, api, extraOptions);

  if (result.error?.status !== 401) {
    return result;
  }

  // 401 — attempt a token refresh (only one concurrent refresh at a time)
  cachedToken = null;

  if (!refreshPromise) {
    refreshPromise = forceRefreshToken().finally(() => {
      refreshPromise = null;
    });
  }

  const newToken = await refreshPromise;

  if (!newToken) {
    // Refresh token is expired — redirect to login
    if (typeof window !== "undefined") {
      window.location.href = "/login?error=SessionExpired";
    }
    return result;
  }

  // Retry the original request with the refreshed token
  cachedToken = newToken;
  return baseQueryInstance(args, api, extraOptions);
};

export const baseQuery: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = baseQueryWithAuth;
