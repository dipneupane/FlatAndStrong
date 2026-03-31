"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { ColumnDef } from "@tanstack/react-table";
import { Pencil, ShieldX } from "lucide-react";
import { useAuth } from "@/components/providers/auth-provider";
import { DataTable } from "@/components/shared/data-table";
import { fromQuery } from "@/types/async-data";
import { ListPageLayout } from "@/components/shared/list-page-layout";
import { NoContent } from "@/components/shared/no-content";
import { PageHeader } from "@/components/shared/page-header";
import { ButtonLink } from "@/components/ui/button-link";
import { ROUTES } from "@/lib/constants/routes";
import { RowActionsMenu, RowActionLink } from "@/components/shared/row-actions-menu";
import { UserRole } from "@/lib/constants/role-permission-constant";
import { formatRate } from "@/lib/utils/format";
import { useGetSuppliersQuery } from "@/store/slices/suppliers";
import type { SupplierList } from "@/store/slices/suppliers/types";

export default function SuppliersPage() {
  const t = useTranslations("Pages.suppliers");
  const tt = useTranslations("SuppliersTable");
  const tUnauth = useTranslations("Unauthorized");
  const router = useRouter();
  const { role } = useAuth();
  const suppliersQuery = useGetSuppliersQuery(undefined, {
    skip: role !== UserRole.INTERMEDIARY,
  });
  const suppliers = suppliersQuery.data ?? [];

  useEffect(() => {
    if (role != null && role !== UserRole.INTERMEDIARY) {
      router.replace(ROUTES.HOME);
    }
  }, [role, router]);

  if (role != null && role !== UserRole.INTERMEDIARY) {
    return (
      <>
        <PageHeader title={t("title")} description={t("description")} />
        <NoContent
          icon={ShieldX}
          title={tUnauth("title")}
          description={tUnauth("noPermissionDescription")}
        />
      </>
    );
  }

  const columns: ColumnDef<SupplierList>[] = [
    {
      header: tt("name"),
      accessorKey: "name",
      cell: ({ row }) => (
        <ButtonLink
          variant="link"
          href={ROUTES.SUPPLIERS.UPDATE(row.original.id)}
          className="font-medium"
        >
          {row.original.name}
        </ButtonLink>
      ),
    },
    { header: tt("email"), accessorKey: "emailAddress" },
    {
      header: tt("scRate"),
      accessorKey: "scRate",
      cell: ({ row }) => formatRate(row.original.scRate),
    },
    {
      header: tt("icRate"),
      accessorKey: "icRate",
      cell: ({ row }) => formatRate(row.original.icRate),
    },
    {
      header: tt("snRate"),
      accessorKey: "snRate",
      cell: ({ row }) => formatRate(row.original.snRate),
    },
    {
      header: tt("depositsEnabled"),
      accessorKey: "depositsEnabled",
      cell: ({ row }) => (row.original.depositsEnabled ? tt("yes") : tt("no")),
    },
    {
      id: "actions",
      header: "",
      cell: ({ row }) => (
        <RowActionsMenu>
          <RowActionLink
            href={ROUTES.SUPPLIERS.UPDATE(row.original.id)}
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
      createHref={ROUTES.SUPPLIERS.CREATE}
      createLabel={t("create")}
    >
      <DataTable columns={columns} source={fromQuery(suppliersQuery)} />
    </ListPageLayout>
  );
}
