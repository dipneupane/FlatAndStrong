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
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FieldSkeleton } from "@/components/shared/skeletons/field-skeleton";
import { cn } from "@/lib/utils";
import type { AsyncItems } from "@/types/async-data";
import type { SupplierList } from "@/store/slices/suppliers/types";
import type { SellerList } from "@/store/slices/seller-locations/types";
import { formatSellerLocation } from "@/lib/utils/format";

export interface CommitmentFormFieldsProps {
  disableSupplier?: boolean;
  showReadOnlySupplier?: boolean;
  suppliers: AsyncItems<SupplierList>;
  sellerLocations: AsyncItems<SellerList>;
}

export function CommitmentFormFields({
  disableSupplier = false,
  showReadOnlySupplier = false,
  suppliers,
  sellerLocations,
}: CommitmentFormFieldsProps) {
  const t = useTranslations("Forms.labels");
  const tp = useTranslations("Forms.placeholders");
  const ts = useTranslations("Forms.select");
  const { control, setValue, formState: { errors } } = useFormContext();

  const supplierName = useWatch({ control, name: "supplierName" });
  const intermediaryName = useWatch({ control, name: "intermediaryName" });

  const isInitialLoad =
    suppliers.status === "loading" || sellerLocations.status === "loading";

  if (isInitialLoad) {
    return (
      <>
        <FieldSkeleton />
        <FieldSkeleton />
        <FieldSkeleton />
        <FieldSkeleton />
        <FieldSkeleton />
      </>
    );
  }

  return (
    <>
      {showReadOnlySupplier ? (
        <>
          <Field>
            <FieldLabel>{t("supplier")}</FieldLabel>
            <FieldContent>
              <Input value={supplierName ?? ""} disabled className="bg-muted" />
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
        </>
      ) : (
        <>
          <Field data-invalid={!!errors.supplierInformationId}>
            <FieldLabel>{t("supplier")}</FieldLabel>
            <FieldContent>
              <Controller
                name="supplierInformationId"
                control={control}
                render={({ field }) => {
                  const selectedSupplier = suppliers.items.find(
                    (s) => s.id === field.value
                  );
                  return (
                    <Select
                      value={field.value ? String(field.value) : ""}
                      onValueChange={(v) => {
                        const id = Number(v);
                        const s = suppliers.items.find((x) => x.id === id);
                        field.onChange(id);
                        setValue("supplierName", s?.name ?? "");
                        if (s?.intermediaryId) {
                          setValue("intermediaryInformationId", s.intermediaryId);
                        }
                      }}
                      disabled={disableSupplier}
                    >
                      <SelectTrigger>
                        <SelectValue
                          placeholder={tp("selectSupplierCommitment")}
                          display={selectedSupplier?.name}
                        />
                    </SelectTrigger>
                    <SelectContent>
                      {suppliers.items.length > 0 ? (
                        suppliers.items.map((s) => (
                          <SelectItem key={s.id} value={String(s.id)}>
                            {s.name}
                          </SelectItem>
                        ))
                      ) : (
                        <div className="px-2 py-3 text-sm text-muted-foreground">
                          {ts("noSuppliersAvailable")}
                        </div>
                      )}
                    </SelectContent>
                    </Select>
                  );
                }}
              />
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
        </>
      )}

      <Field data-invalid={!!errors.noOfContainers}>
        <FieldLabel>{t("containers")}</FieldLabel>
        <FieldContent>
          <Controller
            name="noOfContainers"
            control={control}
            render={({ field }) => (
              <Input
                type="number"
                min={1}
                {...field}
                value={field.value ?? 1}
                onChange={(e) =>
                  field.onChange(
                    e.target.value === ""
                      ? 1
                      : Math.max(1, Number(e.target.value) || 1)
                  )
                }
                placeholder={tp("containersExample")}
              />
            )}
          />
          {errors.noOfContainers && <FieldError errors={[errors.noOfContainers]} />}
        </FieldContent>
      </Field>

      <Field data-invalid={!!errors.sellerInformationId}>
        <FieldLabel>{t("destinationSellerLocation")}</FieldLabel>
        <FieldContent>
          <Controller
            name="sellerInformationId"
            control={control}
            render={({ field }) => {
              const selectedLoc = sellerLocations.items.find(
                (l) => l.id === field.value
              );
              const sellerLocationDisplay = selectedLoc
                ? formatSellerLocation(
                    selectedLoc.name,
                    selectedLoc.city,
                    selectedLoc.state
                  )
                : undefined;

              return (
                <Select
                  value={field.value ? String(field.value) : ""}
                  onValueChange={(v) => {
                    const id = Number(v);
                    const loc = sellerLocations.items.find((x) => x.id === id);
                    field.onChange(id);
                    setValue(
                      "sellerLocationName",
                      loc
                        ? formatSellerLocation(loc.name, loc.city, loc.state)
                        : ""
                    );
                  }}
                >
                  <SelectTrigger>
                    <SelectValue
                      placeholder={tp("selectDestinationCommitment")}
                      display={sellerLocationDisplay}
                    />
                </SelectTrigger>
                <SelectContent>
                  {sellerLocations.items.map((loc) => {
                    const { capacityLimit } = loc;
                    const remaining = loc.remainingCapacity ?? capacityLimit;
                    const percentage = capacityLimit > 0 ? (remaining / capacityLimit) * 100 : 100;
                    const variant = percentage <= 20 || percentage <= 50 ? "destructive" : percentage <= 75 ? "default" : "secondary";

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
              );
            }}
          />
          {errors.sellerInformationId && (
            <FieldError errors={[errors.sellerInformationId]} />
          )}
        </FieldContent>
      </Field>

      <Field data-invalid={!!errors.startDate}>
        <FieldLabel>{t("startDate")}</FieldLabel>
        <FieldContent>
          <Controller
            name="startDate"
            control={control}
            render={({ field }) => (
              <Input type="date" {...field} placeholder={tp("selectStartDate")} />
            )}
          />
          {errors.startDate && <FieldError errors={[errors.startDate]} />}
        </FieldContent>
      </Field>

      <Field>
        <FieldLabel>{t("notesOptional")}</FieldLabel>
        <FieldContent>
          <Controller
            name="notes"
            control={control}
            render={({ field }) => (
              <Textarea
                {...field}
                placeholder={tp("notesOptional")}
                rows={3}
              />
            )}
          />
        </FieldContent>
      </Field>
    </>
  );
}
