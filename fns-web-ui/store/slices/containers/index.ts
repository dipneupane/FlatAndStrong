     import { createApi } from "@reduxjs/toolkit/query/react";
import type {
  ContainerList,
  ContainerDetail,
  ContainerCreateRequest,
  ContainerUpdateRequest,
} from "./types";
import type { ApiResponse } from "@/types";
import { baseQuery } from "@/store/baseQuery";

export const containersApi = createApi({
  reducerPath: "containersApi",
  baseQuery,
  tagTypes: ["Container", "ContainerList"],
  endpoints: (builder) => ({
    getContainers: builder.query<ContainerList[], void>({
      query: () => "/Container/GetList",
      transformResponse: (response: ApiResponse<ContainerList[]>) =>
        response.data,
      providesTags: ["ContainerList"],
    }),
    getContainerById: builder.query<ContainerDetail, number>({
      query: (id) => `/Container/GetById?id=${id}`,
      transformResponse: (response: ApiResponse<ContainerDetail>) =>
        response.data,
      providesTags: (result, error, id) => [{ type: "Container", id }],
    }),
    createContainer: builder.mutation<
      ApiResponse<number>,
      { request: ContainerCreateRequest; manifestFile?: File }
    >({
      query: ({ request, manifestFile }) => {
        const form = new FormData();
        form.append("requestJson", JSON.stringify(request));
        if (manifestFile) form.append("ManifestFile", manifestFile);
        return {
          url: "/Container/Create",
          method: "POST",
          body: form,
        };
      },
      transformResponse: (response: ApiResponse<number>) => response,
      invalidatesTags: ["ContainerList"],
    }),
    updateContainer: builder.mutation<
      ApiResponse<string>,
      { request: ContainerUpdateRequest; manifestFile?: File }
    >({
      query: ({ request, manifestFile }) => {
        const form = new FormData();
        form.append("requestJson", JSON.stringify(request));
        if (manifestFile) form.append("ManifestFile", manifestFile);
        return {
          url: "/Container/Update",
          method: "POST",
          body: form,
        };
      },
      transformResponse: (response: ApiResponse<string>) => response,
      invalidatesTags: (_result, _error, { request }) => [
        "ContainerList",
        { type: "Container", id: request.id },
      ],
    }),
    deleteContainer: builder.mutation<string, number>({
      query: (id) => ({
        url: `/Container/Delete?id=${id}`,
        method: "DELETE",
      }),
      transformResponse: (response: ApiResponse<string>) => response.data,
      invalidatesTags: ["ContainerList", "Container"],
    }),
    checkInContainer: builder.mutation<string, number>({
      query: (id) => ({
        url: `/Container/CheckIn?id=${id}`,
        method: "POST",
      }),
      transformResponse: (response: ApiResponse<string>) => response.data,
      invalidatesTags: ["ContainerList", "Container"],
    }),
  }),
});

export const {
  useGetContainersQuery,
  useGetContainerByIdQuery,
  useCreateContainerMutation,
  useUpdateContainerMutation,
  useDeleteContainerMutation,
  useCheckInContainerMutation,
} = containersApi;
