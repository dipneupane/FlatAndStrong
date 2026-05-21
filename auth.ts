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
    accessToken: response.jwt,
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
  providers: [
    Credentials({
      name: "Equip-Bid-Auth",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        try {
          const startTime = Date.now();
          const res = await axios.post<ApiAuthenticationResponse>(
            `${process.env.NEXT_PUBLIC_FNS_API_URL}/Account/authenticate`,
            {
              username: credentials?.email,
              password: credentials?.password,
            },
            { timeout: 5000 },
          );

          const duration = Date.now() - startTime;
          if (duration > 2000) {
            console.warn(`[Auth] Slow API response: ${duration}ms`);
          }
  
          if (res.data.data && res.data.succeeded) {
            return authResponseToUser(res.data.data);
          }

          return null;
        } catch (error) {
          if (axios.isAxiosError(error)) {
            console.error("[Auth] Request failed:", {
              message: error.message,
              code: error.code,
              timeout: error.code === "ECONNABORTED",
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
