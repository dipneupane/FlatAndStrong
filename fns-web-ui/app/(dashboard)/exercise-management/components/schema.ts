import { toDateInputValue } from "@/lib/utils/date";
import type {
  ContainerCreateRequest,
  ContainerList,
  ContainerUpdateRequest,
} from "@/store/slices/containers/types";
import {
  type ShipmentStatus
} from "@/store/slices/containers/types";
import { z } from "zod";

export const STATUS_LABELS: Record<ShipmentStatus, string> = {
  "IN TRANSIT": "In Transit",
  "CHECKED IN": "Checked In",
};

export const STATUS_FILTER_OPTIONS = [
  { value: "Exercise", label: "Exercise" },
  { value: "Difficulty", label: "Difficulty" },
  { value: "Type", label: "Type" },
  { value: "Movement", label: "Movement" },
  { value: "BodyPosition", label: "BodyPosition" },
  { value: "Laterility", label: "Laterility" },
  { value: "PlaneOfMotion", label: "PlaneOfMotion" },
  { value: "Variation", label: "Variation" }
];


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
