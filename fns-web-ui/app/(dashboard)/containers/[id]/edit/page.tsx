"use client";

import { useParams, useRouter } from "next/navigation";
import { useTransition } from "react";
import { toast } from "sonner";
import { useTranslations } from "next-intl";
import {
  useGetContainerByIdQuery,
  useUpdateContainerMutation,
} from "@/store/slices/containers";
import { ROUTES } from "@/lib/constants/routes";
import {
  toContainerUpdateRequest,
  type ContainerForm,
} from "@/app/(dashboard)/containers/components/schema";
import { NoContent } from "@/components/shared/no-content";
import { FormSkeleton } from "@/components/shared/skeletons/form-skeleton";
import { FormPageLayout } from "@/components/shared/form-page-layout";
import { Package } from "lucide-react";
import { ContainerEditForm } from "@/app/(dashboard)/containers/components/forms/container-edit-form";

export default function EditContainerPage() {
  const t = useTranslations("Pages.containers");
  const params = useParams();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const id = Number(params.id);

  const { data: container, isLoading } = useGetContainerByIdQuery(id, {
    skip: !id || Number.isNaN(id),
  });
  const [updateContainer, { isLoading: isUpdating }] =
    useUpdateContainerMutation();

  const handleUpdate = async (data: ContainerForm): Promise<void> => {
    try {
      const result = await updateContainer({
        request: toContainerUpdateRequest(id, data),
        manifestFile: data.manifestFile ?? undefined,
      }).unwrap();

      if (!result.succeeded) {
        toast.error(result.messages?.[0] ?? t("updateFailed"));
        return;
      }

      toast.success(t("updateSuccess"));
      startTransition(() => router.push(ROUTES.CONTAINERS.LIST));
    } catch {
      toast.error(t("updateFailed"));
    }
  };

  if (isLoading) return <FormSkeleton />;
  if (!container)
    return (
      <NoContent
        icon={Package}
        title={t("notFoundTitle")}
        description={t("notFoundDescription")}
      />
    );

  return (
    <FormPageLayout title={t("update")} backHref={ROUTES.CONTAINERS.LIST}>
      <ContainerEditForm
        key={container.id}
        initialData={container}
        onUpdate={handleUpdate}
        isUpdating={isUpdating || isPending}
      />
    </FormPageLayout>
  );
}
