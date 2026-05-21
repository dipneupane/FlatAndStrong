"use client";

import { SessionProvider, useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { type ReactNode, useEffect } from "react";
import { UserRole } from "@/lib/constants/role-permission-constant";
const REFETCH_INTERVAL_MS = 5 * 60 * 1000;

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  return (
    <SessionProvider
      refetchInterval={REFETCH_INTERVAL_MS}
      refetchOnWindowFocus={true}
    >
      <RefreshTokenErrorHandler />
      {children}
    </SessionProvider>
  );
}

function RefreshTokenErrorHandler() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status !== "authenticated" || !session) return;
    // if (session.error === "RefreshTokenError") {
    //   signOut({ redirect: false }).then(() => {
    //     router.replace("/login?error=SessionExpired");
    //     router.refresh();
    //   });
    // }
  }, [session, status, router]);

  return null;
}

export function useAuth() {
  const { data: session } = useSession();

  const user = session?.accessToken
    ?? null;

  const role = session?.accessToken;

  return { user, role };
}
