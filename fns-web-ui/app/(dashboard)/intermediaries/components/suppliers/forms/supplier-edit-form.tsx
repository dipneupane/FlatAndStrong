"use client";

import { useTranslations } from "next-intl";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Field,
  FieldContent,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  SupplierUpdateSchema,
  supplierEditDefaults,
  type SupplierUpdateForm,
} from "@/app/(dashboard)/suppliers/components/schema";
import type { SupplierList } from "@/store/slices/suppliers/types";
import { SupplierFormFields } from "./supplier-form-fields";

export function SupplierEditForm({
  initialData,
  onUpdate,
  isUpdating = false,
}: {
  initialData: SupplierList;
  onUpdate: (data: SupplierUpdateForm) => Promise<void>;
  isUpdating?: boolean;
}) {
  const methods = useForm<SupplierUpdateForm>({
    resolver: zodResolver(SupplierUpdateSchema),
    defaultValues: supplierEditDefaults(initialData),
    mode: "onSubmit",
  });

  const t = useTranslations("Forms");
  const { control, formState: { errors, isDirty }, handleSubmit: onSubmit } = methods;

  return (
    <FormProvider {...methods}>
      <Card>
        <CardContent>
          <form id="edit-form" onSubmit={onSubmit(onUpdate)}>
            <FieldGroup className="grid gap-6 sm:grid-cols-2">
              <Field data-invalid={!!errors.name}>
                <FieldLabel>{t("labels.name")}</FieldLabel>
                <FieldContent>
                  <Controller
                    name="name"
                    control={control}
                    render={({ field }) => <Input {...field} />}
                  />
                  {errors.name && <FieldError errors={[errors.name]} />}
                </FieldContent>
              </Field>

              <Field>
                <FieldLabel>{t("labels.email")}</FieldLabel>
                <FieldContent>
                  <Input
                    value={initialData.emailAddress ?? ""}
                    readOnly
                    className="bg-muted"
                  />
                </FieldContent>
              </Field>

              <Field>
                <FieldLabel>{t("labels.depositsEnabled")}</FieldLabel>
                <FieldContent>
                  <Checkbox
                    checked={initialData.depositsEnabled}
                    disabled
                    className="opacity-100"
                  />
                </FieldContent>
              </Field>

              <SupplierFormFields hideEmail />
            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter className="flex justify-end border-t">
          <Button type="submit" form="edit-form" disabled={isUpdating || !isDirty}>
            {isUpdating ? (
              <Loader2 className="mr-1.5 size-4 animate-spin" />
            ) : (
              <CheckCircle2 className="mr-1.5 size-4" />
            )}
            {isUpdating ? t("actions.saving") : t("actions.save")}
          </Button>
        </CardFooter>
      </Card>
    </FormProvider>
  );
}

