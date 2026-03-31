"use client";

import { createStatusBadge } from "@/components/shared/status-badge";
import type { ShipmentStatus } from "@/store/slices/containers/types";
import { STATUS_LABELS } from "./schema";

const STATUS_VARIANTS: Record<ShipmentStatus, string> = {
  "IN TRANSIT": "bg-secondary/20 text-secondary-foreground",
  "CHECKED IN": "bg-primary/15 text-primary",
};

export const ShipmentStatusBadge = createStatusBadge<ShipmentStatus>({
  variants: STATUS_VARIANTS,
  labels: STATUS_LABELS,
});
