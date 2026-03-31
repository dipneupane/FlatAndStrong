"use client";

import { useTranslations } from "next-intl";
import type { ColumnDef } from "@tanstack/react-table";
import { HelpCircle } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { formatRate } from "@/lib/utils/format";
import type { SupplierList } from "@/store/slices/suppliers/types";

export function useSuppliersTableColumns(): ColumnDef<SupplierList>[] {
  const tt = useTranslations("SuppliersTable");
  const tTooltips = useTranslations("Forms.tooltips");

  return [
    { header: tt("name"), accessorKey: "name" },
    { header: tt("email"), accessorKey: "emailAddress" },
    {
      header: () => (
        <Tooltip>
          <TooltipTrigger
            render={
              <span className="inline-flex cursor-help items-center gap-1">
                {tt("scRate")}
                <HelpCircle className="size-3.5 text-muted-foreground" />
              </span>
            }
          />
          <TooltipContent>{tTooltips("scRate")}</TooltipContent>
        </Tooltip>
      ),
      accessorKey: "scRate",
      cell: ({ row }) => formatRate(row.original.scRate),
    },
    {
      header: () => (
        <Tooltip>
          <TooltipTrigger
            render={
              <span className="inline-flex cursor-help items-center gap-1">
                {tt("icRate")}
                <HelpCircle className="size-3.5 text-muted-foreground" />
              </span>
            }
          />
          <TooltipContent>{tTooltips("icRate")}</TooltipContent>
        </Tooltip>
      ),
      accessorKey: "icRate",
      cell: ({ row }) => formatRate(row.original.icRate),
    },
    {
      header: () => (
        <Tooltip>
          <TooltipTrigger
            render={
              <span className="inline-flex cursor-help items-center gap-1">
                {tt("snRate")}
                <HelpCircle className="size-3.5 text-muted-foreground" />
              </span>
            }
          />
          <TooltipContent>{tTooltips("snRate")}</TooltipContent>
        </Tooltip>
      ),
      accessorKey: "snRate",
      cell: ({ row }) => formatRate(row.original.snRate),
    },
    {
      header: tt("depositsEnabled"),
      accessorKey: "depositsEnabled",
      cell: ({ row }) => (row.original.depositsEnabled ? tt("yes") : tt("no")),
    },
  ];
}
