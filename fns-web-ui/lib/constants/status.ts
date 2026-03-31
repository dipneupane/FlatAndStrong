export const ENTITY_STATUS = [
  "Active",
  "Inactive",
  "Suspended",
  "OnBoarding",
] as const;

export type EntityStatus = (typeof ENTITY_STATUS)[number];

export const ENTITY_STATUS_BASIC = ["Active", "Inactive"] as const;

export type EntityStatusBasic = (typeof ENTITY_STATUS_BASIC)[number];

export const COMMITMENT_ENTITY_STATUS = [
  "Active",
  "Pending",
  "Rejected",
  "Cancelled",
] as const;

export type CommitmentEntityStatus = (typeof COMMITMENT_ENTITY_STATUS)[number];
