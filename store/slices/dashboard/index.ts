import { createApi } from "@reduxjs/toolkit/query/react";
import type { ApiResponse } from "@/types";
import { baseQuery } from "@/store/baseQuery";
import type {
  AdminDashboardPayload,
  ContainerItem,
  GetDashboardResponse,
  IntermediaryDashboardPayload,
  SellerDashboardPayload,
  SupplierDashboardPayload,
} from "./types";

export const dashboardApi = createApi({
  reducerPath: "dashboardApi",
  baseQuery,
  tagTypes: [
    "AdminDashboard",
    "IntermediaryDashboard",
    "SellerDashboard",
    "SupplierDashboard",
    "SellerItems",
  ],
  endpoints: (builder) => ({
    getAdminDashboard: builder.query<AdminDashboardPayload | null, void>({
      query: () => "/Dashboard/Get",
      transformResponse: (response: ApiResponse<GetDashboardResponse>) =>
        response.data?.admin ?? null,
      providesTags: ["AdminDashboard"],
    }),
    getIntermediaryDashboard: builder.query<IntermediaryDashboardPayload | null, void>({
      query: () => "/Dashboard/Get",
      transformResponse: (response: ApiResponse<GetDashboardResponse>) =>
        response.data?.intermediary ?? null,
      providesTags: ["IntermediaryDashboard"],
    }),
    getSellerDashboard: builder.query<SellerDashboardPayload | null, void>({
      query: () => "/Dashboard/Get",
      transformResponse: (response: ApiResponse<GetDashboardResponse>) =>
        response.data?.seller ?? null,
      providesTags: ["SellerDashboard"],
    }),
    getSupplierDashboard: builder.query<SupplierDashboardPayload | null, void>({
      query: () => "/Dashboard/Get",
      transformResponse: (response: ApiResponse<GetDashboardResponse>) =>
        response.data?.supplier ?? null,
      providesTags: ["SupplierDashboard"],
    }),
    getSellerItems: builder.query<ContainerItem[], void>({
      query: () => "/SellerDashboard/GetItems",
      transformResponse: (response: ApiResponse<ContainerItem[]>) =>
        response.data ?? [],
      providesTags: ["SellerItems"],
    }),
  }),
});

export const {
  useGetAdminDashboardQuery,
  useGetIntermediaryDashboardQuery,
  useGetSellerDashboardQuery,
  useGetSupplierDashboardQuery,
  useGetSellerItemsQuery,
} = dashboardApi;
