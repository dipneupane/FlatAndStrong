"use client";

import {
  Field,
  FieldContent,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useGetBasicInformationQuery, useGetExercisesQuery } from "@/store/services/exerrciseCatalog";
import { exerciseGroupBy } from "@/store/services/exerrciseCatalog/types";
import {
  useGetEnergySystemQuery,
  useGetImpactLevelQuery,
  useGetLateralityQuery,
} from "@/store/services/master";
import { useParams } from "next/navigation";
import { useLayoutEffect } from "react";
import { Controller, useFormContext } from "react-hook-form";
import type { ExerciseForm } from "../schema";

export interface ContainerFormFieldsProps {
  isEditMode?: boolean;
}

function SelectField({
  name,
  label,
  options,
  control,
  error,
}: {
  name: keyof ExerciseForm;
  label: string;
  options?: { id: number; name: string }[];
  control: ReturnType<typeof useFormContext<ExerciseForm>>["control"];
  error?: { message?: string };
}) {
  return (
    <Field className="col-span-1">
      <FieldLabel>{label}</FieldLabel>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <Select
            value={field.value ? String(field.value) : ""}
            onValueChange={(val) => field.onChange(val)}
          >
            <SelectTrigger className="w-full">
              <SelectValue
                display={options?.find((s) => String(s.id) === String(field.value))?.name}
              />
            </SelectTrigger>
            <SelectContent>
              {options?.map((s) => (
                <SelectItem key={s.id} value={String(s.id)}>
                  {s.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />
      {error && <FieldError errors={[error]} />}
    </Field>
  );
}

function NumberField({
  name,
  label,
  control,
  error,
}: {
  name: keyof ExerciseForm;
  label: string;
  control: ReturnType<typeof useFormContext<ExerciseForm>>["control"];
  error?: { message?: string };
}) {
  return (
    <Field className="col-span-1">
      <FieldLabel>{label}</FieldLabel>
      <FieldContent>
        <Controller
          name={name}
          control={control}
          render={({ field }) => (
            <Input
              {...field}
              type="number"
              value={typeof field.value === "boolean" ? "" : (field.value ?? "")}
            />
          )}
        />
        {error && <FieldError errors={[error]} />}
      </FieldContent>
    </Field>
  );
}

export function ExerciseFormFields({ isEditMode = false }: ContainerFormFieldsProps) {
  const { control, setValue, formState: { errors } } = useFormContext<ExerciseForm>();

  const { data: laterality } = useGetLateralityQuery();
  const { data: impactLevels } = useGetImpactLevelQuery();
  const { data: energySystems } = useGetEnergySystemQuery();
  const { data: exerciseGroups } = useGetExercisesQuery(exerciseGroupBy.Exercise);

  const exerciseOptions = exerciseGroups?.flatMap((g) =>
    g.exercises.map((e) => ({ id: e.id, name: e.exerciseName }))
  );

  const { id } = useParams();
  const { data: basicInformationData } = useGetBasicInformationQuery(Number(id), {
    skip: !(isEditMode && id),
    refetchOnMountOrArgChange: true,
  });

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

  return (
    <>
      {/* Display Name — full width */}
      <Field className="col-span-full">
        <FieldLabel>Display Name</FieldLabel>
        <FieldContent>
          <Controller
            name="displayName"
            control={control}
            render={({ field }) => (
              <Input {...field} type="text" value={field.value ?? ""} />
            )}
          />
          {errors.displayName && <FieldError errors={[errors.displayName]} />}
        </FieldContent>
      </Field>

      <SelectField name="laterality" label="Laterality" options={laterality} control={control} error={errors.laterality} />
      <SelectField name="impactLevelId" label="Impact Level" options={impactLevels} control={control} error={errors.impactLevelId} />
      <SelectField name="energySystemId" label="Energy System" options={energySystems} control={control} error={errors.energySystemId} />
      <SelectField name="progressionExerciseId" label="Progression Exercise" options={exerciseOptions} control={control} error={errors.progressionExerciseId} />
      <SelectField name="regressionExerciseId" label="Regression Exercise" options={exerciseOptions} control={control} error={errors.regressionExerciseId} />

      <NumberField name="setsMin" label="Sets Min" control={control} error={errors.setsMin} />
      <NumberField name="setsMax" label="Sets Max" control={control} error={errors.setsMax} />
      <NumberField name="repetitionsMin" label="Reps Min" control={control} error={errors.repetitionsMin} />
      <NumberField name="repetitionsMax" label="Reps Max" control={control} error={errors.repetitionsMax} />
      <NumberField name="minWeightInKg" label="Min Weight (kg)" control={control} error={errors.minWeightInKg} />
      <NumberField name="maxWeightInKg" label="Max Weight (kg)" control={control} error={errors.maxWeightInKg} />
      <NumberField name="restTimeInSeconds" label="Rest Time (seconds)" control={control} error={errors.restTimeInSeconds} />
      <NumberField name="estimatedDurationPerSetSeconds" label="Est. Duration / Set (seconds)" control={control} error={errors.estimatedDurationPerSetSeconds} />
      <NumberField name="metValue" label="MET Value" control={control} error={errors.metValue} />

      {/* Toggles */}
      <Field className="col-span-1 flex flex-row items-center justify-between rounded-lg border p-4">
        <FieldLabel className="mb-0">Is Timed</FieldLabel>
        <Controller
          name="isTimed"
          control={control}
          render={({ field }) => (
            <input
              type="checkbox"
              checked={!!field.value}
              onChange={(e) => field.onChange(e.target.checked)}
              className="h-4 w-4"
            />
          )}
        />
      </Field>

      <Field className="col-span-1 flex flex-row items-center justify-between rounded-lg border p-4">
        <FieldLabel className="mb-0">Is Active</FieldLabel>
        <Controller
          name="isActive"
          control={control}
          render={({ field }) => (
            <input
              type="checkbox"
              checked={!!field.value}
              onChange={(e) => field.onChange(e.target.checked)}
              className="h-4 w-4"
            />
          )}
        />
      </Field>
    </>
  );
}
