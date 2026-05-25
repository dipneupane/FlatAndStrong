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
  isAccessTokenExpired,
} from "@/lib/auth/refresh-token";

function authResponseToStoredFields(response: ApiAuthenticationResponseData) {
  return {
    accessToken: response.accessToken,
    refreshToken: response.refreshToken
  };
}

function authResponseToUser(response: ApiAuthenticationResponseData) {
  const fields = authResponseToStoredFields(response);
  return {
    ...fields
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
      name: "Equip-Bid-Auth",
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
    async jwt({ token, user }) {
      const t = token as AugmentedJWT;

      if (user) {
        return {
          ...t,
          accessToken: user.accessToken,
          refreshToken: user.refreshToken,
        };
      }
      return t;
    },
    session: ({ session, token }) => {
      const t = token as AugmentedJWT;
      return {
        ...t
      };
    },
  },
});
