import { createApi } from "@reduxjs/toolkit/query/react";
import type { SellerCapacity } from "./types";
import type { ApiResponse } from "@/types";
import { baseQuery } from "@/store/baseQuery";
import { sellerLocationsApi } from "@/store/slices/seller-locations";

export const sellerSettingsApi = createApi({
  reducerPath: "sellerSettingsApi",
  baseQuery,
  tagTypes: ["SellerSettings"],
  endpoints: (builder) => ({
    getSellerCapacity: builder.query<SellerCapacity, void>({
      query: () => "/SellerSetting/Get",
      transformResponse: (response: ApiResponse<SellerCapacity>) =>
        response.data,
      providesTags: ["SellerSettings"],
    }),
    updateSellerCapacity: builder.mutation<SellerCapacity, { total: number }>({
      query: (body) => ({
        url: "/SellerSetting/Update",
        method: "POST",
        body,
      }),
      transformResponse: (response: ApiResponse<SellerCapacity>) =>
        response.data,
      invalidatesTags: ["SellerSettings"],
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;
          dispatch(
            sellerLocationsApi.util.invalidateTags(["SellerLocationList"])
          );
        } catch {
          /* Mutation failed; skip cache invalidation */
        }
      },
    }),
  }),
});

export const {
  useGetSellerCapacityQuery,
  useUpdateSellerCapacityMutation,
} = sellerSettingsApi;
