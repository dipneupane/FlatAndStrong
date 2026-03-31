import { z } from "zod";
import {
  SHIPMENT_STATUS,
  type ShipmentStatus,
} from "@/store/slices/containers/types";
import type {
  ContainerCreateRequest,
  ContainerList,
  ContainerUpdateRequest,
} from "@/store/slices/containers/types";
import { toDateInputValue } from "@/lib/utils/date";

export const STATUS_LABELS: Record<ShipmentStatus, string> = {
  "IN TRANSIT": "In Transit",
  "CHECKED IN": "Checked In",
};

export const STATUS_FILTER_OPTIONS = [
  { value: "All", label: "All Statuses" },
  ...SHIPMENT_STATUS.map((s) => ({ value: s, label: STATUS_LABELS[s] })),
];

export const MANIFEST_ALLOWED_EXTENSIONS = ".xlsx,.xls,.csv,.pdf";
export const MANIFEST_ACCEPT_HINT = "XLSX, XLS, CSV, PDF";
export const MANIFEST_SIZE_HINT = "max 100MB";

const MANIFEST_MAX_BYTES = 100 * 1024 * 1024;
const MANIFEST_EXTENSIONS = [".xlsx", ".xls", ".csv", ".pdf"];

const manifestFileMetadataSchema = z
  .object({ name: z.string(), size: z.number() })
  .refine(
    (d) => MANIFEST_EXTENSIONS.includes("." + (d.name.split(".").pop()?.toLowerCase() ?? "")),
    { message: `Invalid file type. Allowed: ${MANIFEST_ACCEPT_HINT}` }
  )
  .refine((d) => d.size <= MANIFEST_MAX_BYTES, {
    message: "File size exceeds 100MB limit",
  });

export function isManifestFileValid(file: File): { valid: boolean; error?: string } {
  const result = manifestFileMetadataSchema.safeParse({ name: file.name, size: file.size });
  if (result.success) return { valid: true };
  const msg = result.error.issues[0]?.message;
  return { valid: false, error: msg ?? "Invalid file" };
}

const manifestFileFieldSchema = z
  .union([z.instanceof(File), z.null()])
  .optional()
  .refine(
    (val) => val === undefined || val === null || isManifestFileValid(val as File).valid,
    { message: `Invalid file. Allowed: ${MANIFEST_ACCEPT_HINT}. ${MANIFEST_SIZE_HINT}.` }
  );

export const ContainerFormSchema = z.object({
  supplierInformationId: z.number().min(1, "Supplier is required"),
  supplierName: z.string().min(1, "Supplier name is required"),
  intermediaryInformationId: z.number().optional(),
  intermediaryName: z.string().optional(),
  sellerInformationId: z.number().min(1, "Seller location is required"),
  sellerLocationName: z.string().min(1, "Seller location name is required"),
  shipmentDate: z.string().min(1, "Shipment date is required"),
  trackingInformation: z.string(),
  commitmentId: z.number().nullable().optional(),
  manifestFile: manifestFileFieldSchema,
});

export type ContainerForm = z.infer<typeof ContainerFormSchema>;

export const containerFormDefaults: ContainerForm = {
  supplierInformationId: 0,
  supplierName: "",
  intermediaryInformationId: 0,
  intermediaryName: "",
  sellerInformationId: 0,
  sellerLocationName: "",
  shipmentDate: "",
  trackingInformation: "",
  commitmentId: null,
  manifestFile: null,
};

export function containerEditDefaults(data: ContainerList): ContainerForm {
  const shipmentDateParsed = toDateInputValue(data.shipmentDate);

  return {
    supplierInformationId: data.supplierInformationId ?? 0,
    supplierName: data.supplierName ?? "",
    intermediaryInformationId: data.intermediaryInformationId ?? 0,
    intermediaryName: data.intermediaryName ?? "",
    sellerInformationId: data.sellerInformationId ?? 0,
    sellerLocationName: data.sellerLocation ?? "",
    shipmentDate: shipmentDateParsed,
    trackingInformation: data.trackingInformation ?? "",
    commitmentId: data.commitmentId ?? null,
    manifestFile: null,
  };
}

export function toContainerCreateRequest(data: ContainerForm): ContainerCreateRequest {
  return {
    supplierInformationId: data.supplierInformationId,
    sellerInformationId: data.sellerInformationId,
    shipmentDate: data.shipmentDate,
    trackingInformation: data.trackingInformation || undefined,
    commitmentId: data.commitmentId ?? undefined,
  };
}

export function toContainerUpdateRequest(
  id: number,
  data: ContainerForm
): ContainerUpdateRequest {
  return {
    id,
    sellerInformationId: data.sellerInformationId,
    shipmentDate: data.shipmentDate,
    trackingInformation: data.trackingInformation || undefined,
  };
}
