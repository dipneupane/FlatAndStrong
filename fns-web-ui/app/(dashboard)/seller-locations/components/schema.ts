import { z } from "zod";
import type { SellerLocationDetail } from "@/store/slices/seller-locations/types";

export const SellerLocationUpdateSchema = z.object({
  capacityLimit: z.number().min(0, "Capacity limit must be 0 or greater"),
  note: z.string().optional().or(z.literal("")),
});

export const SellerLocationFormSchema = z.object({
  name: z.string(),
  address1: z.string().optional().or(z.literal("")),
  city: z.string(),
  state: z.string(),
  zip: z.string().optional().or(z.literal("")),
  capacityLimit: z.number().min(0, "Capacity limit must be 0 or greater"),
  note: z.string().optional().or(z.literal("")),
});

export type SellerLocationForm = z.infer<typeof SellerLocationFormSchema>;
export type SellerLocationUpdate = z.infer<typeof SellerLocationUpdateSchema>;

export function sellerLocationEditDefaults(
  data: SellerLocationDetail,
): SellerLocationForm {
  return {
    name: data.name,
    address1: data.address1 ?? "",
    city: data.city,
    state: data.state,
    zip: data.zip ?? "",
    capacityLimit: data.capacityLimit,
    note: data.note ?? "",
  };
}
