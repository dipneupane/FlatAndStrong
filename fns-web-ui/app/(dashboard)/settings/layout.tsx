import { redirect } from "next/navigation";
import { getSessionRole } from "@/lib/auth/get-session-role";
import { UserRole } from "@/lib/constants/role-permission-constant";
import { ROUTES } from "@/lib/constants/routes";

export default async function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const role = await getSessionRole();

  if (role !== UserRole.SELLER_OWNER) {
    redirect(ROUTES.HOME);
  }

  return children;
}
