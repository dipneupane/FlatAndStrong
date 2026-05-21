import { exerciseGroupBy } from "@/store/services/exerrciseCatalog/types";
import { z } from "zod";

export const STATUS_FILTER_OPTIONS = [
  { value: exerciseGroupBy.Exercise, label: "Exercise" },
  { value: exerciseGroupBy.Difficulty, label: "Difficulty" },
  { value: exerciseGroupBy.ExerciseType, label: "Type" },
  { value: exerciseGroupBy.MovementPattern, label: "Movement" },
  { value: exerciseGroupBy.BodyPosition, label: "BodyPosition" },
  { value: exerciseGroupBy.Laterality, label: "Laterility" },
  { value: exerciseGroupBy.PlaneOfMotion, label: "PlaneOfMotion" },
  { value: exerciseGroupBy.Variation, label: "Variation" },
];

export const ExerciseFormSchema = z.object({
  parentExercise: z.string().min(1, "This field is required"),
  restTimeInSeconds: z.string().min(1, "This field is required"),
  uniqueName: z.string().min(1, "This field is required"),
  displayName: z.string().min(1, "This field is required"),
  slug: z.string().min(1, "This field is required"),
  difficulty: z.string().min(1, "This field is required"),
  exerciseType: z.string().min(1, "This field is required"),
  movementPattern: z.string().min(1, "This field is required"),
  bodyPosition: z.string().min(1, "This field is required"),
  laterality: z.string().min(1, "This field is required"),
  planeOfMotion: z.string().min(1, "This field is required"),
  setsMin: z.string().min(1, "This field is required"),
  setsMax: z.string().min(1, "This field is required"),
  repetitionsMin: z.string().min(1, "This field is required"),
  repetitionsMax: z.string().min(1, "This field is required"),
  descriptions: z.string().min(1, "This field is required"),
  cuesAndCommonMistakes: z.string().min(1, "This field is required"),
});

export type ExerciseForm = z.infer<typeof ExerciseFormSchema>;

export const exerciseFormDefaults: ExerciseForm = {};
