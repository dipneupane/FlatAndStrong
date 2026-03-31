import { z } from "zod";
import type { IntermediaryDetail } from "@/store/slices/intermediaries/types";
import { ENTITY_STATUS } from "@/lib/constants/status";

export const CONTACT_METHODS = ["Email", "WhatsApp"] as const;
export const STATUS = ENTITY_STATUS;

const baseFields = {
  contactName: z.string().min(1, "Contact name is required"),
  companyName: z.string().min(1, "Company name is required"),
  preferredContact: z.enum(CONTACT_METHODS),
  phoneNumber: z.string(),
  status: z.enum(STATUS),
  country: z.string().optional(),
  address: z.string().optional(),
  note: z.string().optional(),
  supplierCount: z.number().min(0).optional(),
  depositsEnabled: z.boolean(),
};

const phoneRefine = (data: {
  preferredContact: string;
  phoneNumber?: string;
}) => {
  const phone = (data.phoneNumber ?? "").trim();
  if (data.preferredContact === "WhatsApp" && !phone) return false;
  if (!phone) return true;
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 9 && digits.length <= 15;
};

export const IntermediaryFormSchema = z
  .object({
    email: z.string().pipe(z.email({ message: "Please enter a valid email address" })),
    ...baseFields,
  })
  .refine(phoneRefine, {
    message: "Please enter a valid phone number",
    path: ["phoneNumber"],
  });

export const IntermediaryUpdateSchema = z
  .object(baseFields)
  .refine(phoneRefine, {
    message: "Please enter a valid phone number",
    path: ["phoneNumber"],
  });

export type IntermediaryForm = z.infer<typeof IntermediaryFormSchema>;
export type IntermediaryUpdate = z.infer<typeof IntermediaryUpdateSchema>;

export const intermediaryFormDefaults: IntermediaryForm = {
  email: "",
  contactName: "",
  companyName: "",
  preferredContact: "Email",
  phoneNumber: "",
  status: "Active",
  country: "China",
  address: "",
  note: "",
  depositsEnabled: false,
};

export function intermediaryEditDefaults(
  data: IntermediaryDetail
): IntermediaryUpdate {
  return {
    contactName: data.contactName,
    companyName: data.companyName,
    preferredContact: data.preferredContact,
    phoneNumber: data.phoneNumber ?? "",
    status: data.status,
    country: data.country ?? "China",
    address: data.address ?? "",
    note: data.note ?? "",
    supplierCount: data.supplierCount,
    depositsEnabled: data.depositsEnabled ?? false,
  };
}
