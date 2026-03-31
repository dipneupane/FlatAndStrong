"use client";

import { useTranslations } from "next-intl";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/shared/data-table";
import { fromQuery } from "@/types/async-data";
import type { ColumnDef } from "@tanstack/react-table";
import type { IntermediaryLocation } from "@/store/slices/intermediaries/types";
import { NoContent } from "@/components/shared/no-content";
import { MapPin } from "lucide-react";
import { CommitmentStatusBadge } from "@/app/(dashboard)/commitments/components/commitment-status-badge";
import { useGetLocationsByIntermediaryIdQuery } from "@/store/slices/intermediaries";

export function LocationsTab({ intermediaryId }: { intermediaryId: number }) {
  const tEmpty = useTranslations("Pages.empty");
  const tDetail = useTranslations("Pages.intermediaryDetail");
  const tCol = useTranslations("Pages.locationsTab");
  const tc = useTranslations("Pages.commitmentsTable");

  const locationsQuery = useGetLocationsByIntermediaryIdQuery(intermediaryId, {
    skip: !intermediaryId,
  });
  const locations = locationsQuery.data ?? [];

  const columns: ColumnDef<IntermediaryLocation>[] = [
    { header: tCol("location"), accessorKey: "sellerLocationName" },
    {
      header: tCol("cityState"),
      cell: ({ row }) => (
        <span>
          {row.original.city}, {row.original.state}
        </span>
      ),
    },
    { header: tCol("supplier"), accessorKey: "supplierName" },
    {
      header: tCol("commitment"),
      cell: ({ row }) => (
        <span>
          {row.original.containersPerPeriod}
        </span>
      ),
    },
    {
      header: tCol("status"),
      cell: ({ row }) => (
        <CommitmentStatusBadge
          fulfilledCount={row.original.fulfilledCount}
          noOfContainers={row.original.containersPerPeriod}
          labelOpen={tc("statusOpen")}
          labelPartial={tc("statusPartial")}
          labelFulfilled={tc("statusFulfilled")}
        />
      ),
    },
  ];

  if (!locations.length && !locationsQuery.isLoading) {
    return (
      <Card>
        <CardContent className="py-12">
          <NoContent
            icon={MapPin}
            title={tEmpty("noLocationsTitle")}
            description={tEmpty("noLocationsDescription")}
          />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{tDetail("sellerLocationsTitle")}</CardTitle>
        <p className="text-sm text-muted-foreground">
          {tDetail("sellerLocationsDescription")}
        </p>
      </CardHeader>
      <CardContent>
        <DataTable
          columns={columns}
          source={fromQuery(locationsQuery)}
          pagination={false}
        />
      </CardContent>
    </Card>
  );
}
