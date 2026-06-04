import { baseQuery } from "@/store/baseQuery";
import type { ApiResponse } from "@/types";
import { createApi } from "@reduxjs/toolkit/query/react";
import type {
  addBodyPositionReq,
  addContraindicationReq,
  addCueReq,
  addDifficultyLevelReq,
  addEquipmentReq,
  addExerciseReqDto,
  addExerciseTypeReq,
  addFitnessGoalsReq,
  addFitnessLevelReq,
  addMovementPatternReq,
  addMuscleReq,
  addPlaneOfMotionReq,
  addPrerequisiteReq,
  addSubstituteReq,
  addWorkoutReq,
  basicInfromationDto,
  bodyPositionDto,
  contraindication,
  cueDto,
  difficultyLevelDto,
  equipmentDto,
  exerciseByIdDto,
  exerciseTypeDto,
  exercisesListDto,
  fitnessGoalDto,
  fitnessLevelDto,
  listMedia,
  movementPatternDto,
  muscleDto,
  planeOfMotionDto,
  prerequisiteDto,
  substituteDto,
  updateExerciseReqDto,
  workoutType,
} from "./types";

const BASE = "/web/expert/ExerciseCatalog";

export const exerciseCatalogApi = createApi({
  reducerPath: "exerciseCatalogApi",
  baseQuery,
  tagTypes: ["ExerciseDetail"],
  endpoints: (builder) => ({

    // ── Exercise ──────────────────────────────────────────────────────────
    addExercise: builder.mutation<string, addExerciseReqDto>({
      query: (body) => ({ url: `${BASE}/AddExercise`, method: "POST", body }),
      transformResponse: (r: ApiResponse<string>) => r.data,
      invalidatesTags: ["ExerciseDetail"],
    }),
    getExercises: builder.query<exercisesListDto[], number>({
      query: (groupBy) => `${BASE}/GetExercise?groupBy=${groupBy}`,
      transformResponse: (r: ApiResponse<exercisesListDto[]>) => r.data,
    }),
    getExerciseById: builder.query<exerciseByIdDto, number>({
      query: (id) => `${BASE}/GetExerciseById?id=${id}`,
      transformResponse: (r: ApiResponse<exerciseByIdDto>) => r.data,
      providesTags: (_result, _err, id) => [{ type: "ExerciseDetail", id }],
    }),
    updateActiveStatus: builder.mutation<string, number>({
      query: (id) => ({ url: `${BASE}/UpdateActiveStatus?id=${id}`, method: "PUT" }),
      transformResponse: (r: ApiResponse<string>) => r.data,
      invalidatesTags: ["ExerciseDetail"],
    }),

    // ── Basic Information ─────────────────────────────────────────────────
    getBasicInformation: builder.query<basicInfromationDto, number>({
      query: (id) => `${BASE}/GetBasicInformation?id=${id}`,
      transformResponse: (r: ApiResponse<basicInfromationDto>) => r.data,
    }),
    updateExercise: builder.mutation<string, updateExerciseReqDto>({
      query: (body) => ({ url: `${BASE}/UpdateExercise`, method: "PUT", body }),
      transformResponse: (r: ApiResponse<string>) => r.data,
      invalidatesTags: ["ExerciseDetail"],
    }),

    // ── Muscle ────────────────────────────────────────────────────────────
    getMuscleById: builder.query<muscleDto[], number>({
      query: (exerciseId) => `${BASE}/GetMuscle?exerciseId=${exerciseId}`,
      transformResponse: (r: ApiResponse<muscleDto[]>) => r.data,
    }),
    addMuscle: builder.mutation<string, addMuscleReq>({
      query: (body) => ({ url: `${BASE}/AddMuscle`, method: "POST", body }),
      transformResponse: (r: ApiResponse<string>) => r.data,
      invalidatesTags: ["ExerciseDetail"],
    }),
    deleteMuscle: builder.mutation<string, number>({
      query: (id) => ({ url: `${BASE}/DeleteMuscle?id=${id}`, method: "DELETE" }),
      transformResponse: (r: ApiResponse<string>) => r.data,
      invalidatesTags: ["ExerciseDetail"],
    }),

    // ── Equipment ─────────────────────────────────────────────────────────
    getEquipmentById: builder.query<equipmentDto[], number>({
      query: (exerciseId) => `${BASE}/GetEquipment?exerciseId=${exerciseId}`,
      transformResponse: (r: ApiResponse<equipmentDto[]>) => r.data,
    }),
    addEquipment: builder.mutation<string, addEquipmentReq>({
      query: (body) => ({ url: `${BASE}/AddEquipment`, method: "POST", body }),
      transformResponse: (r: ApiResponse<string>) => r.data,
      invalidatesTags: ["ExerciseDetail"],
    }),
    deleteEquipment: builder.mutation<string, number>({
      query: (id) => ({ url: `${BASE}/DeleteEquipment?id=${id}`, method: "DELETE" }),
      transformResponse: (r: ApiResponse<string>) => r.data,
      invalidatesTags: ["ExerciseDetail"],
    }),

    // ── Contraindication ──────────────────────────────────────────────────
    getContraindicationById: builder.query<contraindication[], number>({
      query: (exerciseId) => `${BASE}/GetContraindication?exerciseId=${exerciseId}`,
      transformResponse: (r: ApiResponse<contraindication[]>) => r.data,
    }),
    addContraindication: builder.mutation<string, addContraindicationReq>({
      query: (body) => ({ url: `${BASE}/AddContraindication`, method: "POST", body }),
      transformResponse: (r: ApiResponse<string>) => r.data,
      invalidatesTags: ["ExerciseDetail"],
    }),
    deleteContraindication: builder.mutation<string, number>({
      query: (id) => ({ url: `${BASE}/DeleteContraindication?id=${id}`, method: "DELETE" }),
      transformResponse: (r: ApiResponse<string>) => r.data,
      invalidatesTags: ["ExerciseDetail"],
    }),

    // ── Fitness Goal ──────────────────────────────────────────────────────
    getFitnessGoalById: builder.query<fitnessGoalDto[], number>({
      query: (exerciseId) => `${BASE}/GetFitnessGoal?exerciseId=${exerciseId}`,
      transformResponse: (r: ApiResponse<fitnessGoalDto[]>) => r.data,
    }),
    addFitnessGoals: builder.mutation<string, addFitnessGoalsReq>({
      query: (body) => ({ url: `${BASE}/AddFitnessGoal`, method: "POST", body }),
      transformResponse: (r: ApiResponse<string>) => r.data,
      invalidatesTags: ["ExerciseDetail"],
    }),
    deleteFitnessGoal: builder.mutation<string, number>({
      query: (id) => ({ url: `${BASE}/DeleteFitnessGoal?id=${id}`, method: "DELETE" }),
      transformResponse: (r: ApiResponse<string>) => r.data,
      invalidatesTags: ["ExerciseDetail"],
    }),

    // ── Fitness Level ─────────────────────────────────────────────────────
    getFitnessLevelById: builder.query<fitnessLevelDto[], number>({
      query: (exerciseId) => `${BASE}/GetFitnessLevel?exerciseId=${exerciseId}`,
      transformResponse: (r: ApiResponse<fitnessLevelDto[]>) => r.data,
    }),
    addFitnessLevel: builder.mutation<string, addFitnessLevelReq>({
      query: (body) => ({ url: `${BASE}/AddFitnessLevel`, method: "POST", body }),
      transformResponse: (r: ApiResponse<string>) => r.data,
      invalidatesTags: ["ExerciseDetail"],
    }),
    deleteFitnessLevel: builder.mutation<string, number>({
      query: (id) => ({ url: `${BASE}/DeleteFitnessLevel?id=${id}`, method: "DELETE" }),
      transformResponse: (r: ApiResponse<string>) => r.data,
      invalidatesTags: ["ExerciseDetail"],
    }),

    // ── Workout Type ──────────────────────────────────────────────────────
    getWorkoutTypeById: builder.query<workoutType[], number>({
      query: (exerciseId) => `${BASE}/GetWorkoutType?exerciseId=${exerciseId}`,
      transformResponse: (r: ApiResponse<workoutType[]>) => r.data,
    }),
    addWorkoutType: builder.mutation<string, addWorkoutReq>({
      query: (body) => ({ url: `${BASE}/AddWorkoutType`, method: "POST", body }),
      transformResponse: (r: ApiResponse<string>) => r.data,
      invalidatesTags: ["ExerciseDetail"],
    }),
    deleteWorkoutType: builder.mutation<string, number>({
      query: (id) => ({ url: `${BASE}/DeleteWorkoutType?id=${id}`, method: "DELETE" }),
      transformResponse: (r: ApiResponse<string>) => r.data,
      invalidatesTags: ["ExerciseDetail"],
    }),

    // ── Exercise Type ─────────────────────────────────────────────────────
    getExerciseTypeById: builder.query<exerciseTypeDto[], number>({
      query: (exerciseId) => `${BASE}/GetExerciseType?exerciseId=${exerciseId}`,
      transformResponse: (r: ApiResponse<exerciseTypeDto[]>) => r.data,
    }),
    addExerciseType: builder.mutation<string, addExerciseTypeReq>({
      query: (body) => ({ url: `${BASE}/AddExerciseType`, method: "POST", body }),
      transformResponse: (r: ApiResponse<string>) => r.data,
      invalidatesTags: ["ExerciseDetail"],
    }),
    deleteExerciseType: builder.mutation<string, number>({
      query: (id) => ({ url: `${BASE}/DeleteExerciseType?id=${id}`, method: "DELETE" }),
      transformResponse: (r: ApiResponse<string>) => r.data,
      invalidatesTags: ["ExerciseDetail"],
    }),

    // ── Difficulty Level ──────────────────────────────────────────────────
    getDifficultyLevelById: builder.query<difficultyLevelDto[], number>({
      query: (exerciseId) => `${BASE}/GetDifficultyLevel?exerciseId=${exerciseId}`,
      transformResponse: (r: ApiResponse<difficultyLevelDto[]>) => r.data,
    }),
    addDifficultyLevel: builder.mutation<string, addDifficultyLevelReq>({
      query: (body) => ({ url: `${BASE}/AddDifficultyLevel`, method: "POST", body }),
      transformResponse: (r: ApiResponse<string>) => r.data,
      invalidatesTags: ["ExerciseDetail"],
    }),
    deleteDifficultyLevel: builder.mutation<string, number>({
      query: (id) => ({ url: `${BASE}/DeleteDifficultyLevel?id=${id}`, method: "DELETE" }),
      transformResponse: (r: ApiResponse<string>) => r.data,
      invalidatesTags: ["ExerciseDetail"],
    }),

    // ── Movement Pattern ──────────────────────────────────────────────────
    getMovementPatternById: builder.query<movementPatternDto[], number>({
      query: (exerciseId) => `${BASE}/GetMovementPattern?exerciseId=${exerciseId}`,
      transformResponse: (r: ApiResponse<movementPatternDto[]>) => r.data,
    }),
    addMovementPattern: builder.mutation<string, addMovementPatternReq>({
      query: (body) => ({ url: `${BASE}/AddMovementPattern`, method: "POST", body }),
      transformResponse: (r: ApiResponse<string>) => r.data,
      invalidatesTags: ["ExerciseDetail"],
    }),
    deleteMovementPattern: builder.mutation<string, number>({
      query: (id) => ({ url: `${BASE}/DeleteMovementPattern?id=${id}`, method: "DELETE" }),
      transformResponse: (r: ApiResponse<string>) => r.data,
      invalidatesTags: ["ExerciseDetail"],
    }),

    // ── Body Position ─────────────────────────────────────────────────────
    getBodyPositionById: builder.query<bodyPositionDto[], number>({
      query: (exerciseId) => `${BASE}/GetBodyPosition?exerciseId=${exerciseId}`,
      transformResponse: (r: ApiResponse<bodyPositionDto[]>) => r.data,
    }),
    addBodyPosition: builder.mutation<string, addBodyPositionReq>({
      query: (body) => ({ url: `${BASE}/AddBodyPosition`, method: "POST", body }),
      transformResponse: (r: ApiResponse<string>) => r.data,
      invalidatesTags: ["ExerciseDetail"],
    }),
    deleteBodyPosition: builder.mutation<string, number>({
      query: (id) => ({ url: `${BASE}/DeleteBodyPosition?id=${id}`, method: "DELETE" }),
      transformResponse: (r: ApiResponse<string>) => r.data,
      invalidatesTags: ["ExerciseDetail"],
    }),

    // ── Plane of Motion ───────────────────────────────────────────────────
    getPlaneOfMotionById: builder.query<planeOfMotionDto[], number>({
      query: (exerciseId) => `${BASE}/GetPlaneOfMotion?exerciseId=${exerciseId}`,
      transformResponse: (r: ApiResponse<planeOfMotionDto[]>) => r.data,
    }),
    addPlaneOfMotion: builder.mutation<string, addPlaneOfMotionReq>({
      query: (body) => ({ url: `${BASE}/AddPlaneOfMotion`, method: "POST", body }),
      transformResponse: (r: ApiResponse<string>) => r.data,
      invalidatesTags: ["ExerciseDetail"],
    }),
    deletePlaneOfMotion: builder.mutation<string, number>({
      query: (id) => ({ url: `${BASE}/DeletePlaneOfMotion?id=${id}`, method: "DELETE" }),
      transformResponse: (r: ApiResponse<string>) => r.data,
      invalidatesTags: ["ExerciseDetail"],
    }),

    // ── Substitute ────────────────────────────────────────────────────────
    getSubstituteById: builder.query<substituteDto[], number>({
      query: (exerciseId) => `${BASE}/GetSubstitute?exerciseId=${exerciseId}`,
      transformResponse: (r: ApiResponse<substituteDto[]>) => r.data,
    }),
    addSubstitute: builder.mutation<string, addSubstituteReq>({
      query: (body) => ({ url: `${BASE}/AddSubstitute`, method: "POST", body }),
      transformResponse: (r: ApiResponse<string>) => r.data,
      invalidatesTags: ["ExerciseDetail"],
    }),
    deleteSubstitute: builder.mutation<string, number>({
      query: (id) => ({ url: `${BASE}/DeleteSubstitute?id=${id}`, method: "DELETE" }),
      transformResponse: (r: ApiResponse<string>) => r.data,
      invalidatesTags: ["ExerciseDetail"],
    }),

    // ── Prerequisite ──────────────────────────────────────────────────────
    getPrerequisiteById: builder.query<prerequisiteDto[], number>({
      query: (exerciseId) => `${BASE}/GetPrerequisite?exerciseId=${exerciseId}`,
      transformResponse: (r: ApiResponse<prerequisiteDto[]>) => r.data,
    }),
    addPrerequisite: builder.mutation<string, addPrerequisiteReq>({
      query: (body) => ({ url: `${BASE}/AddPrerequisite`, method: "POST", body }),
      transformResponse: (r: ApiResponse<string>) => r.data,
      invalidatesTags: ["ExerciseDetail"],
    }),
    deletePrerequisite: builder.mutation<string, number>({
      query: (id) => ({ url: `${BASE}/DeletePrerequisite?id=${id}`, method: "DELETE" }),
      transformResponse: (r: ApiResponse<string>) => r.data,
      invalidatesTags: ["ExerciseDetail"],
    }),

    // ── Cue ───────────────────────────────────────────────────────────────
    getCueById: builder.query<cueDto[], number>({
      query: (exerciseId) => `${BASE}/GetCue?exerciseId=${exerciseId}`,
      transformResponse: (r: ApiResponse<cueDto[]>) => r.data,
    }),
    addCue: builder.mutation<string, addCueReq>({
      query: (body) => ({ url: `${BASE}/AddCue`, method: "POST", body }),
      transformResponse: (r: ApiResponse<string>) => r.data,
      invalidatesTags: ["ExerciseDetail"],
    }),
    deleteCue: builder.mutation<string, number>({
      query: (id) => ({ url: `${BASE}/DeleteCue?id=${id}`, method: "DELETE" }),
      transformResponse: (r: ApiResponse<string>) => r.data,
      invalidatesTags: ["ExerciseDetail"],
    }),

    // ── Media ─────────────────────────────────────────────────────────────
    listMediaById: builder.query<listMedia[], number>({
      query: (exerciseId) => `${BASE}/ListMedia?exerciseId=${exerciseId}`,
      transformResponse: (r: ApiResponse<listMedia[]>) => r.data,
    }),
    addMedia: builder.mutation<string, FormData>({
      query: (body) => ({ url: `${BASE}/AddMedia`, method: "POST", body }),
      transformResponse: (r: ApiResponse<string>) => r.data,
      invalidatesTags: ["ExerciseDetail"],
    }),
    deleteMedia: builder.mutation<string, number>({
      query: (id) => ({ url: `${BASE}/DeleteMedia?mediaId=${id}`, method: "DELETE" }),
      transformResponse: (r: ApiResponse<string>) => r.data,
      invalidatesTags: ["ExerciseDetail"],
    }),
  }),
});

