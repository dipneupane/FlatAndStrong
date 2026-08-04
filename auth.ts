import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import axios from "axios";
import type {
  ApiAuthenticationResponse,
  ApiAuthenticationResponseData,
} from "@/types";
import type { AugmentedJWT } from "@/types/next-auth";
import {
  refreshAccessToken,
} from "@/lib/auth/refresh-token";

/** Decode the exp claim from a JWT access token without a library. */
function decodeAccessTokenExpiry(token: string): number | null {
  try {
    const base64Url = token.split(".")[1];
    if (!base64Url) return null;
    // base64url → base64
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(Buffer.from(base64, "base64").toString("utf-8"));
    return typeof payload.exp === "number" ? payload.exp : null;
  } catch {
    return null;
  }
}

/** True when the access token will expire within the next 30 seconds. */
function isTokenExpiringSoon(expires: number | null | undefined): boolean {
  if (!expires) return true;
  return Date.now() / 1000 >= expires - 30;
}

function authResponseToUser(response: ApiAuthenticationResponseData) {
  return {
    accessToken: response.accessToken,
    refreshToken: response.refreshToken,
  };
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  // We run behind nginx → docker → node. Without this, Auth.js refuses to
  // recognize Host: flatandstrong.com (or the internal 127.0.0.1 healthcheck)
  // and throws UntrustedHost errors. Equivalent to setting AUTH_TRUST_HOST=true,
  // but read at module init so it doesn't depend on runtime env file loading.
  trustHost: true,
  providers: [
    Credentials({
      name: "Fns-Auth",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        // Endpoint name differs by environment until staging/prod catch up
        // to the new "SignInByEmail" rename. Override per-env in .env.* files.
        const path = process.env.AUTH_SIGNIN_PATH ?? "Account/SignInByEmail";
        const url = `${process.env.NEXT_PUBLIC_FNS_API_URL}/${path}`;
        console.log("[Auth] >>> POST", url, "username:", credentials?.email);

        try {
          const startTime = Date.now();
          const res = await axios.post<ApiAuthenticationResponse>(
            url,
            {
              Email: credentials?.email,
              Password: credentials?.password,
            },
            { timeout: 10000 },
          );

          const duration = Date.now() - startTime;
          console.log("[Auth] <<<", res.status, "in", duration, "ms");
          console.log("[Auth] body:", JSON.stringify(res.data, null, 2));

          if (res.data.data && res.data.succeeded) {
            return authResponseToUser(res.data.data);
          }

          console.warn("[Auth] returning null: succeeded=", res.data?.succeeded, "data=", !!res.data?.data);
          return null;
        } catch (error) {
          if (axios.isAxiosError(error)) {
            console.error("[Auth] Request failed:", {
              message: error.message,
              code: error.code,
              status: error.response?.status,
              statusText: error.response?.statusText,
              responseData: error.response?.data,
              url,
            });
          } else {
            console.error("[Auth] Unexpected error:", error);
          }
          return null;
        }
      },
    }),
  ],
  session: { strategy: "jwt" },
  pages: {
    signIn: "/login",
    error: "/",
  },
  callbacks: {
    async jwt({ token, user, session, trigger }) {
      const t = token as AugmentedJWT;

      // ── Explicit session update (e.g. after onboarding submits a new JWT) ──
      if (trigger === "update" && session?.accessToken) {
        const newExpires = decodeAccessTokenExpiry(session.accessToken as string);
        return {
          ...t,
          accessToken: session.accessToken as string,
          accessTokenExpires: newExpires,
          error: undefined,
        };
      }

      // ── Initial sign-in: store tokens and decode access token expiry ──
      if (user) {
        const expires = decodeAccessTokenExpiry(user.accessToken);
        return {
          ...t,
          accessToken: user.accessToken,
          refreshToken: user.refreshToken,
          accessTokenExpires: expires,
          error: undefined,
        };
      }

      // ── Subsequent calls: token is still valid ──
      if (!isTokenExpiringSoon(t.accessTokenExpires)) {
        return t;
      }

      // ── Access token expired or expiring soon: attempt refresh ──
      if (!t.refreshToken) {
        console.warn("[Auth] No refresh token available");
        return { ...t, error: "RefreshTokenExpired" as const };
      }

      console.log("[Auth] Access token expiring, refreshing...");
      const refreshed = await refreshAccessToken(t.refreshToken);

      if (!refreshed) {
        console.warn("[Auth] Refresh failed — session will be invalidated");
        return { ...t, error: "RefreshTokenExpired" as const };
      }

      const newExpires = decodeAccessTokenExpiry(refreshed.accessToken);
      console.log("[Auth] Token refreshed, new expiry:", newExpires);
      return {
        ...t,
        accessToken: refreshed.accessToken,
        refreshToken: refreshed.refreshToken,
        accessTokenExpires: newExpires,
        error: undefined,
      };
    },

    session: ({ session, token }) => {
      const t = token as AugmentedJWT;
      return {
        ...session,
        accessToken: t.accessToken ?? "",
        refreshToken: t.refreshToken ?? "",
        accessTokenExpires: t.accessTokenExpires ?? null,
        error: t.error,
      };
    },
  },
});
