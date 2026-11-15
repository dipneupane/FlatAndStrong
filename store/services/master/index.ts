import { baseQuery } from "@/store/baseQuery";
import type { ApiResponse } from "@/types";
import { createApi } from "@reduxjs/toolkit/query/react";
import type { IdNameDescriptionDto, IdNameDto } from "./types";

export const masterApi = createApi({
  reducerPath: "masterApi",
  baseQuery,
  tagTypes: ["Container", "ContainerList"],
  endpoints: (builder) => ({
    getImpactLevel: builder.query<IdNameDto[], void>({
      query: () => "/Master/getImpactLevel",
      transformResponse: (response: ApiResponse<IdNameDto[]>) => response.data,
      providesTags: [],
    }),
    getEnergySystem: builder.query<IdNameDto[], void>({
      query: () => "/Master/getEnergySystem",
      transformResponse: (response: ApiResponse<IdNameDto[]>) => response.data,
      providesTags: [],
    }),
    getGender: builder.query<IdNameDto[], void>({
      query: () => "/Master/GetGender",
      transformResponse: (response: ApiResponse<IdNameDto[]>) => response.data,
      providesTags: [],
    }),
    getExercise: builder.query<IdNameDto[], void>({
      query: () => "/Master/GetExercise",
      transformResponse: (response: ApiResponse<IdNameDto[]>) => response.data,
      providesTags: [],
    }),
    getBodyPosition: builder.query<IdNameDto[], void>({
      query: () => "/Master/GetBodyPosition",
      transformResponse: (response: ApiResponse<IdNameDto[]>) => response.data,
      providesTags: [],
    }),
    getDifficultyLevel: builder.query<IdNameDto[], void>({
      query: () => "/Master/getDifficultyLevel",
      transformResponse: (response: ApiResponse<IdNameDto[]>) => response.data,
      providesTags: [],
    }),
    getEquipment: builder.query<IdNameDto[], void>({
      query: () => "/Master/getEquipment",
      transformResponse: (response: ApiResponse<IdNameDto[]>) => response.data,
      providesTags: [],
    }),
    getExerciseType: builder.query<IdNameDto[], void>({
      query: () => "/Master/getExerciseType",
      transformResponse: (response: ApiResponse<IdNameDto[]>) => response.data,
      providesTags: [],
    }),
    getFitnessGoal: builder.query<IdNameDescriptionDto[], void>({
      query: () => "/Master/getFitnessGoal",
      transformResponse: (response: ApiResponse<IdNameDescriptionDto[]>) => response.data,
      providesTags: [],
    }),
    getFitnessLevel: builder.query<IdNameDescriptionDto[], void>({
      query: () => "/Master/getFitnessLevel",
      transformResponse: (response: ApiResponse<IdNameDescriptionDto[]>) => response.data,
      providesTags: [],
    }),
    getTrainingStyle: builder.query<IdNameDescriptionDto[], void>({
      query: () => "/Master/GetTrainingStyle",
      transformResponse: (response: ApiResponse<IdNameDescriptionDto[]>) => response.data,
      providesTags: [],
    }),
    getTrainingExperience: builder.query<IdNameDescriptionDto[], void>({
      query: () => "/Master/GetTrainingExperience",
      transformResponse: (response: ApiResponse<IdNameDescriptionDto[]>) => response.data,
      providesTags: [],
    }),
    getInjury: builder.query<IdNameDto[], void>({
      query: () => "/Master/getInjury",
      transformResponse: (response: ApiResponse<IdNameDto[]>) => response.data,
      providesTags: [],
    }),
    getLanguage: builder.query<IdNameDto[], void>({
      query: () => "/Master/getLanguage",
      transformResponse: (response: ApiResponse<IdNameDto[]>) => response.data,
      providesTags: [],
    }),
    getLaterality: builder.query<IdNameDto[], void>({
      query: () => "/Master/getLaterality",
      transformResponse: (response: ApiResponse<IdNameDto[]>) => response.data,
      providesTags: [],
    }),
    getMeasurementUnit: builder.query<IdNameDto[], void>({
      query: () => "/Master/getMeasurementUnit",
      transformResponse: (response: ApiResponse<IdNameDto[]>) => response.data,
      providesTags: [],
    }),
    getMediaType: builder.query<IdNameDto[], void>({
      query: () => "/Master/getMediaType",
      transformResponse: (response: ApiResponse<IdNameDto[]>) => response.data,
      providesTags: [],
    }),
    getMovementPattern: builder.query<IdNameDto[], void>({
      query: () => "/Master/getMovementPattern",
      transformResponse: (response: ApiResponse<IdNameDto[]>) => response.data,
      providesTags: [],
    }),
    getMuscle: builder.query<IdNameDto[], void>({
      query: () => "/Master/getMuscle",
      transformResponse: (response: ApiResponse<IdNameDto[]>) => response.data,
      providesTags: [],
    }),
    getMusclePair: builder.query<IdNameDto[], void>({
      query: () => "/Master/getMusclePair",
      transformResponse: (response: ApiResponse<IdNameDto[]>) => response.data,
      providesTags: [],
    }),
    getPlaneOfMotion: builder.query<IdNameDto[], void>({
      query: () => "/Master/getPlaneOfMotion",
      transformResponse: (response: ApiResponse<IdNameDto[]>) => response.data,
      providesTags: [],
    }),
    getAgeRange: builder.query<IdNameDto[], void>({
      query: () => "/Master/GetAgeRange",
      transformResponse: (response: ApiResponse<IdNameDto[]>) => response.data,
      providesTags: [],
    }),
    getWorkOutDay: builder.query<IdNameDto[], void>({
      query: () => "/Master/getday",
      transformResponse: (response: ApiResponse<IdNameDto[]>) => response.data,
      providesTags: [],
    }),
    getWorkOutDuration: builder.query<IdNameDto[], void>({
      query: () => "/Master/getWorkOutDuration",
      transformResponse: (response: ApiResponse<IdNameDto[]>) => response.data,
      providesTags: [],
    }),
    getWorkoutType: builder.query<IdNameDto[], void>({
      query: () => "/Master/getWorkoutType",
      transformResponse: (response: ApiResponse<IdNameDto[]>) => response.data,
      providesTags: [],
    }),
  }),
});

export const {
  useGetAgeRangeQuery,
  useGetImpactLevelQuery,
  useGetEnergySystemQuery,
  useGetGenderQuery,
  useGetExerciseQuery,
  useGetBodyPositionQuery,
  useGetDifficultyLevelQuery,
  useGetEquipmentQuery,
  useGetExerciseTypeQuery,
  useGetFitnessGoalQuery,
  useGetFitnessLevelQuery,
  useGetTrainingStyleQuery,
  useGetTrainingExperienceQuery,
  useGetInjuryQuery,
  useGetLanguageQuery,
  useGetLateralityQuery,
  useGetMeasurementUnitQuery,
  useGetMediaTypeQuery,
  useGetMovementPatternQuery,
  useGetMuscleQuery,
  useGetMusclePairQuery,
  useGetPlaneOfMotionQuery,
  useGetWorkOutDayQuery,
  useGetWorkOutDurationQuery,
  useGetWorkoutTypeQuery,
} = masterApi;
