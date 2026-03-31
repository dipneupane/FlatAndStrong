"use client";

import { createStatusBadge } from "@/components/shared/status-badge";
import type { EntityStatusBasic } from "@/lib/constants/status";

const ENTITY_STATUS_VARIANTS: Record<EntityStatusBasic, string> = {
  Active: "bg-primary/15 text-primary",
  Inactive: "bg-muted text-muted-foreground",
};

export const EntityStatusBadge = createStatusBadge<EntityStatusBasic>({
  variants: ENTITY_STATUS_VARIANTS,
  capitalize: true,
});
