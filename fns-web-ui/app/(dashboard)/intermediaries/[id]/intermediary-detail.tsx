"use client";

import { notFound } from "next/navigation";
import { useTranslations } from "next-intl";
import { PageHeader } from "@/components/shared/page-header";
import { ButtonLink } from "@/components/ui/button-link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MapPin, Truck, ListChecks } from "lucide-react";
import { DetailSkeleton } from "@/components/shared/skeletons/detail-skeleton";
import { ROUTES } from "@/lib/constants/routes";
import { useGetIntermediaryByIdQuery } from "@/store/slices/intermediaries";
import { EntityStatusBadge } from "../components/badges";
import { OverviewTab } from "../components/tabs/overview-tab";
import { SuppliersTab } from "../components/tabs/suppliers-tab";
import { LocationsTab } from "../components/tabs/locations-tab";

interface IntermediaryDetailProps {
  id: number;
  defaultTab?: "overview" | "suppliers" | "locations";
}

export function IntermediaryDetail({ id, defaultTab = "overview" }: IntermediaryDetailProps) {
  const t = useTranslations("Pages.intermediaryDetail");
  const tIntermediary = useTranslations("Pages.intermediary");

  const { data: intermediary, isLoading } = useGetIntermediaryByIdQuery(id, {
    skip: !id || Number.isNaN(id),
  });

  if (isLoading) return <DetailSkeleton />;

  if (!intermediary) {
    notFound();
  }

  const supplierCountLabel =
    intermediary.supplierCount === 1
      ? t("supplierCount", { count: 1 })
      : t("supplierCount_plural", { count: intermediary.supplierCount });

  return (
    <>
      <PageHeader
        title={intermediary.contactName}
        description={`${intermediary.companyName} • ${supplierCountLabel}`}
        backHref={ROUTES.INTERMEDIARIES.LIST}
        actions={
          <div className="flex items-center gap-2">
            <EntityStatusBadge value={intermediary.status} />
            <ButtonLink
              variant="outline"
              size="sm"
              href={ROUTES.INTERMEDIARIES.UPDATE(intermediary.id)}
            >
              {tIntermediary("update")}
            </ButtonLink>
          </div>
        }
      />

      <Tabs defaultValue={defaultTab} className="gap-6">
        <div className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          <TabsList variant="line" className="inline-flex w-max">
            <TabsTrigger value="overview">
              <ListChecks className="size-4" />
              {t("overview")}
            </TabsTrigger>
            <TabsTrigger value="suppliers">
              <Truck className="size-4" />
              {t("suppliers")}
            </TabsTrigger>
            <TabsTrigger value="locations">
              <MapPin className="size-4" />
              {t("locations")}
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="overview">
          <OverviewTab intermediary={intermediary} />
        </TabsContent>

        <TabsContent value="suppliers">
          <SuppliersTab intermediaryId={intermediary.id} />
        </TabsContent>

        <TabsContent value="locations">
          <LocationsTab intermediaryId={intermediary.id} />
        </TabsContent>
      </Tabs>
    </>
  );
}
