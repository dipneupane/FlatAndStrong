/** Matches API `GetSellersResponseDto`. */
export type SellerList = {
  id: number;
  userId: number;
  name: string;
  address1: string;
  address2: string;
  city: string;
  state: string;
  zip: string;
  capacityLimit: number;
  remainingCapacity: number;
  note: string | null;
};

export type SellerLocationCreateRequest = {
  name: string;
  address1?: string;
  city: string;
  state: string;
  zip?: string;
  capacityLimit: number;
  note?: string;
};

/** Matches API `GetSellerByIdResponseDto`. */
export type SellerLocationDetail = {
  id: number;
  userId: number;
  name: string;
  address1: string;
  address2: string;
  city: string;
  state: string;
  zip: string;
  capacityLimit: number;
  note: string | null;
};

/** Matches API `UpdateSellerCommand` body. */
export type SellerLocationUpdateRequest = {
  userId: number;
  capacityLimit: number;
  note?: string;
};
