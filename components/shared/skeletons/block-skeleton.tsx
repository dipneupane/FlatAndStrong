import { Skeleton } from "@/components/ui/skeleton";

interface BlockSkeletonProps {
  blocks?: number;
}

export function BlockSkeleton({ blocks = 3 }: BlockSkeletonProps) {
  return (
    <div className="flex flex-wrap gap-6">
      {Array.from({ length: blocks }).map((_, i) => (
        <Skeleton key={i} className="h-8 w-20" />
      ))}
    </div>
  );
}
