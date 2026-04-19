"use client";

import { DataTable } from "@/components/shared/data-table";
import { ListPageLayout } from "@/components/shared/list-page-layout";
import {
  RowActionLink,
  RowActionsMenu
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
import { Skeleton } from "@/components/ui/skeleton";
import { ROUTES } from "@/lib/constants/routes";
import { useGetExercisesQuery } from "@/store/services/exerrciseCatalog";
import { exerciseDto, exerciseGroupBy } from "@/store/services/exerrciseCatalog/types";
import { fromQuery } from "@/types/async-data";
import { ColumnDef } from "@tanstack/react-table";
import { Pencil } from "lucide-react";
import { useMemo, useState } from "react";
import { STATUS_FILTER_OPTIONS } from "./components/schema";

function RowActionsCell({
  container
}: {
  container: exerciseDto;
}) {

  return (
    <RowActionsMenu>
      <RowActionLink
        href={ROUTES.EXERCISE_MANAGEMENT.UPDATE(container.id)}
        icon={<Pencil className="size-4" />}
      >
        {"edit"}
      </RowActionLink>

    </RowActionsMenu>
  );
}

export default function ExerciseManangementPage() {


  const [statusFilter, setStatusFilter] = useState(exerciseGroupBy.Exercise);
  const { data: exerciseListData, isFetching } = useGetExercisesQuery(statusFilter, { refetchOnMountOrArgChange: true });
  const exerciseList = useMemo(() => exerciseListData ?? [], [exerciseListData])
  const columns: ColumnDef<exerciseDto>[] = [
    {
      header: "SN",
      accessorKey: "id"
    },
    { header: "Name", accessorKey: "exerciseName" },
    { header: "Difficulty", accessorKey: "difficultyLevel" },
    { header: "Type", accessorKey: "exerciseType" },
    {
      header: "Movement",
      accessorKey: "movementPattern",
    },
    {
      header: "BodyPosition",
      accessorKey: "bodyPosition"
    },
    {
      header: "Laterility",
      accessorKey: "laterality"
    },
    {
      header: "Plane of Motion",
      accessorKey: "planeOfMotion"
    },
    {
      header: "Is Active",
      accessorKey: "isActive",
      cell: ({ row }) => (
        <Badge variant={row.original.isActive ? "default" : "destructive"}>{row.original.isActive ? "Yes" : "No"}</Badge>
      ),
    },
    {
      id: "actions",
      header: "",
      cell: ({ row }) => (
        <RowActionsCell
          container={row.original}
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
          onValueChange={(v) => setStatusFilter(v ?? exerciseGroupBy.Exercise)}
        >
          <SelectTrigger className="w-full sm:w-[200px]">
            <SelectValue
              placeholder={"filterByStatus"}
              display={exerciseGroupBy[statusFilter]}
            />
          </SelectTrigger>
          <SelectContent>
            {STATUS_FILTER_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {exerciseGroupBy[opt.value]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

      </div>
      {isFetching && exerciseList.length === 0 ? (
        <div className="flex flex-col gap-4">
          {["group-1", "group-2", "group-3"].map((key) => (
            <div key={key} className="flex flex-col gap-2">
              <Skeleton className="h-6 w-40" />
              <Skeleton className="h-48 w-full" />
            </div>
          ))}
        </div>
      ) : (
        exerciseList.map((item) => (
          <div key={item.groupName}>
            <h2 className="text-lg font-semibold mb-2">{item.groupName}</h2>
            <DataTable
              columns={columns}
              source={fromQuery({
                data: item.exercises,
                isLoading: isFetching,
              })}
            />
          </div>
        ))
      )}


    </ListPageLayout>
  );
}
