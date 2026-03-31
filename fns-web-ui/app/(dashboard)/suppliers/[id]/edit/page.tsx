"use client";

import { useEffect, useTransition } from "react";
import { useTranslations } from "next-intl";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import { ShieldX, UserX } from "lucide-react";
import { useAuth } from "@/components/providers/auth-provider";
import { FormPageLayout } from "@/components/shared/form-page-layout";
import { FormSkeleton } from "@/components/shared/skeletons/form-skeleton";
import { NoContent } from "@/components/shared/no-content";
import { PageHeader } from "@/components/shared/page-header";
import { SupplierEditForm } from "@/app/(dashboard)/intermediaries/components/suppliers/forms/supplier-edit-form";
import type { SupplierUpdateForm } from "@/app/(dashboard)/suppliers/components/schema";
import { ROUTES } from "@/lib/constants/routes";
import { UserRole } from "@/lib/constants/role-permission-constant";
import {
  useGetSuppliersQuery,
  useUpdateSupplierMutation,
} from "@/store/slices/suppliers";

export default function EditSupplierPage() {
  const t = useTranslations("Pages.supplier");
  const tUnauth = useTranslations("Unauthorized");
  const params = useParams();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const supplierId = Number(params.id);
  const { role } = useAuth();

  const { data: suppliers = [], isLoading } = useGetSuppliersQuery(undefined, {
    skip: !supplierId || Number.isNaN(supplierId) || role !== UserRole.INTERMEDIARY,
  });
  const supplier = suppliers.find((s) => s.id === supplierId);

  const [updateSupplier, { isLoading: isUpdating }] =
    useUpdateSupplierMutation();

  useEffect(() => {
    if (role != null && role !== UserRole.INTERMEDIARY) {
      router.replace(ROUTES.HOME);
    }
  }, [role, router]);

  const handleUpdate = async (data: SupplierUpdateForm): Promise<void> => {
    try {
      await updateSupplier(data).unwrap();
      toast.success(t("updateSuccess"));
      startTransition(() => router.push(ROUTES.SUPPLIERS.LIST));
    } catch {}
  };

  if (role != null && role !== UserRole.INTERMEDIARY) {
    return (
      <>
        <PageHeader title={t("update")} backHref={ROUTES.SUPPLIERS.LIST} />
        <NoContent
          icon={ShieldX}
          title={tUnauth("title")}
          description={tUnauth("noPermissionDescription")}
        />
      </>
    );
  }

  if (isLoading) return <FormSkeleton />;
  if (!supplier)
    return (
      <NoContent
        icon={UserX}
        title={t("notFoundTitle")}
        description={t("notFoundDescription")}
      />
    );

  return (
    <FormPageLayout title={t("update")} backHref={ROUTES.SUPPLIERS.LIST}>
      <SupplierEditForm
        key={supplier.id}
        initialData={supplier}
        onUpdate={handleUpdate}
        isUpdating={isUpdating || isPending}
      />
    </FormPageLayout>
  );
}
