import { baseQuery } from "@/store/baseQuery";
import type { ApiResponse } from "@/types";
import { createApi } from "@reduxjs/toolkit/query/react";
import {
  addContraindicationReq,
  addEquipmentReq,
  addExerciseReqDto,
  addFitnessGoalsReq,
  addFitnessLevelReq,
  addMuscleReq,
  addWorkoutReq,
  basicInfromationDto,
  contraindication,
  equipmentDto,
  exerciseByIdDto,
  exercisesListDto,
  fitnessGoalDto,
  fitnessLevelDto,
  listMedia,
  muscleDto,
  updateExerciseReqDto,
  workoutType,
} from "./types";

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
    updateExercise: builder.mutation<string, updateExerciseReqDto>({
      query: (body) => ({
        url: "/ExerciseCatalog/updateExercise",
        method: "PUT",
        body,
      }),
      transformResponse: (response: ApiResponse<string>) => response.data,
      invalidatesTags: [],
    }),
    getBasicInformation: builder.query<basicInfromationDto, number>({
      query: (groupBy) => `/ExerciseCatalog/getBasicInformation?id=${groupBy}`,
      transformResponse: (response: ApiResponse<basicInfromationDto>) =>
        response.data,
      providesTags: [],
    }),
    getExercises: builder.query<exercisesListDto[], number>({
      query: (groupBy) => `/ExerciseCatalog/GetExercise?groupBy=${groupBy}`,
      transformResponse: (response: ApiResponse<exercisesListDto[]>) =>
        response.data,
      providesTags: [],
    }),
    getExerciseById: builder.query<exerciseByIdDto, number>({
      query: (id) => `/ExerciseCatalog/getExerciseById?id=${id}`,
      transformResponse: (response: ApiResponse<exerciseByIdDto>) =>
        response.data,
      providesTags: [],
    }),
    updateActiveStatus: builder.mutation<string, number>({
      query: (id) => ({
        url: `/ExerciseCatalog/updateActiveStatus?id=${id}`,
        method: "PUT",
        // body,
      }),
      transformResponse: (response: ApiResponse<string>) => response.data,
      invalidatesTags: [],
    }),
    getMuscleById: builder.query<muscleDto[], number>({
      query: (exerciseId) =>
        `/ExerciseCatalog/getMuscle?exerciseId=${exerciseId}`,
      transformResponse: (response: ApiResponse<muscleDto[]>) => response.data,
      providesTags: [],
    }),
    addMuscle: builder.mutation<string, addMuscleReq>({
      query: (body) => ({
        url: "/ExerciseCatalog/addMuscle",
        method: "POST",
        body,
      }),
      transformResponse: (response: ApiResponse<string>) => response.data,
      invalidatesTags: [],
    }),
    deleteMuscle: builder.mutation<string, number>({
      query: (id) => ({
        url: `/ExerciseCatalog/deleteMuscle?id=${id}`,
        method: "DELETE",
      }),
      transformResponse: (response: ApiResponse<string>) => response.data,
      invalidatesTags: [],
    }),
    getEquipmentById: builder.query<equipmentDto[], number>({
      query: (exerciseId) =>
        `/ExerciseCatalog/getEquipment?exerciseId=${exerciseId}`,
      transformResponse: (response: ApiResponse<equipmentDto[]>) =>
        response.data,
      providesTags: [],
    }),
    addEquipment: builder.mutation<string, addEquipmentReq>({
      query: (body) => ({
        url: "/ExerciseCatalog/addEquipment",
        method: "POST",
        body,
      }),
      transformResponse: (response: ApiResponse<string>) => response.data,
      invalidatesTags: [],
    }),
    deleteEquipment: builder.mutation<string, number>({
      query: (id) => ({
        url: `/ExerciseCatalog/deleteEquipment?id=${id}`,
        method: "DELETE",
      }),
      transformResponse: (response: ApiResponse<string>) => response.data,
      invalidatesTags: [],
    }),
    getContraindicationById: builder.query<contraindication[], number>({
      query: (exerciseId) =>
        `/ExerciseCatalog/getContraindication?exerciseId=${exerciseId}`,
      transformResponse: (response: ApiResponse<contraindication[]>) =>
        response.data,
      providesTags: [],
    }),
    addContraindication: builder.mutation<string, addContraindicationReq>({
      query: (body) => ({
        url: "/ExerciseCatalog/addContraindication",
        method: "POST",
        body,
      }),
      transformResponse: (response: ApiResponse<string>) => response.data,
      invalidatesTags: [],
    }),
    deleteContraindication: builder.mutation<string, number>({
      query: (id) => ({
        url: `/ExerciseCatalog/deleteContraindication?id=${id}`,
        method: "DELETE",
      }),
      transformResponse: (response: ApiResponse<string>) => response.data,
      invalidatesTags: [],
    }),
    getFitnessGoalById: builder.query<fitnessGoalDto[], number>({
      query: (exerciseId) =>
        `/ExerciseCatalog/getFitnessGoal?exerciseId=${exerciseId}`,
      transformResponse: (response: ApiResponse<fitnessGoalDto[]>) =>
        response.data,
      providesTags: [],
    }),
    addFitnessGoals: builder.mutation<string, addFitnessGoalsReq>({
      query: (body) => ({
        url: "/ExerciseCatalog/addFitnessGoal",
        method: "POST",
        body,
      }),
      transformResponse: (response: ApiResponse<string>) => response.data,
      invalidatesTags: [],
    }),
    deleteFitnessGoal: builder.mutation<string, number>({
      query: (id) => ({
        url: `/ExerciseCatalog/deleteFitnessGoal?id=${id}`,
        method: "DELETE",
      }),
      transformResponse: (response: ApiResponse<string>) => response.data,
      invalidatesTags: [],
    }),
    getFitnessLevelById: builder.query<fitnessLevelDto[], number>({
      query: (exerciseId) =>
        `/ExerciseCatalog/getFitnessLevel?exerciseId=${exerciseId}`,
      transformResponse: (response: ApiResponse<fitnessLevelDto[]>) =>
        response.data,
      providesTags: [],
    }),
    addFitnessLevel: builder.mutation<string, addFitnessLevelReq>({
      query: (body) => ({
        url: "/ExerciseCatalog/addFitnessLevel",
        method: "POST",
        body,
      }),
      transformResponse: (response: ApiResponse<string>) => response.data,
      invalidatesTags: [],
    }),
    deleteFitnessLevel: builder.mutation<string, number>({
      query: (id) => ({
        url: `/ExerciseCatalog/deleteFitnessLevel?id=${id}`,
        method: "DELETE",
      }),
      transformResponse: (response: ApiResponse<string>) => response.data,
      invalidatesTags: [],
    }),
    getWorkoutTypeById: builder.query<workoutType[], number>({
      query: (exerciseId) =>
        `/ExerciseCatalog/getWorkoutType?exerciseId=${exerciseId}`,
      transformResponse: (response: ApiResponse<workoutType[]>) =>
        response.data,
      providesTags: [],
    }),
    addWorkoutType: builder.mutation<string, addWorkoutReq>({
      query: (body) => ({
        url: "/ExerciseCatalog/addWorkoutType",
        method: "POST",
        body,
      }),
      transformResponse: (response: ApiResponse<string>) => response.data,
      invalidatesTags: [],
    }),
    deleteWorkoutType: builder.mutation<string, number>({
      query: (id) => ({
        url: `/exerciseCatalog/deleteWorkoutType?id=${id}`,
        method: "DELETE",
      }),
      transformResponse: (response: ApiResponse<string>) => response.data,
      invalidatesTags: [],
    }),
    listMediaById: builder.query<listMedia[], number>({
      query: (exerciseId) =>
        `/ExerciseCatalog/listMedia?exerciseId=${exerciseId}`,
      transformResponse: (response: ApiResponse<listMedia[]>) => response.data,
      providesTags: [],
    }),
    addMedia: builder.mutation<string, FormData>({
      query: (body) => ({
        url: "/ExerciseCatalog/addMedia",
        method: "POST",
        body,
      }),
      transformResponse: (response: ApiResponse<string>) => response.data,
      invalidatesTags: [],
    }),
    deleteMedia: builder.mutation<string, number>({
      query: (id) => ({
        url: `/exerciseCatalog/deleteMedia?mediaId=${id}`,
        method: "DELETE",
      }),
      transformResponse: (response: ApiResponse<string>) => response.data,
      invalidatesTags: [],
    }),
  }),
});

export const {
  useAddExerciseMutation,
  useGetExercisesQuery,
  useGetExerciseByIdQuery,
  useUpdateActiveStatusMutation,
  useGetMuscleByIdQuery,
  useAddMuscleMutation,
  useDeleteMuscleMutation,
  useGetEquipmentByIdQuery,
  useAddEquipmentMutation,
  useDeleteEquipmentMutation,
  useGetContraindicationByIdQuery,
  useAddContraindicationMutation,
  useDeleteContraindicationMutation,
  useGetFitnessGoalByIdQuery,
  useAddFitnessGoalsMutation,
  useDeleteFitnessGoalMutation,
  useGetFitnessLevelByIdQuery,
  useAddFitnessLevelMutation,
  useDeleteFitnessLevelMutation,
  useGetWorkoutTypeByIdQuery,
  useAddWorkoutTypeMutation,
  useDeleteWorkoutTypeMutation,
  useListMediaByIdQuery,
  useAddMediaMutation,
  useDeleteMediaMutation,
  useGetBasicInformationQuery,
  useUpdateExerciseMutation
} = exerciseCatalogApi;
