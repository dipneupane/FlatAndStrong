import type { NavigationLabelKey } from "@/types/i18n";
import {
  Home,
  Truck,
  Handshake,
  LucideIcon,
  FileText,
  MapPin,
  Users,
  Settings,
} from "lucide-react";
import {
  Permission,
  UserRole,
} from "../constants/role-permission-constant";

export interface NavigationItem {
  id: string;
  labelKey: string;
  href: string;
  icon: LucideIcon;
  // permissions?: Permission[];
  // roles?: UserRole[];
  children?: NavigationItem[];
  // badge?: string;
}

export const NAVIGATION_CONFIG: NavigationItem[] = [
  {
    id: "dashboard",
    labelKey: "Dashboard",
    href: "/",
    icon: Home,
  },
    {
    id: "exercise-management",
    labelKey: "Exercise",
    href: "/exercise-management",
    icon: Handshake,
    // // permissions: [Permission.LIST_INTERMEDIARIES],
    // roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN],
  },
  // {
  //   id: "intermediaries",
  //   labelKey: "intermediaries",
  //   href: "/intermediaries",
  //   icon: Handshake,
  //   permissions: [Permission.LIST_INTERMEDIARIES],
  //   roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN],
  // },
  // {
  //   id: "suppliers",
  //   labelKey: "suppliers",
  //   href: "/suppliers",
  //   icon: Users,
  //   permissions: [Permission.LIST_SUPPLIERS],
  //   roles: [UserRole.INTERMEDIARY],
  // },
  // {
  //   id: "containers",
  //   labelKey: "containers",
  //   href: "/containers",
  //   icon: Truck,
  //   permissions: [Permission.LIST_CONTAINERS],
  // },
  // {
  //   id: "commitments",
  //   labelKey: "commitments",
  //   href: "/commitments",
  //   icon: FileText,
  //   permissions: [Permission.LIST_COMMITMENTS],
  // },
  // {
  //   id: "seller-locations",
  //   labelKey: "sellerLocations",
  //   href: "/seller-locations",
  //   icon: MapPin,
  //   permissions: [Permission.LIST_SELLER_LOCATIONS],
  //   roles: [UserRole.ADMIN, UserRole.SUPER_ADMIN],
  // },
  // {
  //   id: "settings",
  //   labelKey: "settings",
  //   href: "/settings",
  //   icon: Settings,
  //   permissions: [Permission.CAPACITY_SETTINGS],
  //   roles: [UserRole.SELLER_OWNER],
  // },
];
