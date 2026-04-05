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
    debugger
    try {
      const result = await addExercise({
        uniqueName: data?.uniqueName,
        displayName: data?.displayName,
        slug: data.slug,
        description: data.descriptions,
        difficultyLevelId: Number(data.difficulty),
        exerciseTypeId: Number(data.exerciseType),
        movementPatternId: Number(data.movementPattern),
        bodyPositionId: Number(data.bodyPosition),
        lateralityId: Number(data.laterality),
        planeOfMotionId: Number(data.planeOfMotion),
        parentExerciseId: Number(data.parentExercise),
        minSets: Number(data.setsMin),
        maxSets: Number(data.setsMax),
        minReps: Number(data.repetitionsMin),
        maxReps: Number(data.repetitionsMax),
        restTimeSeconds: Number(data.restTimeInSeconds),
        cues: data.cuesAndCommonMistakes
      }).unwrap();

      if (!result) {
        toast.error(result?.[0] ?? "addFailed");
        return;
      }

      toast.success("addedSuccess");
      startTransition(() => router.push(ROUTES.EXERCISE_MANAGEMENT.LIST));
    } catch {
      toast.error("addFailed");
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
