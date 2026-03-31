"use client";

import { PageHeader } from "@/components/shared/page-header";
import { useTranslations } from "next-intl";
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
  const t = useTranslations("Pages.dashboard");
  // const { data, isLoading } = useGetAdminDashboardQuery();
  const enter = (i: number) => dashRevealProps(i);

  return (
    <>
      <div className={cn(enter(0).className)} style={enter(0).style}>
        <PageHeader title={t("title")} description={t("description")} />
      </div>
      {/* {!isLoading && !data ? ( */}
        <Card className={DASHBOARD_SURFACE}>
          <CardContent className="py-12">
            <NoContent
              icon={LayoutDashboard}
              title={t("unableToLoadTitle")}
              description={t("unableToLoadDescription")}
            />
          </CardContent>
        </Card>
      {/* ) : (
        <div className={DASHBOARD_PAGE_STACK}>
          <AdminDashboardOverview data={data ?? undefined} isLoading={isLoading} />
          <AdminQuickActions />
        </div>
      )} */}
    </>
  );
}
