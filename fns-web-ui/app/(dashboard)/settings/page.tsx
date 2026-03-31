"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormPageLayout } from "@/components/shared/form-page-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useTranslations } from "next-intl";
import {
  Field,
  FieldContent,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import {
  useGetSellerCapacityQuery,
  useUpdateSellerCapacityMutation,
} from "@/store/slices/seller-settings";
import { FormSkeleton } from "@/components/shared/skeletons/form-skeleton";
import { capacitySchema, type CapacityFormData } from "./components/schema";

export default function SettingsPage() {
  const t = useTranslations("Pages.settings");
  const [isPending, startTransition] = useTransition();
  const { data: capacity, isLoading } = useGetSellerCapacityQuery();
  const [updateCapacity, { isLoading: isUpdating }] =
    useUpdateSellerCapacityMutation();

  const form = useForm<CapacityFormData>({
    resolver: zodResolver(capacitySchema),
    defaultValues: {
      limit: capacity?.limit ?? 5,
    },
    values: capacity ? { limit: capacity.limit } : undefined,
  });

  const { register, formState: { errors }, handleSubmit } = form;

  const onSubmit = (data: CapacityFormData) => {
    const used = capacity?.used ?? 0;
    if (data.limit < used) {
      toast.error(t("capacityTooLow"));
      return;
    }
    startTransition(async () => {
      try {
        await updateCapacity({ total: data.limit }).unwrap();
        toast.success(t("capacityUpdated"));
      } catch {}
    });
  };

  if (isLoading && !capacity) return <FormSkeleton />;

  return (
    <FormPageLayout
      title={t("title")}
      description={t("description")}
    >
      <Card>
        <CardHeader>
          <CardTitle>{t("capacityTitle")}</CardTitle>
          <CardDescription>
            {t("capacityDescription", {
              used: capacity?.used ?? 0,
              limit: capacity?.limit ?? 0,
              date: capacity?.resetsOn ?? "—",
            })}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            <FieldGroup className="space-y-6">
            <Field data-invalid={!!errors.limit}>
              <FieldLabel>{t("maxCapacityLabel")}</FieldLabel>
              <FieldContent>
                <Input
                  {...register("limit", { valueAsNumber: true })}
                  type="number"
                  min={capacity?.used ?? 0}
                  step={1}
                  placeholder="10"
                />
              </FieldContent>
              {errors.limit && <FieldError errors={[errors.limit]} />}
            </Field>
            <Button type="submit" disabled={isUpdating || isPending}>
              {isUpdating || isPending ? (
                <Loader2 className="mr-2 size-4 animate-spin" />
              ) : null}
              {isUpdating || isPending ? t("saving") : t("save")}
            </Button>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </FormPageLayout>
  );
}
