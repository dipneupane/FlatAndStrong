import {
  fetchBaseQuery,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import type { BaseQueryFn, FetchArgs } from "@reduxjs/toolkit/query/react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "/api";

let cachedToken: string | null = null;

async function getToken(): Promise<string | null> {
  if (typeof window === "undefined") return null;

  const { getSession } = await import("next-auth/react");
  const session = await getSession();

  const token = session?.token?.accessToken ?? null;

  if (token !== cachedToken) {
    cachedToken = token;
  }

  return token;
}

const baseQueryInstance = fetchBaseQuery({
  baseUrl: API_URL,
  prepareHeaders: async (headers) => {
    const token = await getToken();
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

  if (result.error?.status === 401) {
    cachedToken = null;
  }

  return result;
};

export const baseQuery: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = baseQueryWithAuth;
