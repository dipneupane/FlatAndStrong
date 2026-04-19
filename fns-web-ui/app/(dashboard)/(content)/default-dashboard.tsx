"use client";

import { PageHeader } from "@/components/shared/page-header";
import { AdminDashboardOverview } from "../(components)/admin-dashboard-overview";
import { AdminQuickActions } from "../(components)/admin-quick-actions";
import { useGetAdminDashboardQuery } from "@/store/slices/dashboard";
import { NoContent } from "@/components/shared/no-content";
import { Card, CardContent } from "@/components/ui/card";
import { LayoutDashboard } from "lucide-react";
import { cn } from "@/lib/utils";
import { dashRevealProps } from "@/lib/dash-reveal";
import { DASHBOARD_PAGE_STACK, DASHBOARD_SURFACE } from "@/components/shared/dashboard-primitives";

export function DefaultDashboard() {
  const { data, isLoading } = useGetAdminDashboardQuery();
  const enter = (i: number) => dashRevealProps(i);

  return (
    <>
      <div className={cn(enter(0).className)} style={enter(0).style}>
        <PageHeader title="Dashboard" description="Suppliers, intermediaries, commitments, and containers." />
      </div>
      {!isLoading && !data ? (
        <Card className={DASHBOARD_SURFACE}>
          <CardContent className="py-12">
            <NoContent
              icon={LayoutDashboard}
              title="Unable to load dashboard"
              description="Your dashboard could not be loaded. Please try again later."
            />
          </CardContent>
        </Card>
      ) : (
        <div className={DASHBOARD_PAGE_STACK}>
          <AdminDashboardOverview data={data ?? undefined} isLoading={isLoading} />
          <AdminQuickActions />
        </div>
      )}
    </>
  );
}
