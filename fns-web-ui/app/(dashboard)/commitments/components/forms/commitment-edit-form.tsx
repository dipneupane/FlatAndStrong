"use client";

import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Loader2 } from "lucide-react";
import {
  CommitmentFormSchema,
  commitmentEditDefaults,
  type CommitmentForm,
} from "../schema";
import { FieldGroup } from "@/components/ui/field";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { CommitmentFormFields } from "./commitment-form-fields";
import { EMPTY_READY, readyItems } from "@/types/async-data";
import type { CommitmentDetail } from "@/store/slices/commitments/types";
import type { SellerList } from "@/store/slices/seller-locations/types";

export function CommitmentEditForm({
  initialData,
  sellerLocations,
  onUpdate,
  isUpdating = false,
}: {
  initialData: CommitmentDetail;
  sellerLocations: SellerList[];
  onUpdate: (data: CommitmentForm) => Promise<void>;
  isUpdating?: boolean;
}) {
  const methods = useForm<CommitmentForm>({
    resolver: zodResolver(CommitmentFormSchema),
    defaultValues: commitmentEditDefaults(initialData, [], sellerLocations),
    mode: "onSubmit",
  });
  const t = useTranslations("Forms.actions");
  const { handleSubmit: onSubmit } = methods;

  return (
    <FormProvider {...methods}>
      <Card>
        <CardContent>
          <form id="edit-commitment-form" onSubmit={onSubmit(onUpdate)}>
            <FieldGroup className="grid gap-6 sm:grid-cols-2">
              <CommitmentFormFields
                disableSupplier
                showReadOnlySupplier
                suppliers={EMPTY_READY}
                sellerLocations={readyItems(sellerLocations)}
              />
            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter className="flex justify-end border-t">
          <Button
            type="submit"
            form="edit-commitment-form"
            disabled={isUpdating}
          >
            {isUpdating ? (
              <Loader2 className="mr-1.5 h-4 w-4 animate-spin" />
            ) : (
              <CheckCircle2 className="mr-1.5 h-4 w-4" />
            )}
            {isUpdating ? t("saving") : t("saveChanges")}
          </Button>
        </CardFooter>
      </Card>
    </FormProvider>
  );
}
