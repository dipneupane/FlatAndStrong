import { createApi } from "@reduxjs/toolkit/query/react";
import type {
  SupplierList,
  CreateSupplierRequest,
  UpdateSupplierRequest,
} from "./types";
import type { ApiResponse } from "@/types";
import { baseQuery } from "@/store/baseQuery";

export const suppliersApi = createApi({
  reducerPath: "suppliersApi",
  baseQuery,
  tagTypes: ["SupplierList", "Intermediary"],
  endpoints: (builder) => ({
    getSuppliers: builder.query<SupplierList[], void>({
      query: () => "/Supplier/GetList",
      transformResponse: (response: ApiResponse<SupplierList[]>) =>
        response?.data ?? [],
      providesTags: ["SupplierList"],
    }),
    getSuppliersByIntermediaryId: builder.query<SupplierList[], number>({
      query: (intermediaryId) =>
        `/Supplier/GetListByIntermediaryId?intermediaryId=${intermediaryId}`,
      transformResponse: (response: ApiResponse<SupplierList[]>) =>
        response?.data ?? [],
      providesTags: (result, error, id) => [{ type: "Intermediary", id }],
    }),
    createSupplier: builder.mutation<string, CreateSupplierRequest>({
      query: (body) => ({
        url: "/Supplier/Create",
        method: "POST",
        body,
      }),
      transformResponse: (response: ApiResponse<string>) => response?.data ?? "",
      invalidatesTags: ["SupplierList"],
    }),
    updateSupplier: builder.mutation<string, UpdateSupplierRequest>({
      query: (body) => ({
        url: "/Supplier/Update",
        method: "POST",
        body,
      }),
      transformResponse: (response: ApiResponse<string>) => response?.data ?? "",
      invalidatesTags: ["SupplierList"],
    }),
  }),
});

export const {
  useGetSuppliersQuery,
  useLazyGetSuppliersQuery,
  useGetSuppliersByIntermediaryIdQuery,
  useCreateSupplierMutation,
  useUpdateSupplierMutation,
} = suppliersApi;
