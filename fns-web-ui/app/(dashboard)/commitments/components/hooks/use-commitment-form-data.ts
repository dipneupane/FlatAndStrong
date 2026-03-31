import { useGetSuppliersQuery } from "@/store/slices/suppliers";
import { useGetSellerLocationsQuery } from "@/store/slices/seller-locations";
import type { AsyncItems } from "@/types/async-data";
import type { SupplierList } from "@/store/slices/suppliers/types";
import type { SellerList } from "@/store/slices/seller-locations/types";

interface CommitmentFormData {
  suppliers: AsyncItems<SupplierList>;
  sellerLocations: AsyncItems<SellerList>;
}

export function useCommitmentFormData(): CommitmentFormData {
  const suppliersQuery = useGetSuppliersQuery();
  const locationsQuery = useGetSellerLocationsQuery();

  return {
    suppliers: {
      items: suppliersQuery.data ?? [],
      status: suppliersQuery.isLoading ? "loading" : "ready",
    },
    sellerLocations: {
      items: locationsQuery.data ?? [],
      status: locationsQuery.isLoading ? "loading" : "ready",
    },
  };
}
