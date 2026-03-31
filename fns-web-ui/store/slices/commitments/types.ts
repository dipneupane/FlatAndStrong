/** Matches API `GetCommitmentByIdDto` (camelCase JSON). */
export type CommitmentDetail = {
  id: number;
  supplierInformationId: number;
  supplierName: string;
  supplierEmail: string;
  intermediaryInformationId: number;
  intermediaryName: string;
  sellerInformationId: number;
  sellerLocation: string;
  noOfContainers: number;
  startDate: string;
  notes: string;
};

/** Matches API `GetCommitmentListDto`. */
export type CommitmentList = CommitmentDetail & {
  fulfilledCount: number;
};

export type CommitmentCreateRequest = {
  supplierInformationId: number;
  sellerInformationId: number;
  noOfContainers: number;
  startDate: string;
  notes?: string;
};

export type CommitmentUpdateRequest = CommitmentCreateRequest & {
  id: number;
};
