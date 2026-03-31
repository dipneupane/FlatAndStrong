"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useTranslations } from "next-intl";
import { useCreateCommitmentMutation } from "@/store/slices/commitments";
import { ROUTES } from "@/lib/constants/routes";
import { toCommitmentCreateRequest, type CommitmentForm } from "../components/schema";
import { FormPageLayout } from "@/components/shared/form-page-layout";
import { CommitmentCreateForm } from "../components/forms/commitment-create-form";

export function CommitmentCreate() {
  const t = useTranslations("Pages.commitments");
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [createCommitment, { isLoading: isCreating }] =
    useCreateCommitmentMutation();

  const handleCreate = async (data: CommitmentForm): Promise<void> => {
    try {
      const result = await createCommitment(toCommitmentCreateRequest(data)).unwrap();
      if (result.succeeded) {
        toast.success(t("createdSuccess"));
        startTransition(() => router.push(ROUTES.COMMITMENTS.LIST));
      } else {
        toast.error(result.messages?.[0] ?? t("createFailed"));
      }
    } catch {}
  };

  return (
    <FormPageLayout
      title={t("create")}
      description={t("createDescription")}
      backHref={ROUTES.COMMITMENTS.LIST}
    >
      <CommitmentCreateForm
        onCreate={handleCreate}
        isCreating={isCreating || isPending}
      />
    </FormPageLayout>
  );
}
