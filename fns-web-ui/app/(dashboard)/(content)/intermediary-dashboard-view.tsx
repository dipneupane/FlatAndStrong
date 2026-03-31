"use client";

import { useFormatter, useTranslations } from "next-intl";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent } from "@/components/ui/card";
import {
  DASHBOARD_METRICS_GRID,
  DASHBOARD_PAGE_STACK,
  DASHBOARD_SURFACE,
  DASHBOARD_TWO_COL,
  DashboardActivityRow,
  DashboardSimpleSection,
  DashboardStatLinkCard,
} from "@/components/shared/dashboard-primitives";
import { NoContent } from "@/components/shared/no-content";
import { CardSkeleton } from "@/components/shared/skeletons/card-skeleton";
import { useGetIntermediaryDashboardQuery } from "@/store/slices/dashboard";
import { MapPin, Truck, FileText, Users, LayoutDashboard } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Field, FieldContent, FieldDescription, FieldTitle } from "@/components/ui/field";
import { cn } from "@/lib/utils";
import { dashRevealProps } from "@/lib/dash-reveal";
import { shipmentStatusLocaleKey } from "@/lib/shipment-status-ui";

export function IntermediaryDashboardView() {
  const t = useTranslations("Pages.dashboardIntermediary");
  const tIc = useTranslations("Pages.intermediaryCommitment");
  const tCommon = useTranslations("Common");
  const format = useFormatter();
  const { data: dashboard, isLoading } = useGetIntermediaryDashboardQuery();

  return (
    <>
      <PageHeader title={t("title")} description={t("description")} />
      {isLoading ? (
        <div className={DASHBOARD_METRICS_GRID}>
          {Array.from({ length: 4 }).map((_, i) => (
            <CardSkeleton key={i} rows={2} />
          ))}
        </div>
      ) : !dashboard ? (
        <Card className={DASHBOARD_SURFACE}>
          <CardContent className="py-12">
            <NoContent
              icon={LayoutDashboard}
              title={t("unableToLoadTitle")}
              description={t("unableToLoadDescription")}
            />
          </CardContent>
        </Card>
      ) : (
        <div className={DASHBOARD_PAGE_STACK}>
          <div
            className={cn(DASHBOARD_METRICS_GRID, dashRevealProps(0).className)}
            style={dashRevealProps(0).style}
          >
            <DashboardStatLinkCard
              href="/suppliers"
              label={tIc("activeSuppliers")}
              value={dashboard.stats.activeSuppliers}
              icon={Users}
            />
            <DashboardStatLinkCard
              href="/seller-locations"
              label={tIc("activeLocations")}
              value={dashboard.stats.activeLocations}
              icon={MapPin}
            />
            <DashboardStatLinkCard
              href="/containers"
              label={tIc("totalContainers")}
              value={dashboard.stats.totalContainers}
              icon={Truck}
            />
            <DashboardStatLinkCard
              href="/commitments"
              label={tIc("pendingCommitments")}
              value={dashboard.stats.pendingCommitments}
              icon={FileText}
            />
          </div>

          <div className={DASHBOARD_TWO_COL}>
            <DashboardSimpleSection
              title={t("recentActivity")}
              action={
                <ButtonLink href="/containers" variant="link" size="sm" className="h-auto p-0">
                  {tCommon("view")}
                </ButtonLink>
              }
            >
              {dashboard.recentActivity.length === 0 ? (
                <FieldDescription className="py-6 text-center text-sm">{t("noActivity")}</FieldDescription>
              ) : (
                <div className="flex flex-col gap-1">
                  {dashboard.recentActivity.map((a, idx) => {
                    const statusKey = shipmentStatusLocaleKey(a.shipmentStatus);
                    const statusLabel =
                      statusKey === "other" ? a.shipmentStatus : t(`shipmentStatus.${statusKey}`);
                    const typeLabel =
                      a.type === "container_shipped"
                        ? t("activity.type.container_shipped")
                        : a.type.replace(/_/g, " ");
                    const occurredLabel = format.dateTime(new Date(a.occurredAt), {
                      dateStyle: "medium",
                      timeStyle: "short",
                    });
                    return (
                      <div key={a.id}>
                        <DashboardActivityRow>
                          <Field className="gap-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <FieldTitle className="text-sm font-medium text-foreground">{typeLabel}</FieldTitle>
                              <Badge variant="secondary" className="text-xs font-normal">
                                {statusLabel}
                              </Badge>
                            </div>
                            <FieldDescription className="text-xs sm:text-sm">
                              {t("activity.detailLine", { id: a.containerId, status: statusLabel })}
                            </FieldDescription>
                            <FieldDescription className="text-xs text-muted-foreground">
                              {t("activity.supplierLine", { supplier: a.supplierName })} · {occurredLabel}
                            </FieldDescription>
                          </Field>
                        </DashboardActivityRow>
                        {idx < dashboard.recentActivity.length - 1 ? (
                          <Separator className="my-2" />
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              )}
            </DashboardSimpleSection>

            <DashboardSimpleSection title={t("topSuppliers")}>
              {dashboard.suppliers.length === 0 ? (
                <FieldDescription className="py-6 text-center text-sm">{t("noSuppliers")}</FieldDescription>
              ) : (
                <div className="flex flex-col gap-1">
                  {dashboard.suppliers.map((s, idx) => (
                    <div key={s.id}>
                      <DashboardActivityRow>
                        <div className="flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
                          <div className="flex min-w-0 items-center gap-3">
                            <Badge
                              variant="secondary"
                              className="flex h-9 min-w-9 items-center justify-center rounded-md px-0 text-xs font-medium"
                            >
                              {s.initials}
                            </Badge>
                            <FieldContent className="min-w-0">
                              <FieldTitle className="truncate text-sm font-medium text-foreground">
                                {s.name}
                              </FieldTitle>
                              <FieldDescription className="text-xs">
                                {t("withContainerCount", { count: s.containers })}
                              </FieldDescription>
                            </FieldContent>
                          </div>
                          <Badge variant="secondary" className="shrink-0 self-start text-xs sm:self-auto">
                            {s.status}
                          </Badge>
                        </div>
                      </DashboardActivityRow>
                      {idx < dashboard.suppliers.length - 1 ? (
                        <Separator className="my-2" />
                      ) : null}
                    </div>
                  ))}
                </div>
              )}
            </DashboardSimpleSection>
          </div>
        </div>
      )}
    </>
  );
}
