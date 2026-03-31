"use client";

import { useTranslations } from "next-intl";
import { Controller, useFormContext } from "react-hook-form";
import { CheckCircle2, XCircle } from "lucide-react";
import { CONTACT_METHODS, STATUS } from "../schema";
import {
  Field,
  FieldContent,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CountryPhoneInput } from "@/components/shared/country-phone-input";
import { Checkbox } from "@/components/ui/checkbox";

function StatusIcon({ status }: { status: string }) {
  return status === "Active" ? (
    <CheckCircle2 className="h-4 w-4 text-success" />
  ) : (
    <XCircle className="h-4 w-4 text-muted-foreground" />
  );
}

export function IntermediaryFormFields() {
  const t = useTranslations("Forms.labels");
  const tp = useTranslations("Forms.placeholders");
  const {
    control,
    formState: { errors },
    setValue,
  } = useFormContext();

  return (
    <>
      <Field data-invalid={!!errors.contactName}>
        <FieldLabel>{t("contactName")}</FieldLabel>
        <FieldContent>
          <Controller
            name="contactName"
            control={control}
            render={({ field }) => <Input {...field} />}
          />
          {errors.contactName && <FieldError errors={[errors.contactName]} />}
        </FieldContent>
      </Field>

      <Field data-invalid={!!errors.companyName}>
        <FieldLabel>{t("companyName")}</FieldLabel>
        <FieldContent>
          <Controller
            name="companyName"
            control={control}
            render={({ field }) => <Input {...field} />}
          />
          {errors.companyName && <FieldError errors={[errors.companyName]} />}
        </FieldContent>
      </Field>

      <Field data-invalid={!!errors.preferredContact}>
        <FieldLabel>{t("preferredContact")}</FieldLabel>
        <FieldContent>
          <Controller
            name="preferredContact"
            control={control}
            render={({ field }) => (
              <Select
                value={field.value}
                onValueChange={(v) => {
                  field.onChange(v);
                  if (v !== "WhatsApp") setValue("phoneNumber", "");
                }}
              >
                <SelectTrigger>
                  <SelectValue
                    placeholder={tp("selectContactMethod")}
                    display={field.value || undefined}
                  />
                </SelectTrigger>
                <SelectContent>
                  {CONTACT_METHODS.map((method) => (
                    <SelectItem key={method} value={method}>
                      {method}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.preferredContact && (
            <FieldError errors={[errors.preferredContact]} />
          )}
        </FieldContent>
      </Field>

      <Field data-invalid={!!errors.phoneNumber}>
        <FieldLabel>{t("phoneWhatsApp")}</FieldLabel>
        <FieldContent>
          <CountryPhoneInput
            countryName="country"
            phoneName="phoneNumber"
            placeholder={tp("phoneExample")}
          />
          {errors.phoneNumber && <FieldError errors={[errors.phoneNumber]} />}
        </FieldContent>
      </Field>
      <Field>
        <FieldLabel>{t("address")}</FieldLabel>
        <FieldContent>
          <Controller
            name="address"
            control={control}
            render={({ field }) => <Input {...field} placeholder={tp("fullAddress")} />}
          />
        </FieldContent>
      </Field>

      <Field data-invalid={!!errors.status}>
        <FieldLabel>{t("status")}</FieldLabel>
        <FieldContent>
          <Controller
            name="status"
            control={control}
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger>
                  <div className="flex items-center gap-2">
                    <StatusIcon status={field.value} />
                    <SelectValue
                      placeholder={tp("selectStatus")}
                      display={field.value || undefined}
                    />
                  </div>
                </SelectTrigger>
                <SelectContent>
                  {STATUS.map((s) => (
                    <SelectItem key={s} value={s}>
                      <div className="flex items-center gap-2">
                        <StatusIcon status={s} />
                        {s}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.status && <FieldError errors={[errors.status]} />}
        </FieldContent>
      </Field>

      <Field data-invalid={!!errors.depositsEnabled}>
        <FieldLabel>{t("depositsEnabled")}</FieldLabel>
        <FieldContent>
          <Controller
            name="depositsEnabled"
            control={control}
            render={({ field }) => (
              <Checkbox
                checked={field.value}
                onCheckedChange={(v) => field.onChange(v === true)}
              />
            )}
          />
          {errors.depositsEnabled && (
            <FieldError errors={[errors.depositsEnabled]} />
          )}
        </FieldContent>
      </Field>

      <Field>
        <FieldLabel>{t("note")}</FieldLabel>
        <FieldContent>
          <Controller
            name="note"
            control={control}
            render={({ field }) => (
              <Textarea {...field} placeholder={tp("optionalNotes")} rows={3} />
            )}
          />
        </FieldContent>
      </Field>
    </>
  );
}
