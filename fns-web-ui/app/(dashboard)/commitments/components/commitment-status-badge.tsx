"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type CommitmentStatus = "open" | "partial" | "fulfilled";

function getStatus(fulfilledCount: number, total: number): CommitmentStatus {
  if (fulfilledCount >= total) return "fulfilled";
  if (fulfilledCount > 0) return "partial";
  return "open";
}

export function CommitmentStatusBadge({
  fulfilledCount = 0,
  noOfContainers,
  labelOpen,
  labelPartial,
  labelFulfilled,
  className,
}: {
  fulfilledCount?: number;
  noOfContainers: number;
  labelOpen: string;
  labelPartial: string;
  labelFulfilled: string;
  className?: string;
}) {
  const status = getStatus(fulfilledCount, noOfContainers);
  const label =
    status === "fulfilled" ? labelFulfilled : status === "partial" ? labelPartial : labelOpen;

  return (
    <Badge
      variant="secondary"
      className={cn(
        "text-xs font-normal",
        status === "fulfilled" &&
          "bg-brand-success/10 text-brand-success border-brand-success/20",
        status === "partial" &&
          "bg-brand-primary/10 text-brand-primary border-brand-primary/20",
        status === "open" && "bg-muted text-muted-foreground",
        className
      )}
    >
      {label}
    </Badge>
  );
}
