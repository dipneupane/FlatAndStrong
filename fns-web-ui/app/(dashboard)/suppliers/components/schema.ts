import { z } from "zod";
import type { SupplierList } from "@/store/slices/suppliers/types";

export const SupplierFormSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().pipe(z.email({ message: "Please enter a valid email address" })),
  scRate: z.number().min(0, "SC rate is required"),
  icRate: z.number().min(0, "IC rate is required"),
  snRate: z.number().min(0, "SN rate is required"),
});

export type SupplierForm = z.infer<typeof SupplierFormSchema>;

export const SupplierUpdateSchema = z.object({
  id: z.number().min(1, "Supplier is required"),
  name: z.string().min(1, "Name is required"),
  scRate: z.number().min(0, "SC rate is required"),
  icRate: z.number().min(0, "IC rate is required"),
  snRate: z.number().min(0, "SN rate is required"),
});

export type SupplierUpdateForm = z.infer<typeof SupplierUpdateSchema>;

export const supplierFormDefaults: SupplierForm = {
  name: "",
  email: "",
  scRate: 0,
  icRate: 0,
  snRate: 0,
};

export function supplierEditDefaults(data: SupplierList): SupplierUpdateForm {
  return {
    id: data.id,
    name: data.name,
    scRate: data.scRate,
    icRate: data.icRate,
    snRate: data.snRate,
  };
}
