import { createApi } from "@reduxjs/toolkit/query/react";
import type {
  CommitmentList,
  CommitmentCreateRequest,
  CommitmentDetail,
  CommitmentUpdateRequest,
} from "./types";
import type { ApiResponse } from "@/types";
import { baseQuery } from "@/store/baseQuery";

export const commitmentsApi = createApi({
  reducerPath: "commitmentsApi",
  baseQuery,
  tagTypes: ["Commitment", "CommitmentList"],
  endpoints: (builder) => ({
    getCommitments: builder.query<CommitmentList[], void>({
      query: () => "/Commitment/GetList",
      transformResponse: (response: ApiResponse<CommitmentList[]>) =>
        response.data,
      providesTags: ["CommitmentList"],
    }),
    getCommitmentById: builder.query<CommitmentDetail, number>({
      query: (id) => `/Commitment/GetById?id=${id}`,
      transformResponse: (response: ApiResponse<CommitmentDetail>) =>
        response.data,
      providesTags: (result, error, id) => [{ type: "Commitment", id }],
    }),
    createCommitment: builder.mutation<ApiResponse<unknown>, CommitmentCreateRequest>({
      query: (body) => ({
        url: "/Commitment/Create",
        method: "POST",
        body,
      }),
      transformResponse: (response: ApiResponse<unknown>) => response,
      invalidatesTags: ["CommitmentList"],
    }),
    updateCommitment: builder.mutation<string, CommitmentUpdateRequest>({
      query: (body) => ({
        url: "/Commitment/Update",
        method: "POST",
        body,
      }),
      transformResponse: (response: ApiResponse<string>) => response.data,
      invalidatesTags: ["CommitmentList", "Commitment"],
    }),
    deleteCommitment: builder.mutation<ApiResponse<string>, number>({
      query: (id) => ({
        url: `/Commitment/Delete?id=${id}`,
        method: "DELETE",
      }),
      transformResponse: (response: ApiResponse<string>) => response,
      invalidatesTags: ["CommitmentList", "Commitment"],
    }),
  }),
});

export const {
  useGetCommitmentsQuery,
  useLazyGetCommitmentsQuery,
  useGetCommitmentByIdQuery,
  useCreateCommitmentMutation,
  useUpdateCommitmentMutation,
  useDeleteCommitmentMutation,
} = commitmentsApi;
