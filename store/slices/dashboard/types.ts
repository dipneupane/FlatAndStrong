export type GetDashboardResponse = {
  role: string;
  admin?: AdminDashboardPayload;
  intermediary?: IntermediaryDashboardPayload;
  supplier?: SupplierDashboardPayload;
  seller?: SellerDashboardPayload;
};

export type AdminDashboardPayload = {
  stats: AdminDashboardStatsPayload;
};

export type AdminDashboardStatsPayload = {
  activeSuppliers: number;
  activeIntermediaries: number;
  activeContainers: number;
  inTransit: number;
  pendingApprovals: number;
};

export type IntermediaryDashboardPayload = {
  intermediaryId: number;
  stats: IntermediaryDashboardStatsPayload;
  suppliers: IntermediarySupplierSummaryPayload[];
  recentActivity: IntermediaryActivityPayload[];
};

export type IntermediaryDashboardStatsPayload = {
  activeSuppliers: number;
  activeLocations: number;
  totalContainers: number;
  pendingCommitments: number;
};

export type IntermediarySupplierSummaryPayload = {
  id: number;
  name: string;
  initials: string;
  containers: number;
  status: string;
};

export type IntermediaryActivityPayload = {
  id: string;
  type: string;
  occurredAt: string;
  containerId: number;
  shipmentStatus: string;
  supplierName: string;
};

export type SellerDashboardPayload = {
  capacity?: SellerCapacityPayload | null;
  priorities: SellerPrioritiesPayload;
  stats: SellerStatsPayload;
  activeSuppliers: SellerActiveSupplierPayload[];
  recentActivity: SellerRecentActivityPayload[];
};

export type SellerCapacityPayload = {
  used: number;
  limit: number;
  available: number;
  resetsOn: string;
};

export type SellerPrioritiesPayload = {
  containersArrivingToday: number;
  arrivingContainerNumber: string;
  arrivingSupplier: string;
};

export type SellerStatsPayload = {
  incomingContainers: number;
  onsiteContainers: number;
};

export type SellerActiveSupplierPayload = {
  id: string;
  name: string;
  initials: string;
  containers: number;
};

export type SellerRecentActivityPayload = {
  id: string;
  type: string;
  occurredAt: string;
  containerId: number;
  shipmentStatus: string;
  supplierName: string;
};

export type SupplierDashboardPayload = {
  intermediaryId?: number | null;
  intermediaryName?: string | null;
  stats: SupplierDashboardStatsPayload;
  recentContainers: SupplierContainerRowPayload[];
  recentCommitments: SupplierCommitmentRowPayload[];
};

export type SupplierDashboardStatsPayload = {
  totalContainers: number;
  inTransit: number;
  checkedIn: number;
  suppliers: number;
  openCommitments: number;
  partialCommitments: number;
  fulfilledCommitments: number;
};

export type SupplierContainerRowPayload = {
  id: number;
  shipmentStatus: string;
  shipmentDate: string;
};

export type SupplierCommitmentRowPayload = {
  id: number;
  intermediaryName: string;
  noOfContainers: number;
  fulfilledCount: number;
  startDate: string;
};

export interface ContainerItem {
  id: string;
  containerNumber: string;
  containerId: number;
  supplierName: string;
  title: string;
  description?: string;
  quantity: number;
  matchStatus: "PENDING" | "AUTO_MATCHED" | "MANUAL_MATCHED" | "NEW_ITEM" | "SKIPPED";
  condition: string;
}
