import { getSessionRole } from "@/lib/auth/get-session-role";
import { UserRole } from "@/lib/constants/role-permission-constant";
import { DefaultDashboard } from "./(content)/default-dashboard";
import { SellerDashboard } from "./(content)/seller-dashboard";
import { IntermediaryDashboardView } from "./(content)/intermediary-dashboard-view";
import { SupplierDashboard } from "./(content)/supplier-dashboard";

export default async function DashboardPage() {
  // const session = await getSessionRole();

  // if (role === UserRole.SELLER_OWNER) return <SellerDashboard />;
  // if (role === UserRole.INTERMEDIARY) return <IntermediaryDashboardView />;
  // if (role === UserRole.SUPPLIER) return <SupplierDashboard />;
  return <DefaultDashboard />;
}
