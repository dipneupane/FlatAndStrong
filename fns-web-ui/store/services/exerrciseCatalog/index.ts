import { baseQuery } from "@/store/baseQuery";
import type { ApiResponse } from "@/types";
import { createApi } from "@reduxjs/toolkit/query/react";
import { addExerciseReqDto } from "./types";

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

  }),
});

export const {
  useAddExerciseMutation
} = exerciseCatalogApi;
