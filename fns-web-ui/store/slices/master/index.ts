import { createApi } from "@reduxjs/toolkit/query/react";
import type { ApiResponse } from "@/types";
import { baseQuery } from "@/store/baseQuery";
import type { Country } from "./types";

export const masterApi = createApi({
  reducerPath: "masterApi",
  baseQuery,
  tagTypes: ["Country"],
  endpoints: (builder) => ({
    getCountries: builder.query<Country[], void>({
      query: () => "/Master/GetCountries",
      transformResponse: (response: ApiResponse<Country[]>) => response.data,
      providesTags: ["Country"],
    }),
  }),
});

export const { useGetCountriesQuery } = masterApi;
