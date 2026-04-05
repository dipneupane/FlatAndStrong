"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { FieldGroup } from "@/components/ui/field";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { FormProvider, useForm } from "react-hook-form";

import { ExerciseForm, exerciseFormDefaults, ExerciseFormSchema } from "../schema";
import { ExerciseFormFields } from "./exercise-form-fields";

export function ExerciseCreateForm({
  onCreate,
  isCreating = false,
}: {
  onCreate: (data: ExerciseForm) => Promise<void>;
  isCreating?: boolean;
}) {

  const methods = useForm<ExerciseForm>({
    resolver: zodResolver(ExerciseFormSchema),
    // defaultValues: exerciseFormDefaults,
    mode: "onSubmit",
  });

  const { control, formState: { errors }, handleSubmit: onSubmit } = methods;

  return (
    <FormProvider {...methods}>
      <Card>
        <CardContent>
          <form id="create-form" onSubmit={onSubmit(onCreate)}>
            <FieldGroup className="grid gap-6 sm:grid-cols-2">
              <ExerciseFormFields />
            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter className="flex justify-end border-t">
          <Button type="submit" form="create-form" disabled={isCreating}>
            {isCreating ? (
              <Loader2 className="mr-1.5 h-4 w-4 animate-spin" />
            ) : (
              <CheckCircle2 className="mr-1.5 h-4 w-4" />
            )}
           Add Exercise
          </Button>
        </CardFooter>
      </Card>
    </FormProvider>
  );
}
