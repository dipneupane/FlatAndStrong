import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { TableSkeleton } from "./table-skeleton";

export function ListPageSkeleton({ columnCount = 5 }: { columnCount?: number }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-4 w-96 max-w-full" />
      </div>
      <Card>
        <CardContent className="pt-6">
          <TableSkeleton columnCount={columnCount} rowCount={5} />
        </CardContent>
      </Card>
    </div>
  );
}
