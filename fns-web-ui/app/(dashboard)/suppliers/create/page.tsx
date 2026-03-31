"use client";

import { useEffect, useTransition } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ShieldX } from "lucide-react";
import { useAuth } from "@/components/providers/auth-provider";
import { FormPageLayout } from "@/components/shared/form-page-layout";
import { NoContent } from "@/components/shared/no-content";
import { PageHeader } from "@/components/shared/page-header";
import { SupplierCreateForm } from "@/app/(dashboard)/intermediaries/components/suppliers/forms/supplier-create-form";
import type { SupplierForm } from "@/app/(dashboard)/suppliers/components/schema";
import { ROUTES } from "@/lib/constants/routes";
import { UserRole } from "@/lib/constants/role-permission-constant";
import { useCreateSupplierMutation } from "@/store/slices/suppliers";
import type { CreateSupplierRequest } from "@/store/slices/suppliers/types";

function toCreateRequest(form: SupplierForm): CreateSupplierRequest {
  return {
    email: form.email,
    name: form.name,
    scRate: form.scRate,
    icRate: form.icRate,
    snRate: form.snRate,
  };
}

export default function CreateSupplierPage() {
  const t = useTranslations("Pages.supplier");
  const tUnauth = useTranslations("Unauthorized");
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const { role } = useAuth();

  const [createSupplier, { isLoading: isCreating }] =
    useCreateSupplierMutation();

  useEffect(() => {
    if (role != null && role !== UserRole.INTERMEDIARY) {
      router.replace(ROUTES.HOME);
    }
  }, [role, router]);

  const handleCreate = async (data: SupplierForm): Promise<void> => {
    try {
      await createSupplier(toCreateRequest(data)).unwrap();
      toast.success(t("addedSuccess"));
      startTransition(() => router.push(ROUTES.SUPPLIERS.LIST));
    } catch {}
  };

  if (role != null && role !== UserRole.INTERMEDIARY) {
    return (
      <>
        <PageHeader title={t("create")} backHref={ROUTES.SUPPLIERS.LIST} />
        <NoContent
          icon={ShieldX}
          title={tUnauth("title")}
          description={tUnauth("noPermissionDescription")}
        />
      </>
    );
  }

  return (
    <FormPageLayout title={t("create")} backHref={ROUTES.SUPPLIERS.LIST}>
      <SupplierCreateForm
        onCreate={handleCreate}
        isCreating={isCreating || isPending}
      />
    </FormPageLayout>
  );
}
