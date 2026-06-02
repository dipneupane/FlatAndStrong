"use client";

import { FormPageLayout } from "@/components/shared/form-page-layout";
import { ROUTES } from "@/lib/constants/routes";
import { useGetBasicInformationQuery, useUpdateExerciseMutation } from "@/store/services/exerrciseCatalog";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useLayoutEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { toast } from "sonner";
import { ExerciseFormFields } from "../../../components/forms/exercise-form-fields";
import { ExerciseForm, ExerciseFormSchema } from "../../../components/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { FieldGroup } from "@/components/ui/field";

export default function BasicInformationPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data: basicInformationData } = useGetBasicInformationQuery(Number(id));
  const [updateExercise, { isLoading }] = useUpdateExerciseMutation();

  const methods = useForm<ExerciseForm>({
    resolver: zodResolver(ExerciseFormSchema),
    defaultValues: { isTimed: false, isActive: true },
    mode: "onSubmit",
  });

  const { handleSubmit: onSubmit, setValue } = methods;

  useLayoutEffect(() => {
    if (!basicInformationData) return;
    const str = (v: number | undefined) => (v ? String(v) : "");
    setValue("displayName", basicInformationData.displayName ?? "");
    setValue("laterality", str(basicInformationData.lateralityId));
    setValue("impactLevelId", str(basicInformationData.impactLevelId));
    setValue("energySystemId", str(basicInformationData.energySystemId));
    setValue("progressionExerciseId", str(basicInformationData.progressionExerciseId));
    setValue("regressionExerciseId", str(basicInformationData.regressionExerciseId));
    setValue("setsMin", str(basicInformationData.minSets));
    setValue("setsMax", str(basicInformationData.maxSets));
    setValue("repetitionsMin", str(basicInformationData.minReps));
    setValue("repetitionsMax", str(basicInformationData.maxReps));
    setValue("minWeightInKg", str(basicInformationData.minWeightInKg));
    setValue("maxWeightInKg", str(basicInformationData.maxWeightInKg));
    setValue("restTimeInSeconds", str(basicInformationData.restTimeSeconds));
    setValue("estimatedDurationPerSetSeconds", str(basicInformationData.estimatedDurationPerSetSeconds));
    setValue("metValue", str(basicInformationData.metValue));
    setValue("isTimed", basicInformationData.isTimed ?? false);
  }, [basicInformationData, setValue]);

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
      router.push(ROUTES.EXERCISE_MANAGEMENT.UPDATE(id));
    } catch {
      toast.error("Failed to update exercise. Please try again.");
    }
  };

  return (
    <FormPageLayout
      title={basicInformationData?.displayName ?? "Basic Information"}
      backHref={ROUTES.EXERCISE_MANAGEMENT.UPDATE(id)}
    >
      <FormProvider {...methods}>
        <Card>
          <CardContent>
            <form id="basic-info-form" onSubmit={onSubmit(handleSubmit)}>
              <FieldGroup className="grid gap-6 sm:grid-cols-2">
                <ExerciseFormFields isEditMode={true} />
              </FieldGroup>
            </form>
          </CardContent>
          <CardFooter className="flex justify-end border-t">
            <Button type="submit" form="basic-info-form" disabled={isLoading}>
              {isLoading ? (
                <Loader2 className="mr-1.5 h-4 w-4 animate-spin" />
              ) : (
                <CheckCircle2 className="mr-1.5 h-4 w-4" />
              )}
              Save Changes
            </Button>
          </CardFooter>
        </Card>
      </FormProvider>
    </FormPageLayout>
  );
}
