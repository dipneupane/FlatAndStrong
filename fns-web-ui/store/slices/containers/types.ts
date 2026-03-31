export const SHIPMENT_STATUS = ["IN TRANSIT", "CHECKED IN"] as const;

export type ShipmentStatus = (typeof SHIPMENT_STATUS)[number];

/** Matches API `GetContainerListDto`. */
export type ContainerList = {
  id: number;
  supplierInformationId: number;
  supplierName: string;
  intermediaryInformationId: number;
  intermediaryName: string;
  sellerInformationId: number;
  sellerLocation: string;
  shipmentDate: string;
  shipmentStatus: string;
  trackingInformation: string | null;
  commitmentId: number | null;
  manifestFileName: string | null;
};

/** Matches API `GetContainerByIdDto`. */
export type ContainerDetail = ContainerList & {
  supplierEmail: string;
};

export type ContainerCreateRequest = {
  supplierInformationId: number;
  sellerInformationId: number;
  shipmentDate: string;
  trackingInformation?: string;
  commitmentId?: number | null;
};

export type ContainerUpdateRequest = {
  id: number;
  sellerInformationId: number;
  shipmentDate: string;
  trackingInformation?: string;
};
