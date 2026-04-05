"use client";

import { useTranslations } from "next-intl";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { toast } from "sonner";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Loader2 } from "lucide-react";
import {
  ContainerFormSchema,
  containerEditDefaults,
  type ContainerForm,
} from "../../../exercise-management/components/schema";
import type { ContainerList } from "@/store/slices/containers/types";
import { FieldGroup } from "@/components/ui/field";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { ContainerFormFields } from "./container-form-fields";
import { ManifestUploadField } from "../../../exercise-management/components/manifest/manifest-upload-field";
import { EMPTY_READY } from "@/types/async-data";

export function ContainerEditForm({
  initialData,
  onUpdate,
  isUpdating = false,
}: {
  initialData: ContainerList;
  onUpdate: (data: ContainerForm) => Promise<void>;
  isUpdating?: boolean;
}) {
  const methods = useForm<ContainerForm>({
    resolver: zodResolver(ContainerFormSchema),
    defaultValues: containerEditDefaults(initialData),
    mode: "onSubmit",
  });
  const t = useTranslations("Forms.actions");
  const { control, formState: { errors, isDirty }, handleSubmit: onSubmit } = methods;

  return (
    <FormProvider {...methods}>
      <Card>
        <CardContent>
          <form id="edit-form" onSubmit={onSubmit(onUpdate)}>
            <FieldGroup className="grid gap-6 sm:grid-cols-2">
              <ContainerFormFields
                isEditMode
                suppliers={EMPTY_READY}
                sellerLocations={EMPTY_READY}
                commitments={EMPTY_READY}
              />
              <Controller
                control={control}
                name="manifestFile"
                render={({ field }) => (
                  <ManifestUploadField
                    value={field.value ?? null}
                    onChange={field.onChange}
                    disabled={isUpdating}
                    onValidationError={(msg) => toast.error(msg)}
                    error={errors.manifestFile?.message}
                    existingFileName={initialData.manifestFileName ?? undefined}
                  />
                )}
              />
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
            {isUpdating ? t("saving") : t("save")}
          </Button>
        </CardFooter>
      </Card>
    </FormProvider>
  );
}
