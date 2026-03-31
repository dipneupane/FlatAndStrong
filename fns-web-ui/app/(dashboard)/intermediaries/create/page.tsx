"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useTranslations } from "next-intl";
import { useCreateIntermediaryMutation } from "@/store/slices/intermediaries";
import type { IntermediaryCreateRequest } from "@/store/slices/intermediaries/types";
import { ROUTES } from "@/lib/constants/routes";
import type { IntermediaryForm } from "@/app/(dashboard)/intermediaries/components/schema";
import { FormPageLayout } from "@/components/shared/form-page-layout";
import { IntermediaryCreateForm } from "@/app/(dashboard)/intermediaries/components/forms/intermediary-create-form";

function toCreateRequest(form: IntermediaryForm): IntermediaryCreateRequest {
  return {
    email: form.email,
    contactName: form.contactName,
    companyName: form.companyName,
    preferredContact: form.preferredContact,
    phoneNumber: form.phoneNumber ?? "",
    status: form.status,
    country: form.country,
    address: form.address,
    note: form.note,
    depositsEnabled: form.depositsEnabled,
  };
}

export default function CreateIntermediaryPage() {
  const t = useTranslations("Pages.intermediary");
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [createIntermediary, { isLoading: isCreating }] =
    useCreateIntermediaryMutation();

  const handleCreate = async (data: IntermediaryForm): Promise<void> => {
    try {
      await createIntermediary(toCreateRequest(data)).unwrap();
      toast.success(t("addedSuccess"));
      startTransition(() => router.push(ROUTES.INTERMEDIARIES.LIST));
    } catch {}
  };

  return (
    <FormPageLayout title={t("create")} backHref={ROUTES.INTERMEDIARIES.LIST}>
      <IntermediaryCreateForm onCreate={handleCreate} isCreating={isCreating || isPending} />
    </FormPageLayout>
  );
}
