import { z } from "zod";
import type {
  CommitmentCreateRequest,
  CommitmentDetail,
  CommitmentUpdateRequest,
} from "@/store/slices/commitments/types";
import type { SellerList } from "@/store/slices/seller-locations/types";
import type { SupplierList } from "@/store/slices/suppliers/types";
import { formatSellerLocation } from "@/lib/utils/format";
import { toDateInputValue } from "@/lib/utils/date";

export const CommitmentFormSchema = z.object({
  supplierInformationId: z.number().min(1, "Supplier is required"),
  supplierName: z.string().min(1, "Supplier name is required"),
  intermediaryInformationId: z.number().optional(),
  intermediaryName: z.string().optional(),
  sellerInformationId: z.number().min(1, "Seller location is required"),
  sellerLocationName: z.string().min(1, "Seller location name is required"),
  noOfContainers: z.number().min(1, "At least 1 container is required"),
  startDate: z.string().min(1, "Start date is required"),
  notes: z.string().optional(),
});

export type CommitmentForm = z.infer<typeof CommitmentFormSchema>;

export const commitmentFormDefaults: CommitmentForm = {
  supplierInformationId: 0,
  supplierName: "",
  intermediaryInformationId: 0,
  intermediaryName: "",
  sellerInformationId: 0,
  sellerLocationName: "",
  noOfContainers: 1,
  startDate: "",
  notes: "",
};

export function commitmentEditDefaults(
  data: CommitmentDetail,
  _suppliers: SupplierList[],
  sellerLocations: SellerList[]
): CommitmentForm {
  const sellerLocation = sellerLocations.find(
    (loc) => formatSellerLocation(loc.name, loc.city, loc.state) === data.sellerLocation
  );

  const startDateParsed = toDateInputValue(data.startDate);

  return {
    supplierInformationId: data.supplierInformationId ?? 0,
    supplierName: data.supplierName ?? "",
    intermediaryInformationId: data.intermediaryInformationId ?? 0,
    intermediaryName: data.intermediaryName ?? "",
    sellerInformationId: sellerLocation?.id ?? 0,
    sellerLocationName: data.sellerLocation ?? "",
    noOfContainers: data.noOfContainers ?? 1,
    startDate: startDateParsed,
    notes: data.notes ?? "",
  };
}

export function toCommitmentCreateRequest(data: CommitmentForm): CommitmentCreateRequest {
  return {
    supplierInformationId: data.supplierInformationId,
    sellerInformationId: data.sellerInformationId,
    noOfContainers: data.noOfContainers,
    startDate: data.startDate,
    notes: data.notes || undefined,
  };
}

export function toCommitmentUpdateRequest(
  id: number,
  data: CommitmentForm
): CommitmentUpdateRequest {
  return {
    id,
    ...toCommitmentCreateRequest(data),
  };
}
