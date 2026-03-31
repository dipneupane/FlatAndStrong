"use client";

import { useTranslations } from "next-intl";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DataTable } from "@/components/shared/data-table";
import { fromQuery } from "@/types/async-data";
import { NoContent } from "@/components/shared/no-content";
import { Users } from "lucide-react";
import { useGetSuppliersByIntermediaryIdQuery } from "@/store/slices/suppliers";
import { useSuppliersTableColumns } from "../suppliers/suppliers-table-columns";

export function SuppliersTab({ intermediaryId }: { intermediaryId: number }) {
  const tEmpty = useTranslations("Pages.empty");
  const tDetail = useTranslations("Pages.intermediaryDetail");
  const columnDefs = useSuppliersTableColumns();
  const suppliersQuery =
    useGetSuppliersByIntermediaryIdQuery(intermediaryId, { skip: !intermediaryId });
  const suppliers = suppliersQuery.data ?? [];

  if (!suppliers.length && !suppliersQuery.isLoading) {
    return (
      <Card>
        <CardContent className="py-12">
          <NoContent
            icon={Users}
            title={tEmpty("noSuppliersLinkedTitle")}
            description={tEmpty("noSuppliersLinkedDescription")}
          />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div>
          <CardTitle>{tDetail("suppliersCardTitle")}</CardTitle>
          <p className="text-sm text-muted-foreground">
            {tDetail("suppliersCardDescription")}
          </p>
        </div>
      </CardHeader>
      <CardContent>
        <DataTable
          columns={columnDefs}
          source={fromQuery(suppliersQuery)}
          pagination={false}
        />
      </CardContent>
    </Card>
  );
}
