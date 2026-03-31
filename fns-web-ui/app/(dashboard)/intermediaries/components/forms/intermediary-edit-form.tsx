"use client";

import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Loader2 } from "lucide-react";
import {
  IntermediaryUpdateSchema,
  intermediaryEditDefaults,
  type IntermediaryUpdate,
} from "../schema";
import type { IntermediaryDetail } from "@/store/slices/intermediaries/types";
import {
  Field,
  FieldContent,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { IntermediaryFormFields } from "./intermediary-form-fields";

export function IntermediaryEditForm({
  initialData,
  onUpdate,
  isUpdating = false,
}: {
  initialData: IntermediaryDetail;
  onUpdate: (data: IntermediaryUpdate) => Promise<void>;
  isUpdating?: boolean;
}) {
  const methods = useForm<IntermediaryUpdate>({
    resolver: zodResolver(IntermediaryUpdateSchema),
    defaultValues: intermediaryEditDefaults(initialData),
    mode: "onSubmit",
  });
  const t = useTranslations("Forms");
  const { formState: { isDirty }, handleSubmit: onSubmit } = methods;

  return (
    <FormProvider {...methods}>
      <Card>
        <CardContent>
          <form id="edit-form" onSubmit={onSubmit(onUpdate)}>
            <FieldGroup className="grid gap-6 sm:grid-cols-2">
              <Field>
                <FieldLabel>{t("labels.email")}</FieldLabel>
                <FieldContent>
                  <Input
                    value={initialData.emailAddress ?? ""}
                    disabled
                    className="bg-muted"
                  />
                </FieldContent>
              </Field>
              <Field>
                <FieldLabel>{t("labels.role")}</FieldLabel>
                <FieldContent>
                  <Input
                    value={initialData.role ?? ""}
                    disabled
                    className="bg-muted"
                  />
                </FieldContent>
              </Field>
              <IntermediaryFormFields />
            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter className="flex justify-end border-t">
          <Button
            type="submit"
            form="edit-form"
            disabled={isUpdating || !isDirty}
          >
            {isUpdating ? (
              <Loader2 className="mr-1.5 h-4 w-4 animate-spin" />
            ) : (
              <CheckCircle2 className="mr-1.5 h-4 w-4" />
            )}
            {isUpdating ? t("actions.saving") : t("actions.save")}
          </Button>
        </CardFooter>
      </Card>
    </FormProvider>
  );
}
