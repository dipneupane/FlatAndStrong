import { useCallback } from "react";
import { useGetSuppliersQuery } from "@/store/slices/suppliers";
import { useGetSellerLocationsQuery } from "@/store/slices/seller-locations";
import { useLazyGetCommitmentsQuery } from "@/store/slices/commitments";
import type { AsyncItems } from "@/types/async-data";
import type { SupplierList } from "@/store/slices/suppliers/types";
import type { SellerList } from "@/store/slices/seller-locations/types";
import type { CommitmentList } from "@/store/slices/commitments/types";

interface ContainerFormData {
  suppliers: AsyncItems<SupplierList>;
  sellerLocations: AsyncItems<SellerList>;
  commitments: AsyncItems<CommitmentList>;
}

export function useContainerFormData(options?: {
  skipCommitments?: boolean;
}): ContainerFormData {
  const suppliersQuery = useGetSuppliersQuery();
  const locationsQuery = useGetSellerLocationsQuery();
  const [triggerCommitments, commitmentsResult] = useLazyGetCommitmentsQuery();

  const fetchCommitments = useCallback(() => {
    if (!options?.skipCommitments && !commitmentsResult.data) {
      triggerCommitments();
    }
  }, [options?.skipCommitments, commitmentsResult.data, triggerCommitments]);

  const commitmentsStatus = commitmentsResult.isUninitialized
    ? "idle"
    : commitmentsResult.isLoading || commitmentsResult.isFetching
      ? "loading"
      : "ready";

  return {
    suppliers: {
      items: suppliersQuery.data ?? [],
      status: suppliersQuery.isLoading ? "loading" : "ready",
    },
    sellerLocations: {
      items: locationsQuery.data ?? [],
      status: locationsQuery.isLoading ? "loading" : "ready",
    },
    commitments: {
      items: commitmentsResult.data ?? [],
      status: options?.skipCommitments ? "ready" : commitmentsStatus,
      onOpen: options?.skipCommitments ? undefined : fetchCommitments,
    },
  };
}
