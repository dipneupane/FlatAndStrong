"use client";

import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Loader2 } from "lucide-react";
import {
  SellerLocationFormSchema,
  sellerLocationEditDefaults,
  type SellerLocationForm,
  type SellerLocationUpdate,
} from "../schema";
import type { SellerLocationDetail } from "@/store/slices/seller-locations/types";
import { FieldGroup } from "@/components/ui/field";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { SellerLocationFormFields } from "./seller-location-form-fields";

export function SellerLocationEditForm({
  initialData,
  onUpdate,
  isUpdating = false,
}: {
  initialData: SellerLocationDetail;
  onUpdate: (data: SellerLocationUpdate) => Promise<void>;
  isUpdating?: boolean;
}) {
  const methods = useForm<SellerLocationForm>({
    resolver: zodResolver(SellerLocationFormSchema),
    defaultValues: sellerLocationEditDefaults(initialData),
    mode: "onSubmit",
  });
  const t = useTranslations("Forms.actions");
  const { formState: { isDirty } } = methods;

  const handleUpdate = async (data: SellerLocationForm) => {
    const updateData: SellerLocationUpdate = {
      capacityLimit: data.capacityLimit,
      note: data.note ?? "",
    };
    await onUpdate(updateData);
  };

  return (
    <FormProvider {...methods}>
      <Card>
        <CardContent>
          <form id="edit-form" onSubmit={methods.handleSubmit(handleUpdate)}>
            <FieldGroup className="grid gap-6 sm:grid-cols-2">
              <SellerLocationFormFields />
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
              <Loader2 className="mr-1.5 size-4 animate-spin" />
            ) : (
              <CheckCircle2 className="mr-1.5 size-4" />
            )}
            {isUpdating ? t("saving") : t("save")}
          </Button>
        </CardFooter>
      </Card>
    </FormProvider>
  );
}
