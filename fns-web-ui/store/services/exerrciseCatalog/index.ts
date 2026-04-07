import { baseQuery } from "@/store/baseQuery";
import type { ApiResponse } from "@/types";
import { createApi } from "@reduxjs/toolkit/query/react";
import { addExerciseReqDto, exercisesListDto } from "./types";

export const exerciseCatalogApi = createApi({
  reducerPath: "exerciseCatalogApi",
  baseQuery,
  tagTypes: [],
  endpoints: (builder) => ({
    addExercise: builder.mutation<string, addExerciseReqDto>({
      query: (body) => ({
        url: "/ExerciseCatalog/AddExercise",
        method: "POST",
        body,
      }),
      transformResponse: (response: ApiResponse<string>) => response.data,
      invalidatesTags: [],
    }),
    getExercises: builder.query<exercisesListDto[], number>({
      query: (groupBy) => `/ExerciseCatalog/GetExercise?groupBy=${groupBy}`,
      transformResponse: (response: ApiResponse<exercisesListDto[]>) =>
        response.data,
      providesTags: [],
    }),
  }),
});

export const { useAddExerciseMutation ,useGetExercisesQuery} = exerciseCatalogApi;
