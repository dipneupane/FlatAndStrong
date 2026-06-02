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
  displayName: z.string().min(1, "This field is required"),
  laterality: z.string().min(1, "This field is required"),
  impactLevelId: z.string().min(1, "This field is required"),
  energySystemId: z.string().min(1, "This field is required"),
  progressionExerciseId: z.string().optional(),
  regressionExerciseId: z.string().optional(),
  setsMin: z.string().min(1, "This field is required"),
  setsMax: z.string().min(1, "This field is required"),
  repetitionsMin: z.string().min(1, "This field is required"),
  repetitionsMax: z.string().min(1, "This field is required"),
  minWeightInKg: z.string().min(1, "This field is required"),
  maxWeightInKg: z.string().min(1, "This field is required"),
  restTimeInSeconds: z.string().min(1, "This field is required"),
  estimatedDurationPerSetSeconds: z.string().min(1, "This field is required"),
  metValue: z.string().min(1, "This field is required"),
  isTimed: z.boolean(),
  isActive: z.boolean(),
});

export type ExerciseForm = z.infer<typeof ExerciseFormSchema>;