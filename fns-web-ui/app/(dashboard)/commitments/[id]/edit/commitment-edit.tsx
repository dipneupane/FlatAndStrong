"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { toast } from "sonner";
import { useTranslations } from "next-intl";
import {
  useGetCommitmentByIdQuery,
  useUpdateCommitmentMutation,
} from "@/store/slices/commitments";
import { useGetSellerLocationsQuery } from "@/store/slices/seller-locations";
import { ROUTES } from "@/lib/constants/routes";
import { toCommitmentUpdateRequest, type CommitmentForm } from "../../components/schema";
import { NoContent } from "@/components/shared/no-content";
import { FormSkeleton } from "@/components/shared/skeletons/form-skeleton";
import { FormPageLayout } from "@/components/shared/form-page-layout";
import { CalendarCheck } from "lucide-react";
import { CommitmentEditForm } from "../../components/forms/commitment-edit-form";

export function CommitmentEdit({ id }: { id: string }) {
  const t = useTranslations("Pages.commitments");
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const commitmentId = Number(id);

  const { data: commitment, isLoading } = useGetCommitmentByIdQuery(commitmentId, {
    skip: !commitmentId || Number.isNaN(commitmentId),
  });
  const { data: sellerLocations = [], isLoading: isLocationsLoading } =
    useGetSellerLocationsQuery();
  const [updateCommitment, { isLoading: isUpdating }] =
    useUpdateCommitmentMutation();

  const handleUpdate = async (data: CommitmentForm): Promise<void> => {
    try {
      await updateCommitment(toCommitmentUpdateRequest(commitmentId, data)).unwrap();
      toast.success(t("updatedSuccess"));
      startTransition(() => router.push(ROUTES.COMMITMENTS.LIST));
    } catch {}
  };

  if (isLoading || isLocationsLoading) return <FormSkeleton />;
  if (!commitment)
    return (
      <NoContent
        icon={CalendarCheck}
        title={t("notFoundTitle")}
        description={t("notFoundDescription")}
      />
    );

  return (
    <FormPageLayout
      title={t("update")}
      backHref={ROUTES.COMMITMENTS.LIST}
    >
      <CommitmentEditForm
        key={commitment.id}
        initialData={commitment}
        sellerLocations={sellerLocations}
        onUpdate={handleUpdate}
        isUpdating={isUpdating || isPending}
      />
    </FormPageLayout>
  );
}
