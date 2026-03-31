"use client";

import { DataTable } from "@/components/shared/data-table";
import { ListPageLayout } from "@/components/shared/list-page-layout";
import {
  RowActionButton,
  RowActionLink,
  RowActionsMenu,
} from "@/components/shared/row-actions-menu";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ROUTES } from "@/lib/constants/routes";
import { formatDate } from "@/lib/utils/date";
import { downloadFile } from "@/lib/utils/download";
import { useGetContainersQuery } from "@/store/slices/containers";
import type { ContainerList, ShipmentStatus } from "@/store/slices/containers/types";
import { useLazyGetManifestDownloadUrlQuery } from "@/store/slices/manifest";
import { fromQuery } from "@/types/async-data";
import { ColumnDef } from "@tanstack/react-table";
import { Download, Eye, LinkIcon, Pencil } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { ShipmentStatusBadge } from "./components/badges";
import { STATUS_FILTER_OPTIONS } from "./components/schema";

function getStatusFilterLabel(value: string): string {
  return value;
}

function RowActionsCell({
  container,
  canEdit
}: {
  container: ContainerList;
  canEdit: boolean;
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
        toast.error("manifestDownloadFailed");
      }
    } catch {
      toast.error("manifestDownloadFailed");
    }
  };

  return (
    <RowActionsMenu>
      <RowActionLink
        href={ROUTES.CONTAINERS.DETAIL(container.id)}
        icon={<Eye className="size-4" />}
      >
        {"view"}
      </RowActionLink>
      {container.manifestFileName && (
        <RowActionButton
          onClick={handleDownloadManifest}
          icon={<Download className="size-4" />}
        >
          {"downloadManifest"}
        </RowActionButton>
      )}
      {canEdit && (
        <RowActionLink
          href={ROUTES.CONTAINERS.UPDATE(container.id)}
          icon={<Pencil className="size-4" />}
        >
          {"edit"}
        </RowActionLink>
      )}
    </RowActionsMenu>
  );
}

export default function ExerciseManangementPage() {
  const containersQuery = useGetContainersQuery();
  const containers = containersQuery.data ?? [];
  const [statusFilter, setStatusFilter] = useState("All");


  const filteredContainers =
    statusFilter === "All"
      ? containers
      : containers.filter((c) => c.shipmentStatus === statusFilter);

  const columns: ColumnDef<ContainerList>[] = [
    {
      header: "SN",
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
    { header: "Name", accessorKey: "supplierName" },
    { header: "Difficulty", accessorKey: "intermediaryName" },
    { header: "Type", accessorKey: "sellerLocation" },
    {
      header: "Movement",
      cell: ({ row }) => formatDate(row.original.shipmentDate),
    },
    {
      header: "BodyPosition",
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
      header: "Laterility",
      cell: ({ row }) => (
        <ShipmentStatusBadge value={row.original.shipmentStatus as ShipmentStatus} />
      ),
    },
    {
      header: "Plane of Motion",
      cell: ({ row }) => (
        <ShipmentStatusBadge value={row.original.shipmentStatus as ShipmentStatus} />
      ),
    },
    {
      header: "Is Active",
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
          canEdit={true}
        />
      ),
    },
  ];


  return (
    <ListPageLayout
      title={"Exercise Management"}
      description={"View List of Exercises"}
      createHref={ROUTES.EXERCISE_MANAGEMENT.CREATE}
      createLabel={"create"}
    >

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
        <p className="text-sm text-muted-foreground">
          Group By
        </p>
        <Select
          value={statusFilter}
          onValueChange={(v) => setStatusFilter(v ?? "Exercise")}
        >
          <SelectTrigger className="w-full sm:w-[200px]">
            <SelectValue
              placeholder={"filterByStatus"}
              display={getStatusFilterLabel(statusFilter)}
            />
          </SelectTrigger>
          <SelectContent>
            {STATUS_FILTER_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {getStatusFilterLabel(opt.value)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

      </div>

      <DataTable
        columns={columns}
        source={fromQuery({ data: filteredContainers, isLoading: containersQuery.isLoading })}
      />
    </ListPageLayout>
  );
}
