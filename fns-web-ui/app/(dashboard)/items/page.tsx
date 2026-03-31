"use client";

import { ListPageLayout } from "@/components/shared/list-page-layout";
import { DataTable } from "@/components/shared/data-table";
import { fromQuery } from "@/types/async-data";
import { ColumnDef } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { ROUTES } from "@/lib/constants/routes";
import { useGetSellerItemsQuery } from "@/store/slices/dashboard";
import type { ContainerItem } from "@/store/slices/dashboard/types";
import { Eye } from "lucide-react";
import { RowActionsMenu, RowActionLink } from "@/components/shared/row-actions-menu";
import { useTranslations } from "next-intl";

export default function ItemsPage() {
  const t = useTranslations("Pages.items");
  const tCols = useTranslations("Items.columns");
  const tMatch = useTranslations("Items.match");
  const tCommon = useTranslations("Common");
  const itemsQuery = useGetSellerItemsQuery();

  const matchLabel = (status: ContainerItem["matchStatus"]) => {
    switch (status) {
      case "PENDING":
        return tMatch("pending");
      case "AUTO_MATCHED":
      case "MANUAL_MATCHED":
        return tMatch("matched");
      case "NEW_ITEM":
        return tMatch("new");
      case "SKIPPED":
        return tMatch("skipped");
      default:
        return status;
    }
  };

  const columns: ColumnDef<ContainerItem>[] = [
    {
      header: tCols("item"),
      accessorKey: "title",
      cell: ({ row }) => (
        <div>
          <p className="font-medium">{row.original.title}</p>
          {row.original.description ? (
            <p className="text-xs text-muted-foreground">{row.original.description}</p>
          ) : null}
        </div>
      ),
    },
    {
      header: tCols("container"),
      accessorKey: "containerNumber",
      cell: ({ row }) => (
        <ButtonLink
          variant="link"
          href={ROUTES.CONTAINERS.DETAIL(row.original.containerId)}
          className="p-0 h-auto font-medium"
        >
          {row.original.containerNumber}
        </ButtonLink>
      ),
    },
    { header: tCols("supplier"), accessorKey: "supplierName" },
    { header: tCols("qty"), accessorKey: "quantity" },
    { header: tCols("condition"), accessorKey: "condition" },
    {
      id: "status",
      header: tCols("status"),
      cell: ({ row }) => (
        <Badge
          variant={row.original.matchStatus === "PENDING" || row.original.matchStatus === "NEW_ITEM" ? "secondary" : "default"}
          className="font-normal"
        >
          {matchLabel(row.original.matchStatus)}
        </Badge>
      ),
    },
    {
      id: "actions",
      header: "",
      cell: ({ row }) => (
        <RowActionsMenu>
          <RowActionLink
            href={ROUTES.CONTAINERS.DETAIL(row.original.containerId)}
            icon={<Eye className="size-4" />}
          >
            {tCommon("view")}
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
      <DataTable columns={columns} source={fromQuery(itemsQuery)} />
    </ListPageLayout>
  );
}
