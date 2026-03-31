"use client";

import { useParams, useRouter } from "next/navigation";
import { useTransition } from "react";
import { toast } from "sonner";
import { useTranslations } from "next-intl";
import {
  useGetSellerLocationByUserIdQuery,
  useUpdateSellerLocationMutation,
} from "@/store/slices/seller-locations";
import { ROUTES } from "@/lib/constants/routes";
import type { SellerLocationUpdate } from "@/app/(dashboard)/seller-locations/components/schema";
import { NoContent } from "@/components/shared/no-content";
import { FormSkeleton } from "@/components/shared/skeletons/form-skeleton";
import { FormPageLayout } from "@/components/shared/form-page-layout";
import { MapPin } from "lucide-react";
import { SellerLocationEditForm } from "@/app/(dashboard)/seller-locations/components/forms/seller-location-edit-form";

export default function EditSellerLocationPage() {
  const t = useTranslations("Pages.sellerLocation");
  const params = useParams();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const userId = Number(params.id);

  const { data: location, isLoading } = useGetSellerLocationByUserIdQuery(userId, {
    skip: !userId || Number.isNaN(userId),
  });
  const [updateSellerLocation, { isLoading: isUpdating }] =
    useUpdateSellerLocationMutation();

  const handleUpdate = async (data: SellerLocationUpdate): Promise<void> => {
    if (!location) return;
    try {
      await updateSellerLocation({
        userId: location.userId,
        capacityLimit: data.capacityLimit,
        note: data.note ?? "",
      }).unwrap();
      toast.success(t("updatedSuccess"));
      startTransition(() => router.push(ROUTES.SELLER_LOCATIONS.LIST));
    } catch {}
  };

  if (isLoading) return <FormSkeleton />;
  if (!location)
    return (
      <NoContent
        icon={MapPin}
        title={t("notFoundTitle")}
        description={t("notFoundDescription")}
      />
    );

  return (
    <FormPageLayout
      title={t("update")}
      backHref={ROUTES.SELLER_LOCATIONS.LIST}
    >
      <SellerLocationEditForm
        key={location.userId}
        initialData={location}
        onUpdate={handleUpdate}
        isUpdating={isUpdating || isPending}
      />
    </FormPageLayout>
  );
}