export const {
  useAddExerciseMutation,
  useGetExercisesQuery,
  useGetExerciseByIdQuery,
  useUpdateActiveStatusMutation,
  useGetBasicInformationQuery,
  useUpdateExerciseMutation,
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
  useGetExerciseTypeByIdQuery,
  useAddExerciseTypeMutation,
  useDeleteExerciseTypeMutation,
  useGetDifficultyLevelByIdQuery,
  useAddDifficultyLevelMutation,
  useDeleteDifficultyLevelMutation,
  useGetMovementPatternByIdQuery,
  useAddMovementPatternMutation,
  useDeleteMovementPatternMutation,
  useGetBodyPositionByIdQuery,
  useAddBodyPositionMutation,
  useDeleteBodyPositionMutation,
  useGetPlaneOfMotionByIdQuery,
  useAddPlaneOfMotionMutation,
  useDeletePlaneOfMotionMutation,
  useGetSubstituteByIdQuery,
  useAddSubstituteMutation,
  useDeleteSubstituteMutation,
  useGetPrerequisiteByIdQuery,
  useAddPrerequisiteMutation,
  useDeletePrerequisiteMutation,
  useGetCueByIdQuery,
  useAddCueMutation,
  useDeleteCueMutation,
  useListMediaByIdQuery,
  useAddMediaMutation,
  useDeleteMediaMutation,
} = exerciseCatalogApi;
