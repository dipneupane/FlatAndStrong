"use client";

import { useTranslations } from "next-intl";
import { ListPageLayout } from "@/components/shared/list-page-layout";
import { DataTable } from "@/components/shared/data-table";
import { fromQuery } from "@/types/async-data";
import type { ColumnDef } from "@tanstack/react-table";
import { formatDate } from "@/lib/utils/date";
import { Eye } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CommitmentStatusBadge } from "../components/commitment-status-badge";
import { ButtonLink } from "@/components/ui/button-link";
import { RowActionsMenu, RowActionLink } from "@/components/shared/row-actions-menu";
import { useGetCommitmentsQuery } from "@/store/slices/commitments";
import type { CommitmentList } from "@/store/slices/commitments/types";
import { ROUTES } from "@/lib/constants/routes";

export function SellerCommitment() {
  const t = useTranslations("Pages.commitments");
  const tc = useTranslations("Pages.commitmentsTable");
  const commitmentsQuery = useGetCommitmentsQuery();

  const columns: ColumnDef<CommitmentList>[] = [
    {
      header: tc("commitmentNumber"),
      accessorKey: "id",
      cell: ({ row }) => (
        <ButtonLink
          variant="link"
          href={ROUTES.COMMITMENTS.DETAIL(row.original.id)}
          className="h-auto p-0 font-medium"
        >
          #{row.original.id}
        </ButtonLink>
      ),
    },
    { header: tc("supplier"), accessorKey: "supplierName" },
    { header: tc("intermediary"), accessorKey: "intermediaryName" },
    { header: tc("destination"), accessorKey: "sellerLocation" },
    {
      header: tc("containers"),
      accessorKey: "noOfContainers",
      cell: ({ row }) => (
        <Badge variant="secondary" className="text-xs tabular-nums">
          {row.original.noOfContainers}
        </Badge>
      ),
    },
    {
      header: tc("status"),
      id: "status",
      cell: ({ row }) => (
        <CommitmentStatusBadge
          fulfilledCount={row.original.fulfilledCount}
          noOfContainers={row.original.noOfContainers}
          labelOpen={tc("statusOpen")}
          labelPartial={tc("statusPartial")}
          labelFulfilled={tc("statusFulfilled")}
        />
      ),
    },
    {
      header: tc("startDate"),
      accessorKey: "startDate",
      cell: ({ getValue }) => {
        const val = getValue();
        return typeof val === "string" ? formatDate(val) : "—";
      },
    },
    {
      id: "actions",
      header: "",
      cell: ({ row }) => (
        <RowActionsMenu>
          <RowActionLink
            href={ROUTES.COMMITMENTS.DETAIL(row.original.id)}
            icon={<Eye className="size-4" />}
          >
            {tc("view")}
          </RowActionLink>
        </RowActionsMenu>
      ),
    },
  ];

  return (
    <ListPageLayout
      title={t("title")}
      description={t("sellerDescription")}
    >
      <DataTable columns={columns} source={fromQuery(commitmentsQuery)} />
    </ListPageLayout>
  );
}
