"use client";

import { useTranslations } from "next-intl";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import {
  Field,
  FieldContent,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  SupplierFormSchema,
  supplierFormDefaults,
  type SupplierForm,
} from "@/app/(dashboard)/suppliers/components/schema";
import { SupplierFormFields } from "./supplier-form-fields";

export function SupplierCreateForm({
  onCreate,
  isCreating = false,
}: {
  onCreate: (data: SupplierForm) => Promise<void>;
  isCreating?: boolean;
}) {
  const methods = useForm<SupplierForm>({
    resolver: zodResolver(SupplierFormSchema),
    defaultValues: supplierFormDefaults,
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
              <Field data-invalid={!!errors.name}>
                <FieldLabel>{t("labels.name")}</FieldLabel>
                <FieldContent>
                  <Controller
                    name="name"
                    control={control}
                    render={({ field }) => (
                      <Input {...field} placeholder={tp("supplierName")} />
                    )}
                  />
                  {errors.name && <FieldError errors={[errors.name]} />}
                </FieldContent>
              </Field>
              <SupplierFormFields />
            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter className="flex justify-end border-t">
          <Button type="submit" form="create-form" disabled={isCreating}>
            {isCreating ? (
              <Loader2 className="mr-1.5 size-4 animate-spin" />
            ) : (
              <CheckCircle2 className="mr-1.5 size-4" />
            )}
            {isCreating ? t("actions.addingSupplier") : t("actions.addSupplier")}
          </Button>
        </CardFooter>
      </Card>
    </FormProvider>
  );
}
