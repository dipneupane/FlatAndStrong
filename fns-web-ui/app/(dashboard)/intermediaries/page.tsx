"use client";

import { ListPageLayout } from "@/components/shared/list-page-layout";
import { DataTable } from "@/components/shared/data-table";
import { fromQuery } from "@/types/async-data";
import { ColumnDef } from "@tanstack/react-table";
import { Pencil, Eye } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { RowActionsMenu, RowActionLink } from "@/components/shared/row-actions-menu";
import { useGetIntermediariesQuery } from "@/store/slices/intermediaries";
import { ROUTES } from "@/lib/constants/routes";
import type { IntermediaryList } from "@/store/slices/intermediaries/types";
import { EntityStatusBadge } from "./components/badges";
import { useTranslations } from "next-intl";

export default function IntermediariesPage() {
  const t = useTranslations("Pages.intermediaries");
  const tt = useTranslations("IntermediariesTable");
  const intermediariesQuery = useGetIntermediariesQuery();

  const columns: ColumnDef<IntermediaryList>[] = [
    {
      header: tt("name"),
      accessorKey: "contactName",
      cell: ({ row }) => (
        <ButtonLink
          variant="link"
          href={ROUTES.INTERMEDIARIES.DETAIL(row.original.id)}
          className="font-medium"
        >
          {row.original.contactName}
        </ButtonLink>
      ),
    },
    { header: tt("companyName"), accessorKey: "companyName" },
    { header: tt("supplierCount"), accessorKey: "supplierCount" },
    {
      header: tt("preferredContact"),
      cell: ({ row }) => (
        <div className="flex flex-col">
          <span className="capitalize">{row.original.preferredContact}</span>
          {row.original.preferredContact === "WhatsApp" &&
          row.original.phoneNumber ? (
            <span className="text-xs text-muted-foreground">
              {row.original.dialCode ? `${row.original.dialCode} ` : ""}
              {row.original.phoneNumber}
            </span>
          ) : null}
        </div>
      ),
    },
    {
      header: tt("status"),
      cell: ({ row }) => <EntityStatusBadge value={row.original.status} />,
    },
    {
      id: "actions",
      header: "",
      cell: ({ row }) => (
        <RowActionsMenu>
          <RowActionLink
            href={ROUTES.INTERMEDIARIES.DETAIL(row.original.id)}
            icon={<Eye className="size-4" />}
          >
            {tt("view")}
          </RowActionLink>
          <RowActionLink
            href={ROUTES.INTERMEDIARIES.UPDATE(row.original.id)}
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
      createHref={ROUTES.INTERMEDIARIES.CREATE}
      createLabel={t("create")}
    >
      <DataTable columns={columns} source={fromQuery(intermediariesQuery)} />
    </ListPageLayout>
  );
}
