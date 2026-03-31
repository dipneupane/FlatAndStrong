"use client";

import { useFormatter, useTranslations } from "next-intl";
import { Truck, Warehouse } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  DASHBOARD_METRICS_GRID,
  DASHBOARD_PAGE_STACK,
  DASHBOARD_SURFACE,
  DASHBOARD_TWO_COL,
  DashboardActivityRow,
  DashboardIconOrb,
  DashboardSimpleSection,
  DashboardStatLinkCard,
} from "@/components/shared/dashboard-primitives";
import { ButtonLink } from "@/components/ui/button-link";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Field, FieldContent, FieldDescription, FieldTitle } from "@/components/ui/field";
import { PageHeader } from "@/components/shared/page-header";
import { CardSkeleton } from "@/components/shared/skeletons/card-skeleton";
import { NoContent } from "@/components/shared/no-content";
import { useGetSellerDashboardQuery } from "@/store/slices/dashboard";
import type { SellerDashboardPayload } from "@/store/slices/dashboard/types";
import { cn } from "@/lib/utils";
import { dashRevealProps } from "@/lib/dash-reveal";
import { shipmentStatusLocaleKey } from "@/lib/shipment-status-ui";

export function SellerDashboard() {
  const t = useTranslations("Pages.dashboardSeller");
  const tSettings = useTranslations("Pages.settings");
  const { data, isLoading } = useGetSellerDashboardQuery();
  return (
    <>
      <PageHeader
        title={t("title")}
        description={
          data?.capacity
            ? tSettings("capacityDescription", {
                used: data.capacity.used,
                limit: data.capacity.limit,
                date: data.capacity.resetsOn,
              })
            : t("description")
        }
      />
      <SellerDashboardContent data={data} isLoading={isLoading} />
    </>
  );
}

interface SellerDashboardContentProps {
  data: SellerDashboardPayload | null | undefined;
  isLoading: boolean;
}

function SellerDashboardContent({ data, isLoading }: SellerDashboardContentProps) {
  const t = useTranslations("Pages.dashboardSeller");
  const tCommon = useTranslations("Common");
  const format = useFormatter();

  if (isLoading) {
    return (
      <div className={DASHBOARD_PAGE_STACK}>
        <div className={cn(DASHBOARD_METRICS_GRID, "lg:grid-cols-3")}>
          {Array.from({ length: 3 }).map((_, i) => (
            <CardSkeleton key={i} rows={2} />
          ))}
        </div>
      </div>
    );
  }
  if (!data) {
    return (
      <Card className={DASHBOARD_SURFACE}>
        <CardContent className="py-12">
          <NoContent
            icon={Truck}
            title={t("unableToLoadTitle")}
            description={t("unableToLoadDescription")}
          />
        </CardContent>
      </Card>
    );
  }

  const { priorities, stats, activeSuppliers, recentActivity } = data;
  const arrivingSub =
    priorities.arrivingContainerNumber || priorities.arrivingSupplier
      ? [priorities.arrivingContainerNumber, priorities.arrivingSupplier].filter(Boolean).join(" · ")
      : undefined;

  const r0 = dashRevealProps(0);

  return (
    <div className={DASHBOARD_PAGE_STACK}>
      <div
        className={cn(DASHBOARD_METRICS_GRID, "lg:grid-cols-3", r0.className)}
        style={r0.style}
      >
        <DashboardStatLinkCard
          href="/containers"
          label={t("incoming")}
          value={stats.incomingContainers}
          icon={Truck}
        />
        <DashboardStatLinkCard
          href="/containers"
          label={t("onsite")}
          value={stats.onsiteContainers}
          icon={Warehouse}
        />
        <DashboardStatLinkCard
          href="/containers"
          label={t("arrivingToday")}
          value={priorities.containersArrivingToday}
          subline={arrivingSub}
          icon={Truck}
        />
      </div>

      <div className={DASHBOARD_TWO_COL}>
        <DashboardSimpleSection title={t("activeSuppliers")}>
          {activeSuppliers.length === 0 ? (
            <FieldDescription className="py-6 text-center text-sm">{t("noSuppliersYet")}</FieldDescription>
          ) : (
            <div className="flex flex-col gap-1">
              {activeSuppliers.map((s, idx) => (
                <div key={s.id}>
                  <DashboardActivityRow>
                    <div className="flex min-w-0 items-center gap-3">
                      <Badge
                        variant="secondary"
                        className="flex h-9 min-w-9 shrink-0 items-center justify-center rounded-md px-0 text-xs font-medium"
                      >
                        {s.initials}
                      </Badge>
                      <Field className="min-w-0 gap-0">
                        <FieldTitle className="truncate text-sm font-medium text-foreground">{s.name}</FieldTitle>
                        <FieldDescription className="text-xs">
                          {s.containers} {t("containers")}
                        </FieldDescription>
                      </Field>
                    </div>
                  </DashboardActivityRow>
                  {idx < activeSuppliers.length - 1 ? <Separator className="my-2" /> : null}
                </div>
              ))}
            </div>
          )}
        </DashboardSimpleSection>

        <DashboardSimpleSection
          title={t("recentActivity")}
          action={
            <ButtonLink href="/containers" variant="link" size="sm" className="h-auto p-0">
              {tCommon("view")}
            </ButtonLink>
          }
        >
          {recentActivity.length === 0 ? (
            <FieldDescription className="py-6 text-center text-sm">{t("noRecentActivity")}</FieldDescription>
          ) : (
            <div className="flex flex-col gap-1">
              {recentActivity.map((a, i) => {
                const statusKey = shipmentStatusLocaleKey(a.shipmentStatus);
                const statusLabel =
                  statusKey === "other" ? a.shipmentStatus : t(`shipmentStatus.${statusKey}`);
                const occurredLabel = format.dateTime(new Date(a.occurredAt), {
                  dateStyle: "medium",
                  timeStyle: "short",
                });
                const heading =
                  a.type === "container_shipped"
                    ? t("activity.type.container_shipped")
                    : a.type.replace(/_/g, " ");
                return (
                  <div key={a.id}>
                    <DashboardActivityRow>
                      <Field orientation="horizontal" className="gap-3 sm:items-start">
                        <DashboardIconOrb icon={Truck} />
                        <FieldContent className="min-w-0">
                          <FieldTitle className="text-sm font-normal leading-snug text-foreground">
                            <span className="font-medium">{heading}</span>{" "}
                            {t("activity.headlineStatus", { status: statusLabel, id: a.containerId })}
                          </FieldTitle>
                          <FieldDescription className="text-xs sm:text-sm">
                            {t("activity.subLine", { supplier: a.supplierName, date: occurredLabel })}
                          </FieldDescription>
                        </FieldContent>
                      </Field>
                    </DashboardActivityRow>
                    {i < recentActivity.length - 1 ? <Separator className="my-2" /> : null}
                  </div>
                );
              })}
            </div>
          )}
        </DashboardSimpleSection>
      </div>
    </div>
  );
}
