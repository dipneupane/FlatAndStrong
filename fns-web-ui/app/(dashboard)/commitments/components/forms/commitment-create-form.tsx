"use client";

import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Loader2 } from "lucide-react";
import {
  CommitmentFormSchema,
  commitmentFormDefaults,
  type CommitmentForm,
} from "../schema";
import { FieldGroup } from "@/components/ui/field";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { CommitmentFormFields } from "./commitment-form-fields";
import { useCommitmentFormData } from "../hooks/use-commitment-form-data";

export function CommitmentCreateForm({
  onCreate,
  isCreating = false,
}: {
  onCreate: (data: CommitmentForm) => Promise<void>;
  isCreating?: boolean;
}) {
  const { suppliers, sellerLocations } = useCommitmentFormData();

  const methods = useForm<CommitmentForm>({
    resolver: zodResolver(CommitmentFormSchema),
    defaultValues: commitmentFormDefaults,
    mode: "onSubmit",
  });
  const t = useTranslations("Forms.actions");
  const { handleSubmit: onSubmit } = methods;

  return (
    <FormProvider {...methods}>
      <Card>
        <CardContent>
          <form id="create-commitment-form" onSubmit={onSubmit(onCreate)}>
            <FieldGroup className="grid gap-6 sm:grid-cols-2">
              <CommitmentFormFields
                suppliers={suppliers}
                sellerLocations={sellerLocations}
              />
            </FieldGroup>
          </form>
        </CardContent>
        <CardFooter className="flex justify-end border-t">
          <Button
            type="submit"
            form="create-commitment-form"
            disabled={isCreating}
          >
            {isCreating ? (
              <Loader2 className="mr-1.5 h-4 w-4 animate-spin" />
            ) : (
              <CheckCircle2 className="mr-1.5 h-4 w-4" />
            )}
            {isCreating ? t("creatingCommitment") : t("createCommitment")}
          </Button>
        </CardFooter>
      </Card>
    </FormProvider>
  );
}
