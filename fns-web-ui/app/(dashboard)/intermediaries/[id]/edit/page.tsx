"use client";

import { useParams, useRouter } from "next/navigation";
import { useTransition } from "react";
import { toast } from "sonner";
import { useTranslations } from "next-intl";
import {
  useGetIntermediaryByIdQuery,
  useUpdateIntermediaryMutation,
} from "@/store/slices/intermediaries";
import { ROUTES } from "@/lib/constants/routes";
import type { IntermediaryUpdate } from "@/app/(dashboard)/intermediaries/components/schema";
import { NoContent } from "@/components/shared/no-content";
import { FormSkeleton } from "@/components/shared/skeletons/form-skeleton";
import { FormPageLayout } from "@/components/shared/form-page-layout";
import { Building2 } from "lucide-react";
import { IntermediaryEditForm } from "@/app/(dashboard)/intermediaries/components/forms/intermediary-edit-form";

export default function EditIntermediaryPage() {
  const t = useTranslations("Pages.intermediary");
  const params = useParams();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const id = Number(params.id);

  const { data: intermediary, isLoading } = useGetIntermediaryByIdQuery(id, {
    skip: !id || Number.isNaN(id),
  });
  const [updateIntermediary, { isLoading: isUpdating }] =
    useUpdateIntermediaryMutation();

  const handleUpdate = async (data: IntermediaryUpdate): Promise<void> => {
    try {
      const { supplierCount: _supplierCount, ...payload } = data;
      await updateIntermediary({ ...payload, id }).unwrap();
      toast.success(t("updateSuccess"));
      startTransition(() => router.push(ROUTES.INTERMEDIARIES.LIST));
    } catch {}
  };

  if (isLoading) return <FormSkeleton />;
  if (!intermediary)
    return (
      <NoContent
        icon={Building2}
        title={t("notFoundTitle")}
        description={t("notFoundDescription")}
      />
    );

  return (
    <FormPageLayout title={t("update")} backHref={ROUTES.INTERMEDIARIES.LIST}>
      <IntermediaryEditForm
        key={intermediary.id}
        initialData={intermediary}
        onUpdate={handleUpdate}
        isUpdating={isUpdating || isPending}
      />
    </FormPageLayout>
  );
}
