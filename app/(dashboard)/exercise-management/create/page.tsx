"use client";

import { FormPageLayout } from "@/components/shared/form-page-layout";
import { ROUTES } from "@/lib/constants/routes";
import { useAddExerciseMutation } from "@/store/services/exerrciseCatalog";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { toast } from "sonner";
import { ExerciseCreateForm } from "../components/forms/exercise-create-form";
import { ExerciseForm } from "../components/schema";

export default function CreateContainerPage() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [addExercise, { isLoading: isCreating }] =
    useAddExerciseMutation();

  const handleCreate = async (data: ExerciseForm): Promise<void> => {
    
    try {
      const result = await addExercise({
        displayName: data.displayName,
        lateralityId: Number(data.laterality),
        impactLevelId: Number(data.impactLevelId),
        energySystemId: Number(data.energySystemId),
        progressionExerciseId: Number(data.progressionExerciseId ?? 0),
        regressionExerciseId: Number(data.regressionExerciseId ?? 0),
        minSets: Number(data.setsMin),
        maxSets: Number(data.setsMax),
        minReps: Number(data.repetitionsMin),
        maxReps: Number(data.repetitionsMax),
        minWeightInKg: Number(data.minWeightInKg),
        maxWeightInKg: Number(data.maxWeightInKg),
        restTimeSeconds: Number(data.restTimeInSeconds),
        estimatedDurationPerSetSeconds: Number(data.estimatedDurationPerSetSeconds),
        metValue: Number(data.metValue),
        isTimed: data.isTimed,
        isActive: data.isActive,
      }).unwrap();

      toast.success("Exercise added successfully");
      startTransition(() => router.push(ROUTES.EXERCISE_MANAGEMENT.LIST));
    } catch {
      toast.error("Failed to add exercise. Please try again.");
    }
  };

  return (
    <FormPageLayout title={"Add Exercise"} backHref={ROUTES.EXERCISE_MANAGEMENT.LIST}>
      <ExerciseCreateForm
        onCreate={handleCreate}
        isCreating={isCreating || isPending}
      />
    </FormPageLayout>
  );
}
