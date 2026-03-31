"use client";

import { ListPageLayout } from "@/components/shared/list-page-layout";
import { DataTable } from "@/components/shared/data-table";
import { fromQuery } from "@/types/async-data";
import { ColumnDef } from "@tanstack/react-table";
import { Pencil } from "lucide-react";
import { RowActionsMenu, RowActionLink } from "@/components/shared/row-actions-menu";
import { useGetSellerLocationsQuery } from "@/store/slices/seller-locations";
import { ROUTES } from "@/lib/constants/routes";
import type { SellerList } from "@/store/slices/seller-locations/types";
import { useTranslations } from "next-intl";

function formatLocation(row: SellerList): string {
  return `${row.name} (${row.city}, ${row.state})`;
}

export default function SellerLocationsPage() {
  const t = useTranslations("Pages.sellerLocations");
  const tt = useTranslations("SellerLocationsTable");
  const locationsQuery = useGetSellerLocationsQuery();

  const columns: ColumnDef<SellerList>[] = [
    {
      header: tt("name"),
      accessorKey: "name",
      cell: ({ row }) => <span className="font-medium">{formatLocation(row.original)}</span>,
    },
    { header: tt("city"), accessorKey: "city" },
    { header: tt("state"), accessorKey: "state" },
    {
      header: tt("capacityLimit"),
      accessorKey: "capacityLimit",
      cell: ({ row }) => <span className="tabular-nums">{row.original.capacityLimit}</span>,
    },
    {
      id: "actions",
      header: "",
      cell: ({ row }) => (
        <RowActionsMenu>
          <RowActionLink
            href={ROUTES.SELLER_LOCATIONS.UPDATE(row.original.userId)}
            icon={<Pencil className="size-4" />}
          >
            {tt("edit")}
          </RowActionLink>
        </RowActionsMenu>
      ),
    },
  ];

  return (
    <ListPageLayout
      title={t("title")}
      description={t("description")}
    >
      <DataTable columns={columns} source={fromQuery(locationsQuery)} />
    </ListPageLayout>
  );
}
