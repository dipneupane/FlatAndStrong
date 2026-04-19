"use client";

import {
  Field,
  FieldContent,
  FieldError,
  FieldLabel
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { RichTextEditor } from "@/components/ui/rich-text-editor";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { useGetBasicInformationQuery } from "@/store/services/exerrciseCatalog";
import { useGetBodyPositionQuery, useGetDifficultyLevelQuery, useGetExerciseQuery, useGetExerciseTypeQuery, useGetLateralityQuery, useGetMovementPatternQuery, useGetPlaneOfMotionQuery } from "@/store/services/master";
import { useParams } from "next/navigation";
import { useLayoutEffect } from "react";
import { Controller, useFormContext } from "react-hook-form";
import type { ExerciseForm } from "../schema";

export interface ContainerFormFieldsProps {
  isEditMode?: boolean;
}

export function ExerciseFormFields({
  isEditMode = false,
}: ContainerFormFieldsProps) {

  const { control, setValue, formState: { errors } } = useFormContext<ExerciseForm>();

  const { data: exercise } = useGetExerciseQuery();
  const { data: difficultyLevel } = useGetDifficultyLevelQuery();
  const { data: exerciseType } = useGetExerciseTypeQuery();
  const { data: movementPattern } = useGetMovementPatternQuery();
  const { data: bodyPosition } = useGetBodyPositionQuery();
  const { data: laterality } = useGetLateralityQuery();
  const { data: planeOfMotion } = useGetPlaneOfMotionQuery();

  const { id } = useParams();
  const { data: basicInformationData } = useGetBasicInformationQuery(Number(id), { skip: !(isEditMode && id), refetchOnMountOrArgChange: true });

  useLayoutEffect(() => {
    if (basicInformationData) {
      setValue("parentExercise", String(basicInformationData.parentExerciseId))
      setValue("restTimeInSeconds", String(basicInformationData.restTimeSeconds))
      setValue("uniqueName", String(basicInformationData.uniqueName))
      setValue("displayName", String(basicInformationData.displayName))
      setValue("slug", String(basicInformationData.slug))
      setValue("difficulty", String(basicInformationData.difficultyLevelId))
      setValue("exerciseType", String(basicInformationData.exerciseTypeId))
      setValue("movementPattern", String(basicInformationData.movementPatternId))
      setValue("bodyPosition", String(basicInformationData.bodyPositionId))
      setValue("laterality", String(basicInformationData.lateralityId))
      setValue("planeOfMotion", String(basicInformationData.planeOfMotionId))
      setValue("setsMin", String(basicInformationData.minSets))
      setValue("setsMax", String(basicInformationData.maxSets))
      setValue("repetitionsMin", String(basicInformationData.minReps))
      setValue("repetitionsMax", String(basicInformationData.maxReps))
      setValue("descriptions", String(basicInformationData.description))
      setValue("cuesAndCommonMistakes", String(basicInformationData.cues))
    }
  }, [basicInformationData, setValue])

  // if (isInitialLoad) {
  //   return (
  //     <>
  //       {!isEditMode && (
  //         <div className="col-span-half space-y-2">
  //           <Skeleton className="h-4 w-28" />
  //           <Skeleton className="h-9 w-full rounded-md" />
  //         </div>
  //       )}
  //       <FieldSkeleton />
  //       <FieldSkeleton />
  //       <FieldSkeleton />
  //       <FieldSkeleton />
  //     </>
  //   );
  // }

  return (
    <>
      <Field className="col-span-half">
        <FieldLabel>Parent Exercise</FieldLabel>
        <Controller
          name="parentExercise"
          control={control}
          render={({ field }) => (
            <Select
              {...field}
              value={field.value ? String(field.value) : ""}
              onValueChange={(val) => field.onChange(val)}
            >
              <SelectTrigger className="w-full">
                <SelectValue

                  display={exercise?.find((s) => String(s.id) == String(field.value))?.name}
                />
              </SelectTrigger>
              <SelectContent>
                {exercise?.map((s) => (
                  <SelectItem key={s.id} value={String(s.id)}>
                    {s.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {errors.parentExercise && <FieldError errors={[errors.parentExercise]} />}
      </Field>

      <Field className="col-span-half">
        <FieldLabel>Rest Time in Seconds</FieldLabel>
        <FieldContent>
          <Controller
            name="restTimeInSeconds"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                type="number"
                value={field.value ?? ""}
                placeholder={""}
              />
            )}
          />
          {errors.restTimeInSeconds && <FieldError errors={[errors.restTimeInSeconds]} />}
        </FieldContent>
      </Field>

      <Field className="col-span-half">
        <FieldLabel>Unique Name</FieldLabel>
        <FieldContent>
          <Controller
            name="uniqueName"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                type="string"
                value={field.value ?? ""}
                placeholder={""}
              />
            )}
          />
          {errors.uniqueName && <FieldError errors={[errors.uniqueName]} />}
        </FieldContent>
      </Field>

      <Field className="col-span-half">
        <FieldLabel>Display Name</FieldLabel>
        <FieldContent>
          <Controller
            name="displayName"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                type="string"
                value={field.value ?? ""}
                placeholder={""}
              />
            )}
          />
          {errors.displayName && <FieldError errors={[errors.displayName]} />}
        </FieldContent>
      </Field>

      <Field className="col-span-half">
        <FieldLabel>Slug</FieldLabel>
        <FieldContent>
          <Controller
            name="slug"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                type="string"
                value={field.value ?? ""}
                placeholder={""}
              />
            )}
          />
          {errors.slug && <FieldError errors={[errors.slug]} />}
        </FieldContent>
      </Field>

      <Field className="col-span-half">
        <FieldLabel>Difficulty</FieldLabel>
        <Controller
          name="difficulty"
          control={control}
          render={({ field }) => (
            <Select
              {...field}
              value={field.value ? String(field.value) : ""}
              onValueChange={(val) => field.onChange(val)}
            >
              <SelectTrigger className="w-full">
                <SelectValue

                  display={difficultyLevel?.find((s) => String(s.id) == String(field.value))?.name}
                />
              </SelectTrigger>
              <SelectContent>
                {difficultyLevel?.map((s) => (
                  <SelectItem key={s.id} value={String(s.id)}>
                    {s.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {errors.difficulty && <FieldError errors={[errors.difficulty]} />}
      </Field>

      <Field className="col-span-half">
        <FieldLabel> Exercise Type</FieldLabel>
        <Controller
          name="exerciseType"
          control={control}
          render={({ field }) => (
            <Select
              {...field}
              value={field.value ? String(field.value) : ""}
              onValueChange={(val) => field.onChange(val)}
            >
              <SelectTrigger className="w-full">
                <SelectValue

                  display={exerciseType?.find((s) => String(s.id) == String(field.value))?.name}
                />
              </SelectTrigger>
              <SelectContent>
                {exerciseType?.map((s) => (
                  <SelectItem key={s.id} value={String(s.id)}>
                    {s.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {errors.exerciseType && <FieldError errors={[errors.exerciseType]} />}
      </Field>

      <Field className="col-span-half">
        <FieldLabel>Movement Pattern</FieldLabel>
        <Controller
          name="movementPattern"
          control={control}
          render={({ field }) => (
            <Select
              {...field}
              value={field.value ? String(field.value) : ""}
              onValueChange={(val) => field.onChange(val)}
            >
              <SelectTrigger className="w-full">
                <SelectValue

                  display={movementPattern?.find((s) => String(s.id) == String(field.value))?.name}
                />
              </SelectTrigger>
              <SelectContent>
                {movementPattern?.map((s) => (
                  <SelectItem key={s.id} value={String(s.id)}>
                    {s.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {errors.movementPattern && <FieldError errors={[errors.movementPattern]} />}
      </Field>

      <Field className="col-span-half">
        <FieldLabel>Body Position</FieldLabel>
        <Controller
          name="bodyPosition"
          control={control}
          render={({ field }) => (
            <Select
              {...field}
              value={field.value ? String(field.value) : ""}
              onValueChange={(val) => field.onChange(val)}
            >
              <SelectTrigger className="w-full">
                <SelectValue

                  display={bodyPosition?.find((s) => String(s.id) == String(field.value))?.name}
                />
              </SelectTrigger>
              <SelectContent>
                {bodyPosition?.map((s) => (
                  <SelectItem key={s.id} value={String(s.id)}>
                    {s.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {errors.bodyPosition && <FieldError errors={[errors.bodyPosition]} />}
      </Field>

      <Field className="col-span-half">
        <FieldLabel>Laterility</FieldLabel>
        <Controller
          name="laterality"
          control={control}
          render={({ field }) => (
            <Select
              {...field}
              value={field.value ? String(field.value) : ""}
              onValueChange={(val) => field.onChange(val)}
            >
              <SelectTrigger className="w-full">
                <SelectValue

                  display={laterality?.find((s) => String(s.id) == String(field.value))?.name}
                />
              </SelectTrigger>
              <SelectContent>
                {laterality?.map((s) => (
                  <SelectItem key={s.id} value={String(s.id)}>
                    {s.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {errors.laterality && <FieldError errors={[errors.laterality]} />}
      </Field>

      <Field className="col-span-half">
        <FieldLabel>Plane of Motion</FieldLabel>
        <Controller
          name="planeOfMotion"
          control={control}
          render={({ field }) => (
            <Select
              {...field}
              value={field.value ? String(field.value) : ""}
              onValueChange={(val) => field.onChange(val)}
            >
              <SelectTrigger className="w-full">
                <SelectValue

                  display={planeOfMotion?.find((s) => String(s.id) == String(field.value))?.name}
                />
              </SelectTrigger>
              <SelectContent>
                {planeOfMotion?.map((s) => (
                  <SelectItem key={s.id} value={String(s.id)}>
                    {s.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        />
        {errors.planeOfMotion && <FieldError errors={[errors.planeOfMotion]} />}
      </Field>

      <Field className="col-span-half">
        <FieldLabel>Sets Min</FieldLabel>
        <FieldContent>
          <Controller
            name="setsMin"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                type="number"
                value={field.value ?? ""}
                placeholder={""}
              />
            )}
          />
          {errors.setsMin && <FieldError errors={[errors.setsMin]} />}
        </FieldContent>
      </Field>

      <Field className="col-span-half">
        <FieldLabel>Sets Max</FieldLabel>
        <FieldContent>
          <Controller
            name="setsMax"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                type="number"
                value={field.value ?? ""}
                placeholder={""}
              />
            )}
          />
          {errors.setsMax && <FieldError errors={[errors.setsMax]} />}
        </FieldContent>
      </Field>

      <Field className="col-span-half">
        <FieldLabel>Reps Min</FieldLabel>
        <FieldContent>
          <Controller
            name="repetitionsMin"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                type="number"
                value={field.value ?? ""}
                placeholder={""}
              />
            )}
          />
          {errors.repetitionsMin && <FieldError errors={[errors.repetitionsMin]} />}
        </FieldContent>
      </Field>

      <Field className="col-span-half">
        <FieldLabel>Reps Max</FieldLabel>
        <FieldContent>
          <Controller
            name="repetitionsMax"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                value={field.value ?? ""}
                placeholder={""}
                type="number"
              />
            )}
          />
          {errors.repetitionsMax && <FieldError errors={[errors.repetitionsMax]} />}
        </FieldContent>
      </Field>

      <Field className="col-span-half">
        <FieldLabel>Description</FieldLabel>
        <FieldContent>
          <Controller
            name="descriptions"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                value={field.value ?? ""}
                placeholder={""}
                type="string"
              />
            )}
          />
          {errors.descriptions && <FieldError errors={[errors.descriptions]} />}
        </FieldContent>
      </Field>

      <Field className="col-span-full">
        <FieldLabel>Cues and Common mistakes</FieldLabel>
        <FieldContent>
          <Controller
            name="cuesAndCommonMistakes"
            control={control}
            render={({ field }) => (
              <RichTextEditor
                value={field.value ?? ""}
                onChange={field.onChange}
              />
            )}
          />
          {errors.cuesAndCommonMistakes && <FieldError errors={[errors.cuesAndCommonMistakes]} />}
        </FieldContent>
      </Field>


    </>
  );
}
