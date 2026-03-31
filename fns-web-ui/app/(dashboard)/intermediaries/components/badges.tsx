"use client";

import { createStatusBadge } from "@/components/shared/status-badge";
import type {
  EntityStatus,
  CommitmentEntityStatus,
} from "@/lib/constants/status";

const ENTITY_STATUS_VARIANTS: Record<EntityStatus, string> = {
  Active: "bg-primary/15 text-primary",
  Inactive: "bg-muted text-muted-foreground",
  Suspended: "bg-destructive/10 text-destructive",
  OnBoarding: "bg-secondary/20 text-secondary-foreground",
};

const COMMITMENT_ENTITY_STATUS_VARIANTS: Record<CommitmentEntityStatus, string> = {
  Active: "bg-primary/15 text-primary",
  Pending: "bg-secondary/20 text-secondary-foreground",
  Rejected: "bg-destructive/10 text-destructive",
  Cancelled: "bg-muted text-muted-foreground",
};

export const EntityStatusBadge = createStatusBadge<EntityStatus>({
  variants: ENTITY_STATUS_VARIANTS,
  capitalize: true,
});

export const CommitmentStatusBadge = createStatusBadge<CommitmentEntityStatus>({
  variants: COMMITMENT_ENTITY_STATUS_VARIANTS,
});
