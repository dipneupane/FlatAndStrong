"use client";

import { useFormatter, useTranslations } from "next-intl";
import { Package, Truck, FileText, Users } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent } from "@/components/ui/card";
import {
  DASHBOARD_METRICS_GRID,
  DASHBOARD_PAGE_STACK,
  DASHBOARD_SURFACE,
  DASHBOARD_TWO_COL,
  DashboardSimpleSection,
  DashboardStatLinkCard,
} from "@/components/shared/dashboard-primitives";
import { NoContent } from "@/components/shared/no-content";
import { CardSkeleton } from "@/components/shared/skeletons/card-skeleton";
import { ButtonLink } from "@/components/ui/button-link";
import { Badge } from "@/components/ui/badge";
import { useGetSupplierDashboardQuery } from "@/store/slices/dashboard";
import type { SupplierDashboardPayload } from "@/store/slices/dashboard/types";
import { CommitmentStatusBadge } from "@/app/(dashboard)/commitments/components/commitment-status-badge";
import { FieldDescription, FieldTitle } from "@/components/ui/field";
import { cn } from "@/lib/utils";
import { dashRevealProps } from "@/lib/dash-reveal";

export function SupplierDashboard() {
  const t = useTranslations("Pages.dashboardSupplier");
  const { data, isLoading } = useGetSupplierDashboardQuery();

  return (
    <>
      <PageHeader title={t("title")} description={t("description")} />
      {isLoading ? (
        <div className={cn(DASHBOARD_METRICS_GRID, "lg:grid-cols-3 xl:grid-cols-5")}>
          {Array.from({ length: 5 }).map((_, i) => (
            <CardSkeleton key={i} rows={2} />
          ))}
        </div>
      ) : !data ? (
        <Card className={DASHBOARD_SURFACE}>
          <CardContent className="py-12">
            <NoContent
              icon={Package}
              title={t("unableToLoadTitle")}
              description={t("unableToLoadDescription")}
            />
          </CardContent>
        </Card>
      ) : (
        <SupplierDashboardBody data={data} />
      )}
    </>
  );
}

function SupplierDashboardBody({ data }: { data: SupplierDashboardPayload }) {
  const t = useTranslations("Pages.dashboardSupplier");
  const tCommon = useTranslations("Common");
  const format = useFormatter();
  const rv0 = dashRevealProps(0);

  return (
    <div className={DASHBOARD_PAGE_STACK}>
      {data.intermediaryName ? (
        <p className="max-w-2xl text-sm text-muted-foreground">
          {t("intermediaryLabel")}:{" "}
          <span className="font-medium text-foreground">{data.intermediaryName}</span>
        </p>
      ) : null}

      <div
        className={cn(DASHBOARD_METRICS_GRID, "lg:grid-cols-3 xl:grid-cols-5", rv0.className)}
        style={rv0.style}
      >
        <DashboardStatLinkCard
          href="/containers"
          label={t("statTotalContainers")}
          value={data.stats.totalContainers}
          subline={t("statContainersSub", {
            inTransit: data.stats.inTransit,
            checkedIn: data.stats.checkedIn,
          })}
          icon={Truck}
        />
        <DashboardStatLinkCard
          href="/commitments"
          label={t("statOpenCommitments")}
          value={data.stats.openCommitments}
          icon={FileText}
        />
        <DashboardStatLinkCard
          href="/commitments"
          label={t("statPartial")}
          value={data.stats.partialCommitments}
          icon={FileText}
        />
        <DashboardStatLinkCard
          href="/commitments"
          label={t("statFulfilled")}
          value={data.stats.fulfilledCommitments}
          icon={Package}
        />
        <DashboardStatLinkCard
          label={t("statSuppliers")}
          value={data.stats.suppliers}
          icon={Users}
        />
      </div>

      <div className={DASHBOARD_TWO_COL}>
        <DashboardSimpleSection
          title={t("recentContainers")}
          action={
            <ButtonLink href="/containers" variant="link" size="sm" className="h-auto p-0">
              {tCommon("view")}
            </ButtonLink>
          }
        >
          {data.recentContainers.length === 0 ? (
            <FieldDescription className="py-6 text-center">{t("noneContainers")}</FieldDescription>
          ) : (
            <div className="-mx-4 border-t border-border">
              <div className="divide-y divide-border">
                {data.recentContainers.map((c) => (
                  <ButtonLink
                    key={c.id}
                    href={`/containers/${c.id}`}
                    variant="ghost"
                    size="sm"
                    className="h-auto min-h-0 w-full flex-col items-stretch gap-1 rounded-none border-0 px-4 py-3 text-left font-normal shadow-none transition-colors hover:bg-muted/35"
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <FieldTitle className="font-display text-sm font-semibold text-foreground">
                        #{c.id}
                      </FieldTitle>
                      <Badge variant="secondary" className="shrink-0 text-xs font-normal">
                        {c.shipmentStatus}
                      </Badge>
                    </div>
                    <FieldDescription className="text-xs">
                      {format.dateTime(new Date(c.shipmentDate), { dateStyle: "medium" })}
                    </FieldDescription>
                  </ButtonLink>
                ))}
              </div>
            </div>
          )}
        </DashboardSimpleSection>

        <DashboardSimpleSection
          title={t("recentCommitments")}
          action={
            <ButtonLink href="/commitments" variant="link" size="sm" className="h-auto p-0">
              {tCommon("view")}
            </ButtonLink>
          }
        >
          {data.recentCommitments.length === 0 ? (
            <FieldDescription className="py-6 text-center">{t("noneCommitments")}</FieldDescription>
          ) : (
            <div className="-mx-4 border-t border-border">
              <div className="divide-y divide-border">
                {data.recentCommitments.map((c) => (
                  <ButtonLink
                    key={c.id}
                    href={`/commitments/${c.id}`}
                    variant="ghost"
                    size="sm"
                    className="h-auto min-h-0 w-full flex-col items-stretch gap-1 rounded-none border-0 px-4 py-3 text-left font-normal shadow-none transition-colors hover:bg-muted/35"
                  >
                    <div className="flex w-full flex-col items-start justify-between gap-2 sm:flex-row sm:items-start">
                      <FieldTitle className="line-clamp-2 text-sm font-medium leading-snug text-foreground">
                        {c.intermediaryName}
                      </FieldTitle>
                      <CommitmentStatusBadge
                        fulfilledCount={c.fulfilledCount}
                        noOfContainers={c.noOfContainers}
                        labelOpen={t("statusOpen")}
                        labelPartial={t("statusPartial")}
                        labelFulfilled={t("statusFulfilled")}
                      />
                    </div>
                    <FieldDescription className="text-xs">
                      {format.dateTime(new Date(c.startDate), { dateStyle: "medium" })}
                    </FieldDescription>
                  </ButtonLink>
                ))}
              </div>
            </div>
          )}
        </DashboardSimpleSection>
      </div>
    </div>
  );
}
