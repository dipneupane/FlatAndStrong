import { createApi } from "@reduxjs/toolkit/query/react";
import type {
  IntermediaryList,
  IntermediaryDetail,
  IntermediaryLocation,
  IntermediaryCreateRequest,
  IntermediaryUpdateRequest,
} from "./types";
import type { ApiResponse } from "@/types";
import { baseQuery } from "@/store/baseQuery";

export const intermediariesApi = createApi({
  reducerPath: "intermediariesApi",
  baseQuery,
  tagTypes: ["Intermediary", "IntermediaryList"],
  endpoints: (builder) => ({
    getIntermediaries: builder.query<IntermediaryList[], void>({
      query: () => "/Intermediary/GetList",
      transformResponse: (response: ApiResponse<IntermediaryList[]>) =>
        response.data,
      providesTags: ["IntermediaryList"],
    }),
    getIntermediaryById: builder.query<IntermediaryDetail, number>({
      query: (id) => `/Intermediary/GetById?id=${id}`,
      transformResponse: (response: ApiResponse<IntermediaryDetail>) =>
        response.data,
      providesTags: (result, error, id) => [{ type: "Intermediary", id }],
    }),
    getLocationsByIntermediaryId: builder.query<IntermediaryLocation[], number>({
      query: (intermediaryId) =>
        `/Intermediary/GetLocationsByIntermediaryId?intermediaryId=${intermediaryId}`,
      transformResponse: (response: ApiResponse<IntermediaryLocation[]>) =>
        response.data ?? [],
      providesTags: (result, error, id) => [{ type: "Intermediary", id }],
    }),
    createIntermediary: builder.mutation<string, IntermediaryCreateRequest>({
      query: (body) => ({
        url: "/Intermediary/Create",
        method: "POST",
        body,
      }),
      transformResponse: (response: ApiResponse<string>) => response.data,
      invalidatesTags: ["IntermediaryList"],
    }),
    updateIntermediary: builder.mutation<string, IntermediaryUpdateRequest>({
      query: (body) => ({
        url: "/Intermediary/Update",
        method: "POST",
        body,
      }),
      transformResponse: (response: ApiResponse<string>) => response.data,
      invalidatesTags: (result, error, arg) => [
        { type: "Intermediary", id: arg.id },
        "IntermediaryList",
      ],
    }),
  }),
});

export const {
  useGetIntermediariesQuery,
  useGetIntermediaryByIdQuery,
  useGetLocationsByIntermediaryIdQuery,
  useCreateIntermediaryMutation,
  useUpdateIntermediaryMutation,
} = intermediariesApi;
