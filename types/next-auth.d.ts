import type { DefaultSession, JWT } from "next-auth";

declare module "next-auth" {
  interface User {
    accessToken: string;
    refreshToken: string;
  }

  interface Session {
    accessToken: string;
    refreshToken: string;
  }
}

declare module "@auth/core/jwt" {
  interface JWT {
    accessToken?: string;
    refreshToken?: string;
  }
}

export type AugmentedJWT = JWT & {
  accessToken?: string;
  refreshToken?: string;
};
