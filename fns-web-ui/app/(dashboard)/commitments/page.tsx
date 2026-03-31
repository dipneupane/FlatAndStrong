import { getSessionRole } from "@/lib/auth/get-session-role";
import { UserRole } from "@/lib/constants/role-permission-constant";
import { AdminCommitment } from "./(content)/admin-commitment";
import { IntermediaryCommitment } from "./(content)/intermediary-commitment";
import { SellerCommitment } from "./(content)/seller-commitment";

export default async function CommitmentsPage() {
  const role = await getSessionRole();

  if (role === UserRole.ADMIN) return <AdminCommitment />;
  if (role === UserRole.SELLER_OWNER) return <SellerCommitment />;
  return <IntermediaryCommitment />;
}
