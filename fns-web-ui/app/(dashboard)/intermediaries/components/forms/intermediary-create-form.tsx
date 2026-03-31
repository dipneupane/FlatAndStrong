"use client";

import { useTranslations } from "next-intl";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Loader2 } from "lucide-react";
import {
  IntermediaryFormSchema,
  intermediaryFormDefaults,
  type IntermediaryForm,
} from "../schema";
import {
  Field,
  FieldContent,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { IntermediaryFormFields } from "./intermediary-form-fields";

export function IntermediaryCreateForm({
  onCreate,
  isCreating = false,
}: {
  onCreate: (data: IntermediaryForm) => Promise<void>;
  isCreating?: boolean;
}) {
  const methods = useForm<IntermediaryForm>({
    resolver: zodResolver(IntermediaryFormSchema),
    defaultValues: intermediaryFormDefaults,
    mode: "onSubmit",
  });
  const t = useTranslations("Forms");
  const tp = useTranslations("Forms.placeholders");
  const { control, formState: { errors }, handleSubmit: onSubmit } = methods;

  return (
    <FormProvider {...methods}>
      <Card>
        <CardContent>
          <form id="create-form" onSubmit={onSubmit(onCreate)}>
            <FieldGroup className="grid gap-6 sm:grid-cols-2">
              <Field data-invalid={!!errors.email}>
                <FieldLabel>{t("labels.emailAddress")}</FieldLabel>
                <FieldContent>
                  <Controller
                    name="email"
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        type="email"
                        placeholder={tp("emailPlaceholder")}
                      />
                    )}
                  />
                  {errors.email && (
                    <FieldError errors={[errors.email]} />
                  )}
                </FieldContent>
              </Field>
              <IntermediaryFormFields />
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
            {isCreating ? t("actions.addingIntermediary") : t("actions.addIntermediary")}
          </Button>
        </CardFooter>
      </Card>
    </FormProvider>
  );
}
