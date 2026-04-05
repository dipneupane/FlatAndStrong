"use client";

import { useTranslations } from "next-intl";
import { Controller, useFormContext, useWatch } from "react-hook-form";
import {
  Field,
  FieldContent,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";
import { Loader2 } from "lucide-react";
import { CommitmentOverviewCard } from "@/components/shared/commitment-overview";
import { FieldSkeleton } from "@/components/shared/skeletons/field-skeleton";
import type { ContainerForm } from "../../../exercise-management/components/schema";
import type { AsyncItems } from "@/types/async-data";
import type { SupplierList } from "@/store/slices/suppliers/types";
import type { SellerList } from "@/store/slices/seller-locations/types";
import type { CommitmentList } from "@/store/slices/commitments/types";
import { formatSellerLocation } from "@/lib/utils/format";

export interface ContainerFormFieldsProps {
  isEditMode?: boolean;
  suppliers: AsyncItems<SupplierList>;
  sellerLocations: AsyncItems<SellerList>;
  commitments: AsyncItems<CommitmentList>;
}

export function ContainerFormFields({
  isEditMode = false,
  suppliers,
  sellerLocations,
  commitments,
}: ContainerFormFieldsProps) {
  const t = useTranslations("Forms.labels");
  const tp = useTranslations("Forms.placeholders");
  const ts = useTranslations("Forms.select");
  const { control, setValue, formState: { errors } } = useFormContext<ContainerForm>();

  const selectedCommitmentId = useWatch({ control, name: "commitmentId" }) ?? null;
  const supplierName = useWatch({ control, name: "supplierName" });
  const intermediaryName = useWatch({ control, name: "intermediaryName" });
  const sellerLocationName = useWatch({ control, name: "sellerLocationName" });

  const isCommitmentLinked = selectedCommitmentId != null;
  const linkedCommitment = isCommitmentLinked
    ? commitments.items.find((c) => c.id === selectedCommitmentId) ?? null
    : null;

  const isInitialLoad =
    suppliers.status === "loading" || sellerLocations.status === "loading";

  if (isInitialLoad) {
    return (
      <>
        {!isEditMode && (
          <div className="col-span-full space-y-2">
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-9 w-full rounded-md" />
          </div>
        )}
        <FieldSkeleton />
        <FieldSkeleton />
        <FieldSkeleton />
        <FieldSkeleton />
      </>
    );
  }

  return (
    <>
      {!isEditMode && (
        <>
          <Field className="col-span-full">
            <FieldLabel>{t("commitment")}</FieldLabel>
            <FieldContent>
              <Controller
                name="commitmentId"
                control={control}
                render={({ field }) => {
                  const current = field.value
                    ? commitments.items.find((c) => c.id === field.value)
                    : null;

                  return (
                    <Select
                      value={field.value ? String(field.value) : "none"}
                      onOpenChange={(open) => {
                        if (open) commitments.onOpen?.();
                      }}
                      onValueChange={(v) => {
                        if (v === "none") {
                          field.onChange(null);
                          setValue("supplierInformationId", 0);
                          setValue("supplierName", "");
                          setValue("intermediaryInformationId", 0);
                          setValue("intermediaryName", "");
                          setValue("sellerInformationId", 0);
                          setValue("sellerLocationName", "");
                          return;
                        }
                        const id = Number(v);
                        const c = commitments.items.find((x) => x.id === id);
                        field.onChange(id);
                        if (c) {
                          setValue("supplierInformationId", c.supplierInformationId);
                          setValue("supplierName", c.supplierName);
                          setValue("intermediaryInformationId", c.intermediaryInformationId);
                          setValue("intermediaryName", c.intermediaryName);
                          setValue("sellerInformationId", c.sellerInformationId);
                          setValue("sellerLocationName", c.sellerLocation);
                        }
                      }}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue
                          placeholder={tp("selectCommitmentOrDirect")}
                          display={
                            current
                              ? `Commitment #${current.id} — ${current.supplierName} → ${current.sellerLocation}`
                              : field.value
                                ? undefined
                                : tp("noneDirectContainer")
                          }
                        />
                      </SelectTrigger>
                      <SelectContent align="start" className="min-w-[min(28rem,90vw)]">
                        <SelectGroup>
                          <SelectLabel>{ts("direct")}</SelectLabel>
                          <SelectItem value="none">
                            {tp("noneCreateDirect")}
                          </SelectItem>
                        </SelectGroup>
                        <SelectSeparator />
                        <SelectGroup>
                          <SelectLabel>{ts("linkToCommitment")}</SelectLabel>
                          {commitments.status === "loading" ? (
                            <div className="flex items-center gap-2 px-2 py-3 text-sm text-muted-foreground">
                              <Loader2 className="size-4 animate-spin" />
                              {tp("loadingCommitments")}
                            </div>
                          ) : (() => {
                            const available = commitments.items.filter((c) => {
                              const fulfilled = c.fulfilledCount ?? 0;
                              return fulfilled < c.noOfContainers;
                            });
                            return available.length > 0 ? (
                              available.map((c) => {
                                const fulfilled = c.fulfilledCount ?? 0;
                                const remaining = c.noOfContainers - fulfilled;
                                const percentage = (remaining / c.noOfContainers) * 100;
                                const variant = percentage <= 50 ? "destructive" : percentage <= 75 ? "default" : "secondary";
                                return (
                                  <SelectItem key={c.id} value={String(c.id)}>
                                    <span className="flex items-center gap-2 w-full">
                                      <span className="font-medium tabular-nums">#{c.id}</span>
                                      <Separator orientation="vertical" className="h-3.5" />
                                      <span className="truncate">{c.supplierName}</span>
                                      <span className="text-muted-foreground shrink-0">→</span>
                                      <span className="truncate text-muted-foreground">{c.sellerLocation}</span>
                                      <Badge
                                        variant={variant}
                                        className={cn(
                                          "ml-auto shrink-0 text-xs tabular-nums",
                                          variant === "default" && "bg-brand-primary/10 text-brand-primary border-brand-primary/20",
                                          variant === "secondary" && "bg-brand-success/10 text-brand-success border-brand-success/20"
                                        )}
                                      >
                                        {tp("remainingLeft", { remaining: String(remaining), total: String(c.noOfContainers) })}
                                      </Badge>
                                    </span>
                                  </SelectItem>
                                );
                              })
                            ) : (
                              <div className="px-2 py-3 text-sm text-muted-foreground">
                                {tp("noCommitmentsWithSlots")}
                              </div>
                            );
                          })()}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  );
                }}
              />
              <p className="text-xs text-muted-foreground mt-1.5">
                {tp("linkingHint")}
              </p>
            </FieldContent>
          </Field>

          {linkedCommitment && (
            <CommitmentOverviewCard
              commitment={linkedCommitment}
              className="col-span-full"
            />
          )}
        </>
      )}

      {!isCommitmentLinked && (
        <>
          <Field data-invalid={!!errors.supplierInformationId}>
            <FieldLabel>{t("supplier")}</FieldLabel>
            <FieldContent>
              {isEditMode ? (
                <Input value={supplierName || ""} disabled className="bg-muted" />
              ) : (
                <Controller
                  name="supplierInformationId"
                  control={control}
                  render={({ field }) => (
                    <Select
                      value={field.value ? String(field.value) : ""}
                      onValueChange={(v) => {
                        const id = Number(v);
                        const s = suppliers.items.find((x) => x.id === id);
                        field.onChange(id);
                        setValue("supplierName", s?.name ?? "");
                        if (s?.intermediaryId) {
                          setValue("intermediaryInformationId", s.intermediaryId);
                          const known = commitments.items.find(
                            (c) => c.supplierInformationId === id
                          );
                          setValue("intermediaryName", known?.intermediaryName ?? "");
                        } else {
                          setValue("intermediaryInformationId", 0);
                          setValue("intermediaryName", "");
                        }
                      }}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue
                          placeholder={tp("selectSupplier")}
                          display={suppliers.items.find((s) => s.id === field.value)?.name}
                        />
                      </SelectTrigger>
                      <SelectContent>
                        {suppliers.items.map((s) => (
                          <SelectItem key={s.id} value={String(s.id)}>
                            {s.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
              )}
              {errors.supplierInformationId && <FieldError errors={[errors.supplierInformationId]} />}
            </FieldContent>
          </Field>

          {intermediaryName ? (
            <Field>
              <FieldLabel>{t("intermediary")}</FieldLabel>
              <FieldContent>
                <Input value={intermediaryName} disabled className="bg-muted" />
              </FieldContent>
            </Field>
          ) : null}

          <Field data-invalid={!!errors.sellerInformationId}>
            <FieldLabel>{t("destinationSellerLocation")}</FieldLabel>
            <FieldContent>
              {isEditMode ? (
                <Input value={sellerLocationName || ""} disabled className="bg-muted" />
              ) : (
                <Controller
                  name="sellerInformationId"
                  control={control}
                  render={({ field }) => (
                    <Select
                      value={field.value ? String(field.value) : ""}
                      onValueChange={(v) => {
                        const id = Number(v);
                        const loc = sellerLocations.items.find((x) => x.id === id);
                        field.onChange(id);
                        setValue(
                          "sellerLocationName",
                          loc ? formatSellerLocation(loc.name, loc.city, loc.state) : ""
                        );
                      }}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue
                          placeholder={tp("selectDestination")}
                          display={(() => {
                            const loc = sellerLocations.items.find((l) => l.id === field.value);
                            return loc ? formatSellerLocation(loc.name, loc.city, loc.state) : undefined;
                          })()}
                        />
                      </SelectTrigger>
                      <SelectContent>
                        {sellerLocations.items.map((loc) => {
                          const { capacityLimit } = loc;
                          const remaining = loc.remainingCapacity ?? capacityLimit;
                          const percentage = capacityLimit > 0 ? (remaining / capacityLimit) * 100 : 100;
                          const variant = percentage <= 50 ? "destructive" : percentage <= 75 ? "default" : "secondary";

                          return (
                            <SelectItem key={loc.id} value={String(loc.id)}>
                              <div className="flex items-center gap-2 w-full justify-between">
                                <span className="flex-1">
                                  {formatSellerLocation(loc.name, loc.city, loc.state)}
                                </span>
                                {capacityLimit > 0 ? (
                                  <Badge
                                    variant={variant}
                                    className={cn(
                                      "text-xs font-medium shrink-0 tabular-nums",
                                      variant === "default" && "bg-brand-primary/10 text-brand-primary border-brand-primary/20",
                                      variant === "secondary" && "bg-brand-success/10 text-brand-success border-brand-success/20"
                                    )}
                                  >
                                    {remaining}/{capacityLimit}
                                  </Badge>
                                ) : (
                                  <Badge variant="secondary" className="text-xs font-medium shrink-0">
                                    {tp("noLimit")}
                                  </Badge>
                                )}
                              </div>
                            </SelectItem>
                          );
                        })}
                      </SelectContent>
                    </Select>
                  )}
                />
              )}
              {errors.sellerInformationId && <FieldError errors={[errors.sellerInformationId]} />}
            </FieldContent>
          </Field>
        </>
      )}

      {isEditMode && isCommitmentLinked && (
        <>
          <Field>
            <FieldLabel>{t("supplier")}</FieldLabel>
            <FieldContent>
              <Input value={supplierName || ""} disabled className="bg-muted" />
            </FieldContent>
          </Field>
          {intermediaryName ? (
            <Field>
              <FieldLabel>{t("intermediary")}</FieldLabel>
              <FieldContent>
                <Input value={intermediaryName} disabled className="bg-muted" />
              </FieldContent>
            </Field>
          ) : null}
          <Field>
            <FieldLabel>{t("destination")}</FieldLabel>
            <FieldContent>
              <Input value={sellerLocationName || ""} disabled className="bg-muted" />
            </FieldContent>
          </Field>
        </>
      )}

      <Field data-invalid={!!errors.shipmentDate}>
        <FieldLabel>{t("shipmentDate")}</FieldLabel>
        <FieldContent>
          <Controller
            name="shipmentDate"
            control={control}
            render={({ field }) => (
              <Input type="date" {...field} placeholder={tp("selectShipmentDate")} />
            )}
          />
          {errors.shipmentDate && <FieldError errors={[errors.shipmentDate]} />}
        </FieldContent>
      </Field>

      <Field className="col-span-full">
        <FieldLabel>{t("trackingInformation")}</FieldLabel>
        <FieldContent>
          <Controller
            name="trackingInformation"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                value={field.value ?? ""}
                placeholder={tp("trackingExample")}
              />
            )}
          />
          <p className="text-xs text-muted-foreground mt-1">
            {tp("trackingHint")}
          </p>
        </FieldContent>
      </Field>
    </>
  );
}
