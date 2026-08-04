import type { DefaultSession, JWT } from "next-auth";

declare module "next-auth" {
  interface User {
    accessToken: string;
    refreshToken: string;
  }

  interface Session {
    accessToken: string;
    refreshToken: string;
    /** Unix timestamp (seconds) when the access token expires */
    accessTokenExpires: number | null;
    /** Set when the refresh token has expired and the user must re-authenticate */
    error?: "RefreshTokenExpired";
  }
}

declare module "@auth/core/jwt" {
  interface JWT {
    accessToken?: string;
    refreshToken?: string;
    accessTokenExpires?: number | null;
    error?: "RefreshTokenExpired";
  }
}

export type AugmentedJWT = JWT & {
  accessToken?: string;
  refreshToken?: string;
  accessTokenExpires?: number | null;
  error?: "RefreshTokenExpired";
};
