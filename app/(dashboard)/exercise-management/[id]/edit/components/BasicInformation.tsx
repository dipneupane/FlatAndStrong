"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { FieldGroup } from "@/components/ui/field";

import { useUpdateExerciseMutation } from "@/store/services/exerrciseCatalog";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { FormProvider, useForm } from "react-hook-form";
import { ExerciseFormFields } from "../../../components/forms/exercise-form-fields";
import { ExerciseForm, ExerciseFormSchema } from "../../../components/schema";
import { useParams } from "next/navigation";
import { toast } from "sonner";

export function BasicInfomrationUpdate() {
  const { id } = useParams();
  const [updateExercise, { isLoading }] = useUpdateExerciseMutation();

  const methods = useForm<ExerciseForm>({
    resolver: zodResolver(ExerciseFormSchema),
    defaultValues: { isTimed: false, isActive: true },
    mode: "onSubmit",
  });

  const { handleSubmit: onSubmit } = methods;

  const handleSubmit = async (data: ExerciseForm) => {
    try {
      await updateExercise({
        id: Number(id),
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
        isTimed: data.isTimed ?? false,
      }).unwrap();
      toast.success("Exercise updated successfully");
    } catch {
      toast.error("Failed to update exercise. Please try again.");
    }
  }
  return (
    <FormProvider {...methods}>
      <Card>
        <CardContent>
          <form id="create-form" onSubmit={onSubmit(handleSubmit)}>
            <FieldGroup className="grid gap-6 sm:grid-cols-2">
              <ExerciseFormFields isEditMode={true} />
            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter className="flex justify-end border-t">
          <Button type="submit" form="create-form" disabled={isLoading}>
            {isLoading ? (
              <Loader2 className="mr-1.5 h-4 w-4 animate-spin" />
            ) : (
              <CheckCircle2 className="mr-1.5 h-4 w-4" />
            )}
            Update Exercise
          </Button>
        </CardFooter>
      </Card>
    </FormProvider>
  );
}
