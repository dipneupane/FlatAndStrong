"use client";

import { useTranslations } from "next-intl";
import { Controller, useFormContext } from "react-hook-form";
import { HelpCircle } from "lucide-react";
import {
  Field,
  FieldContent,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
export function SupplierFormFields({ hideEmail = false }: { hideEmail?: boolean }) {
  const t = useTranslations("Forms.labels");
  const tt = useTranslations("Forms.tooltips");
  const tp = useTranslations("Forms.placeholders");
  const { control, formState: { errors } } = useFormContext();

  return (
    <>
      {!hideEmail && (
        <Field data-invalid={!!errors.email}>
          <FieldLabel>{t("emailAddress")}</FieldLabel>
          <FieldContent>
            <Controller
              name="email"
              control={control}
              render={({ field }) => (
                <Input
                  {...field}
                  type="email"
                  placeholder={tp("emailPlaceholder")}
                />
              )}
            />
            {errors.email && <FieldError errors={[errors.email]} />}
          </FieldContent>
        </Field>
      )}

      <Field data-invalid={!!errors.scRate}>
        <FieldLabel>
          <Tooltip>
            <TooltipTrigger
              render={
                <span className="inline-flex cursor-help items-center gap-1.5">
                  {t("scRate")}
                  <HelpCircle className="size-3.5 text-muted-foreground" />
                </span>
              }
            />
            <TooltipContent>{tt("scRate")}</TooltipContent>
          </Tooltip>
        </FieldLabel>
        <FieldContent>
          <Controller
            name="scRate"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                type="number"
                min={0}
                max={100}
                step={1}
                value={field.value}
                onChange={(e) =>
                  field.onChange(e.target.value === "" ? 0 : Number(e.target.value))
                }
              />
            )}
          />
          {errors.scRate && <FieldError errors={[errors.scRate]} />}
        </FieldContent>
      </Field>

      <Field data-invalid={!!errors.icRate}>
        <FieldLabel>
          <Tooltip>
            <TooltipTrigger
              render={
                <span className="inline-flex cursor-help items-center gap-1.5">
                  {t("icRate")}
                  <HelpCircle className="size-3.5 text-muted-foreground" />
                </span>
              }
            />
            <TooltipContent>{tt("icRate")}</TooltipContent>
          </Tooltip>
        </FieldLabel>
        <FieldContent>
          <Controller
            name="icRate"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                type="number"
                min={0}
                max={100}
                step={1}
                value={field.value}
                onChange={(e) =>
                  field.onChange(e.target.value === "" ? 0 : Number(e.target.value))
                }
              />
            )}
          />
          {errors.icRate && <FieldError errors={[errors.icRate]} />}
        </FieldContent>
      </Field>

      <Field data-invalid={!!errors.snRate}>
        <FieldLabel>
          <Tooltip>
            <TooltipTrigger
              render={
                <span className="inline-flex cursor-help items-center gap-1.5">
                  {t("snRate")}
                  <HelpCircle className="size-3.5 text-muted-foreground" />
                </span>
              }
            />
            <TooltipContent>{tt("snRate")}</TooltipContent>
          </Tooltip>
        </FieldLabel>
        <FieldContent>
          <Controller
            name="snRate"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                type="number"
                min={0}
                max={100}
                step={1}
                value={field.value}
                onChange={(e) =>
                  field.onChange(e.target.value === "" ? 0 : Number(e.target.value))
                }
              />
            )}
          />
          {errors.snRate && <FieldError errors={[errors.snRate]} />}
        </FieldContent>
      </Field>
    </>
  );
}
