"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ListPageLayout } from "@/components/shared/list-page-layout";
import { DataTable } from "@/components/shared/data-table";
import { fromQuery } from "@/types/async-data";
import type { ColumnDef } from "@tanstack/react-table";
import { formatDate } from "@/lib/utils/date";
import { Loader2, Eye, Pencil, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CommitmentStatusBadge } from "../components/commitment-status-badge";
import { ButtonLink } from "@/components/ui/button-link";
import {
  RowActionsMenu,
  RowActionLink,
  RowActionButton,
  RowActionSeparator,
} from "@/components/shared/row-actions-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { toast } from "sonner";
import { ROUTES } from "@/lib/constants/routes";
import {
  useGetCommitmentsQuery,
  useDeleteCommitmentMutation,
} from "@/store/slices/commitments";
import type { CommitmentList } from "@/store/slices/commitments/types";

export function AdminCommitment() {
  const t = useTranslations("Pages.commitments");
  const tc = useTranslations("Pages.commitmentsTable");
  const commitmentsQuery = useGetCommitmentsQuery();
  const [deleteCommitment, { isLoading: isDeleting }] = useDeleteCommitmentMutation();
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const handleDeleteClick = (id: number) => {
    setDeleteId(id);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!deleteId) return;
    try {
      const result = await deleteCommitment(deleteId).unwrap();
      if (result.succeeded) {
        toast.success(t("deletedSuccess"));
        setDeleteDialogOpen(false);
        setDeleteId(null);
      } else {
        toast.error(result.messages?.[0] ?? t("deleteFailed"));
      }
    } catch {}
  };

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
          <RowActionLink
            href={ROUTES.COMMITMENTS.UPDATE(row.original.id)}
            icon={<Pencil className="size-4" />}
          >
            {tc("edit")}
          </RowActionLink>
          <RowActionSeparator />
          <RowActionButton
            onClick={() => handleDeleteClick(row.original.id)}
            icon={<Trash2 className="size-4" />}
            variant="destructive"
          >
            {tc("delete")}
          </RowActionButton>
        </RowActionsMenu>
      ),
    },
  ];

  return (
    <>
      <ListPageLayout
        title={t("title")}
        description={t("adminDescription")}
        createHref={ROUTES.COMMITMENTS.CREATE}
        createLabel={t("add")}
      >
        <DataTable columns={columns} source={fromQuery(commitmentsQuery)} />
      </ListPageLayout>

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{tc("deleteTitle")}</AlertDialogTitle>
            <AlertDialogDescription>{tc("deleteConfirmation")}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>{tc("cancel")}</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              onClick={handleDeleteConfirm}
              disabled={isDeleting}
            >
              {isDeleting ? (
                <>
                  <Loader2 className="mr-2 size-4 animate-spin" />
                  {tc("deleting")}
                </>
              ) : (
                tc("confirm")
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
