import { getSessionRole } from "@/lib/auth/get-session-role";
import { UserRole } from "@/lib/constants/role-permission-constant";
import { redirect } from "next/navigation";
import { CommitmentCreate } from "./commitment-create";

export default async function CreateCommitmentPageRoute() {
  const role = await getSessionRole();

  if (role !== UserRole.ADMIN) {
    redirect("/commitments");
  }

  return <CommitmentCreate />;
}
