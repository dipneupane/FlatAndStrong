"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ListPageLayout } from "@/components/shared/list-page-layout";
import { DataTable } from "@/components/shared/data-table";
import { fromQuery } from "@/types/async-data";
import { useAuth } from "@/components/providers/auth-provider";
import { Permission, UserRole } from "@/lib/constants/role-permission-constant";
import { hasPermission } from "@/lib/navigation/navigation-utils";
import { ColumnDef } from "@tanstack/react-table";
import { ButtonLink } from "@/components/ui/button-link";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ROUTES } from "@/lib/constants/routes";
import { useGetContainersQuery } from "@/store/slices/containers";
import type { ContainerList, ShipmentStatus } from "@/store/slices/containers/types";
import { StatCard } from "./components/stat-card";
import { ShipmentStatusBadge } from "./components/badges";
import { STATUS_FILTER_OPTIONS } from "./components/schema";
import type { PagesContainersTableTranslator, PagesContainersTranslator } from "@/types/i18n";
import { Package, Ship, CheckCircle, Eye, Pencil, LinkIcon, Download } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  RowActionsMenu,
  RowActionLink,
  RowActionButton,
} from "@/components/shared/row-actions-menu";
import { useLazyGetManifestDownloadUrlQuery } from "@/store/slices/manifest";
import { downloadFile } from "@/lib/utils/download";
import { toast } from "sonner";
import { formatDate } from "@/lib/utils/date";

function getStatusFilterLabel(value: string, t: PagesContainersTranslator): string {
  if (value === "All") return t("allStatuses");
  if (value === "IN TRANSIT") return t("inTransit");
  if (value === "CHECKED IN") return t("checkedIn");
  return value;
}

function RowActionsCell({
  container,
  canEdit,
  tc,
}: {
  container: ContainerList;
  canEdit: boolean;
  tc: PagesContainersTableTranslator;
}) {
  const [getDownloadUrl] = useLazyGetManifestDownloadUrlQuery();

  const handleDownloadManifest = async () => {
    try {
      const result = await getDownloadUrl(container.id);
      if (result.data) {
        const filename =
          container.manifestFileName ?? `manifest_container-${container.id}.xlsx`;
        downloadFile(result.data, filename);
      } else if (result.error) {
        toast.error(tc("manifestDownloadFailed"));
      }
    } catch {
      toast.error(tc("manifestDownloadFailed"));
    }
  };

  return (
    <RowActionsMenu>
      <RowActionLink
        href={ROUTES.CONTAINERS.DETAIL(container.id)}
        icon={<Eye className="size-4" />}
      >
        {tc("view")}
      </RowActionLink>
      {container.manifestFileName && (
        <RowActionButton
          onClick={handleDownloadManifest}
          icon={<Download className="size-4" />}
        >
          {tc("downloadManifest")}
        </RowActionButton>
      )}
      {canEdit && (
        <RowActionLink
          href={ROUTES.CONTAINERS.UPDATE(container.id)}
          icon={<Pencil className="size-4" />}
        >
          {tc("edit")}
        </RowActionLink>
      )}
    </RowActionsMenu>
  );
}

export default function ContainersPage() {
  const t = useTranslations("Pages.containers");
  const tc = useTranslations("Pages.containersTable");
  const { role } = useAuth();
  const containersQuery = useGetContainersQuery();
  const containers = containersQuery.data ?? [];
  const [statusFilter, setStatusFilter] = useState("All");

  const isSellerOwner = role === UserRole.SELLER_OWNER;
  const canCreate = !!role && hasPermission(role, [Permission.CREATE_CONTAINER]);
  const canEdit = !!role && hasPermission(role, [Permission.UPDATE_CONTAINER]);

  const total = containers.length;
  const transit = containers.filter((c) => c.shipmentStatus === "IN TRANSIT").length;
  const checkedIn = containers.filter((c) => c.shipmentStatus === "CHECKED IN").length;

  const filteredContainers =
    statusFilter === "All"
      ? containers
      : containers.filter((c) => c.shipmentStatus === statusFilter);

  const columns: ColumnDef<ContainerList>[] = [
    {
      header: tc("containerNumber"),
      accessorKey: "id",
      cell: ({ row }) => (
        <ButtonLink
          variant="link"
          href={ROUTES.CONTAINERS.DETAIL(row.original.id)}
          className="font-medium p-0 h-auto"
        >
          #{row.original.id}
        </ButtonLink>
      ),
    },
    { header: tc("supplier"), accessorKey: "supplierName" },
    { header: tc("intermediary"), accessorKey: "intermediaryName" },
    { header: tc("destination"), accessorKey: "sellerLocation" },
    {
      header: tc("shipmentDate"),
      cell: ({ row }) => formatDate(row.original.shipmentDate),
    },
    {
      header: tc("commitment"),
      cell: ({ row }) =>
        row.original.commitmentId ? (
          <ButtonLink
            variant="link"
            href={ROUTES.COMMITMENTS.DETAIL(row.original.commitmentId)}
            className="p-0 h-auto gap-1"
          >
            <LinkIcon className="size-3" />
            #{row.original.commitmentId}
          </ButtonLink>
        ) : (
          <Badge variant="outline" className="text-xs text-muted-foreground">
            Direct
          </Badge>
        ),
    },
    {
      header: tc("status"),
      cell: ({ row }) => (
        <ShipmentStatusBadge value={row.original.shipmentStatus as ShipmentStatus} />
      ),
    },
    {
      id: "actions",
      header: "",
      cell: ({ row }) => (
        <RowActionsCell
          container={row.original}
          canEdit={canEdit}
          tc={tc}
        />
      ),
    },
  ];

  const description = isSellerOwner
    ? t("descriptionSeller")
    : t("description");

  return (
    <ListPageLayout
      title={t("title")}
      description={description}
      createHref={canCreate ? ROUTES.CONTAINERS.CREATE : undefined}
      createLabel={t("create")}
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          icon={<Package className="h-6 w-6" />}
          value={total}
          label={t("totalContainers")}
          onClick={() => setStatusFilter("All")}
          iconClassName="bg-primary/10 text-primary"
        />
        <StatCard
          icon={<Ship className="h-6 w-6" />}
          value={transit}
          label={t("inTransit")}
          onClick={() => setStatusFilter("IN TRANSIT")}
          iconClassName="bg-secondary/20 text-secondary-foreground"
        />
        <StatCard
          icon={<CheckCircle className="h-6 w-6" />}
          value={checkedIn}
          label={t("checkedIn")}
          onClick={() => setStatusFilter("CHECKED IN")}
          iconClassName="bg-primary/15 text-primary"
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
        <Select
          value={statusFilter}
          onValueChange={(v) => setStatusFilter(v ?? "All")}
        >
          <SelectTrigger className="w-full sm:w-[200px]">
            <SelectValue
              placeholder={t("filterByStatus")}
              display={getStatusFilterLabel(statusFilter, t)}
            />
          </SelectTrigger>
          <SelectContent>
            {STATUS_FILTER_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {getStatusFilterLabel(opt.value, t)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <p className="text-sm text-muted-foreground">
          {t("showingCount", { filtered: filteredContainers.length, total })}
        </p>
      </div>

      <DataTable
        columns={columns}
        source={fromQuery({ data: filteredContainers, isLoading: containersQuery.isLoading })}
      />
    </ListPageLayout>
  );
}
