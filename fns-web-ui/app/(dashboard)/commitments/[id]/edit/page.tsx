import { getSessionRole } from "@/lib/auth/get-session-role";
import { UserRole } from "@/lib/constants/role-permission-constant";
import { redirect } from "next/navigation";
import { CommitmentEdit } from "./commitment-edit";

type Props = { params: Promise<{ id: string }> };

export default async function EditCommitmentPage({ params }: Props) {
  const role = await getSessionRole();

  if (role !== UserRole.ADMIN) {
    redirect("/commitments");
  }

  const { id } = await params;
  return <CommitmentEdit id={id} />;
}
