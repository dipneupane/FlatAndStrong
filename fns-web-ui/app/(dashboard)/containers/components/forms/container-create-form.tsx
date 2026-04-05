"use client";

import { useTranslations } from "next-intl";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { toast } from "sonner";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Loader2 } from "lucide-react";
import {
  ContainerFormSchema,
  containerFormDefaults,
  type ContainerForm,
} from "../../../exercise-management/components/schema";
import { FieldGroup } from "@/components/ui/field";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { ContainerFormFields } from "./container-form-fields";
import { ManifestUploadField } from "../../../exercise-management/components/manifest/manifest-upload-field";
import { useContainerFormData } from "../../../exercise-management/components/hooks/use-container-form-data";

export function ContainerCreateForm({
  onCreate,
  isCreating = false,
}: {
  onCreate: (data: ContainerForm) => Promise<void>;
  isCreating?: boolean;
}) {
  const { suppliers, sellerLocations, commitments } = useContainerFormData();

  const methods = useForm<ContainerForm>({
    resolver: zodResolver(ContainerFormSchema),
    defaultValues: containerFormDefaults,
    mode: "onSubmit",
  });
  const t = useTranslations("Forms.actions");
  const { control, formState: { errors }, handleSubmit: onSubmit } = methods;

  return (
    <FormProvider {...methods}>
      <Card>
        <CardContent>
          <form id="create-form" onSubmit={onSubmit(onCreate)}>
            <FieldGroup className="grid gap-6 sm:grid-cols-2">
              <ContainerFormFields
                suppliers={suppliers}
                sellerLocations={sellerLocations}
                commitments={commitments}
              />
              <Controller
                control={control}
                name="manifestFile"
                render={({ field }) => (
                  <ManifestUploadField
                    value={field.value ?? null}
                    onChange={field.onChange}
                    disabled={isCreating}
                    onValidationError={(msg) => toast.error(msg)}
                    error={errors.manifestFile?.message}
                  />
                )}
              />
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
            {isCreating ? t("addingContainer") : t("addContainer")}
          </Button>
        </CardFooter>
      </Card>
    </FormProvider>
  );
}
