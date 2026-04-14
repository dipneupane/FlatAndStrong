"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { FieldGroup } from "@/components/ui/field";
import { useUpdateExerciseMutation } from "@/store/services/exerrciseCatalog";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { FormProvider, useForm } from "react-hook-form";
import * as z from "zod";
import { ExerciseFormFields } from "../../../components/forms/exercise-form-fields";
import { ExerciseForm, ExerciseFormSchema } from "../../../components/schema";
import { EXERCISE_TYPE_ENUM } from "./CustomModalForExercise";
import { useParams } from "next/navigation";
import { toast } from "sonner";

type props = {
  exerciseType: EXERCISE_TYPE_ENUM
}

export function BasicInfomrationUpdate({ exerciseType }: props) {
  const { id } = useParams();
  const [updateExercise, { isLoading }] = useUpdateExerciseMutation();

  const methods = useForm<ExerciseForm>({
    resolver: zodResolver(ExerciseFormSchema),
    // defaultValues: exerciseFormDefaults,
    mode: "onSubmit",
  });

  const { control, formState: { errors }, handleSubmit: onSubmit } = methods;

  const handleSubmit = async (data: z.infer<typeof ExerciseFormSchema>) => {
    const updateRes = await updateExercise({
      id: Number(id),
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
    if(updateRes){
      toast("basic information updated")
    }
    else{
      toast("error updating basic information")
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
