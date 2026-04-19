"use client";

import type { LucideIcon } from "lucide-react";
import { Building2, Container, FileStack, Users } from "lucide-react";
import {
  DASHBOARD_METRICS_GRID,
  DashboardStatLinkCard,
} from "@/components/shared/dashboard-primitives";
import { CardSkeleton } from "@/components/shared/skeletons/card-skeleton";
import type { AdminDashboardPayload } from "@/store/slices/dashboard/types";
import { cn } from "@/lib/utils";
import { dashRevealProps } from "@/lib/dash-reveal";

export function AdminDashboardOverview({
  data,
  isLoading,
}: {
  data: AdminDashboardPayload | undefined;
  isLoading: boolean;
}) {
  if (isLoading) {
    return (
      <div className={DASHBOARD_METRICS_GRID}>
        {Array.from({ length: 4 }).map((_, i) => (
          <CardSkeleton key={i} rows={2} />
        ))}
      </div>
    );
  }

  const stats = data?.stats;
  if (!stats) return null;

  const r0 = dashRevealProps(0);

  const items: {
    href: string;
    label: string;
    value: number;
    icon: LucideIcon;
    subline?: string;
  }[] = [
    { href: "/suppliers", label: "Suppliers", value: stats.activeSuppliers, icon: Users },
    { href: "/intermediaries", label: "Intermediaries", value: stats.activeIntermediaries, icon: Building2 },
    { href: "/commitments", label: "Open commitments", value: stats.pendingApprovals, icon: FileStack },
    {
      href: "/containers",
      label: "Containers",
      value: stats.activeContainers,
      icon: Container,
      subline: `${stats.inTransit} in transit`,
    },
  ];

  return (
    <div className={cn(DASHBOARD_METRICS_GRID, r0.className)} style={r0.style}>
      {items.map((item) => (
        <DashboardStatLinkCard
          key={item.href}
          href={item.href}
          label={item.label}
          value={item.value}
          icon={item.icon}
          subline={item.subline}
        />
      ))}
    </div>
  );
}
