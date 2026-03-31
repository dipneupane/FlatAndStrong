import { auth } from "@/auth";

export async function getSessionRole(): Promise<string | null> {
  const session = await auth();
  return session?.accessToken ?? null;
}
