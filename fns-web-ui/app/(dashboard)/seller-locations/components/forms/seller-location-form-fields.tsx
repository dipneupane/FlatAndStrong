"use client";

import { useTranslations } from "next-intl";
import { useFormContext } from "react-hook-form";
import {
  Field,
  FieldContent,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function SellerLocationFormFields() {
  const t = useTranslations("Forms.labels");
  const tp = useTranslations("Forms.placeholders");
  const { register, formState: { errors } } = useFormContext();

  return (
    <>
      <Field>
        <FieldLabel>{t("name")}</FieldLabel>
        <FieldContent>
          <Input {...register("name")} disabled />
        </FieldContent>
      </Field>

      <Field>
        <FieldLabel>{t("address")}</FieldLabel>
        <FieldContent>
          <Input {...register("address1")} disabled />
        </FieldContent>
      </Field>

      <Field>
        <FieldLabel>{t("city")}</FieldLabel>
        <FieldContent>
          <Input {...register("city")} disabled />
        </FieldContent>
      </Field>

      <Field>
        <FieldLabel>{t("state")}</FieldLabel>
        <FieldContent>
          <Input {...register("state")} disabled />
        </FieldContent>
      </Field>

      <Field>
        <FieldLabel>{t("zipCode")}</FieldLabel>
        <FieldContent>
          <Input {...register("zip")} disabled />
        </FieldContent>
      </Field>

      <Field data-invalid={!!errors.capacityLimit}>
        <FieldLabel>{t("capacityLimit")}</FieldLabel>
        <FieldContent>
          <Input
            {...register("capacityLimit", { valueAsNumber: true })}
            type="number"
            min={0}
            placeholder={tp("capacityPlaceholder")}
          />
          {errors.capacityLimit && (
            <FieldError errors={[errors.capacityLimit]} />
          )}
        </FieldContent>
      </Field>

      <Field data-invalid={!!errors.note}>
        <FieldLabel>{t("notes")}</FieldLabel>
        <FieldContent>
          <Textarea {...register("note")} placeholder={tp("optionalNotes")} rows={3} />
          {errors.note && <FieldError errors={[errors.note]} />}
        </FieldContent>
      </Field>
    </>
  );
}
