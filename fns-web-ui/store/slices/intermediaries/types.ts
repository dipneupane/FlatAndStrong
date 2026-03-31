import type { EntityStatus } from "@/lib/constants/status";

export type ContactMethod = "Email" | "WhatsApp";

/** Matches API `GetIntermediaryListDto`. */
export type IntermediaryList = {
  id: number;
  contactName: string;
  companyName: string;
  supplierCount: number;
  preferredContact: ContactMethod;
  phoneNumber: string;
  dialCode: string;
  status: EntityStatus;
};

/** Matches API `GetLocationsByIntermediaryIdDto`. */
export type IntermediaryLocation = {
  sellerLocationId: number;
  sellerLocationName: string;
  city: string;
  state: string;
  supplierName: string;
  containersPerPeriod: number;
  fulfilledCount: number;
};

/** Matches API `GetIntermediaryByIdDto`. */
export type IntermediaryDetail = {
  id: number;
  contactName: string;
  emailAddress: string | null;
  role?: string | null;
  companyName: string;
  supplierCount: number;
  preferredContact: ContactMethod;
  phoneNumber: string | null;
  status: EntityStatus;
  country: string | null;
  dialCode: string | null;
  address: string | null;
  note: string | null;
  depositsEnabled: boolean;
};

export type IntermediaryCreateRequest = {
  email: string;
  contactName: string;
  companyName: string;
  preferredContact: ContactMethod;
  phoneNumber: string;
  status: EntityStatus;
  country?: string;
  address?: string;
  note?: string;
  depositsEnabled: boolean;
};

export type IntermediaryUpdateRequest = {
  id: number;
  contactName: string;
  companyName: string;
  preferredContact: ContactMethod;
  phoneNumber?: string;
  status: EntityStatus;
  country?: string;
  address?: string;
  note?: string;
  depositsEnabled: boolean;
};
