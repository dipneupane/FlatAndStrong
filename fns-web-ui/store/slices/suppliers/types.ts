export type SupplierList = {
  id: number;
  name: string;
  emailAddress: string;
  intermediaryId: number;
  scRate: number;
  icRate: number;
  snRate: number;
  depositsEnabled: boolean;
};

export type CreateSupplierRequest = {
  email: string;
  name: string;
  scRate: number;
  icRate: number;
  snRate: number;
};

export type UpdateSupplierRequest = {
  id: number;
  name: string;
  scRate: number;
  icRate: number;
  snRate: number;
};
