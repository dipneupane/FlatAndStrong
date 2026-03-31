"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useTranslations } from "next-intl";
import { useCreateContainerMutation } from "@/store/slices/containers";
import { ROUTES } from "@/lib/constants/routes";
import {
  toContainerCreateRequest,
  type ContainerForm,
} from "@/app/(dashboard)/containers/components/schema";
import { FormPageLayout } from "@/components/shared/form-page-layout";
import { ContainerCreateForm } from "@/app/(dashboard)/containers/components/forms/container-create-form";

export default function CreateContainerPage() {
  const t = useTranslations("Pages.containers");
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [createContainer, { isLoading: isCreating }] =
    useCreateContainerMutation();

  const handleCreate = async (data: ContainerForm): Promise<void> => {
    try {
      const result = await createContainer({
        request: toContainerCreateRequest(data),
        manifestFile: data.manifestFile ?? undefined,
      }).unwrap();

      if (!result.succeeded) {
        toast.error(result.messages?.[0] ?? t("addFailed"));
        return;
      }

      toast.success(t("addedSuccess"));
      startTransition(() => router.push(ROUTES.CONTAINERS.LIST));
    } catch {
      toast.error(t("addFailed"));
    }
  };

  return (
    <FormPageLayout title={t("create")} backHref={ROUTES.CONTAINERS.LIST}>
      <ContainerCreateForm
        onCreate={handleCreate}
        isCreating={isCreating || isPending}
      />
    </FormPageLayout>
  );
}
