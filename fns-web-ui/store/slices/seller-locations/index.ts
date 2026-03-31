import { createApi } from "@reduxjs/toolkit/query/react";
import type {
  SellerList,
  SellerLocationDetail,
  SellerLocationCreateRequest,
  SellerLocationUpdateRequest,
} from "./types";
import type { ApiResponse } from "@/types";
import { baseQuery } from "@/store/baseQuery";

export const sellerLocationsApi = createApi({
  reducerPath: "sellerLocationsApi",
  baseQuery,
  tagTypes: ["SellerLocation", "SellerLocationList"],
  endpoints: (builder) => ({
    getSellerLocations: builder.query<SellerList[], void>({
      query: () => "/Seller/GetList",
      transformResponse: (response: ApiResponse<SellerList[]>) =>
        response.data,
      providesTags: ["SellerLocationList"],
    }),
    getSellerLocationByUserId: builder.query<SellerLocationDetail, number>({
      query: (userId) => `/Seller/GetByUserId?userId=${userId}`,
      transformResponse: (response: ApiResponse<SellerLocationDetail>) =>
        response.data,
      providesTags: (result, error, userId) => [{ type: "SellerLocation", userId: userId }],
    }),
    createSellerLocation: builder.mutation<string, SellerLocationCreateRequest>({
      query: (body) => ({
        url: "/SellerLocation/Create",
        method: "POST",
        body,
      }),
      transformResponse: (response: ApiResponse<string>) => response.data,
      invalidatesTags: ["SellerLocationList"],
    }),
    updateSellerLocation: builder.mutation<string, SellerLocationUpdateRequest>({
      query: (body) => ({
        url: "/Seller/Update",
        method: "POST",
        body,
      }),
      transformResponse: (response: ApiResponse<string>) => response.data,
      invalidatesTags: ["SellerLocationList", "SellerLocation"],
    }),
  }),
});

export const {
  useGetSellerLocationsQuery,
  useLazyGetSellerLocationsQuery,
  useGetSellerLocationByUserIdQuery,
  useCreateSellerLocationMutation,
  useUpdateSellerLocationMutation,
} = sellerLocationsApi;
