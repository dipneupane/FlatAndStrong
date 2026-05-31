import { Home, Handshake, LucideIcon } from "lucide-react";

export interface NavigationItem {
  id: string;
  labelKey: string;
  href: string;
  icon: LucideIcon;
  children?: NavigationItem[];
}

export const NAVIGATION_CONFIG: NavigationItem[] = [
  {
    id: "dashboard",
    labelKey: "Dashboard",
    href: "/dashboard",
    icon: Home,
  },
  {
    id: "exercise-management",
    labelKey: "Exercise",
    href: "/exercise-management",
    icon: Handshake,
  },
];
