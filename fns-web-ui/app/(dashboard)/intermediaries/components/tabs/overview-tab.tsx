"use client";

import { useTranslations } from "next-intl";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DetailField, DetailGrid } from "@/components/shared/detail-field";
import type { IntermediaryDetail } from "@/store/slices/intermediaries/types";

export function OverviewTab({
  intermediary,
}: {
  intermediary: IntermediaryDetail;
}) {
  const t = useTranslations("Forms.labels");
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>{t("contact")}</CardTitle>
        </CardHeader>
        <CardContent>
          <DetailGrid className="sm:grid-cols-1 gap-3">
            <DetailField label={t("email")}>
              {intermediary.emailAddress ?? "—"}
            </DetailField>
            <DetailField label={t("preferredContact")}>
              <p className="capitalize">{intermediary.preferredContact}</p>
            </DetailField>
            {intermediary.phoneNumber ? (
              <DetailField label={t("phoneWhatsApp")}>
                {intermediary.dialCode ? `${intermediary.dialCode} ` : ""}
                {intermediary.phoneNumber}
              </DetailField>
            ) : null}
          </DetailGrid>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t("addressRegion")}</CardTitle>
        </CardHeader>
        <CardContent>
          <DetailGrid className="sm:grid-cols-1 gap-3">
            {intermediary.country ? (
              <DetailField label={t("country")}>
                {intermediary.country}
              </DetailField>
            ) : null}
            {intermediary.address ? (
              <DetailField label={t("address")}>
                <p className="whitespace-pre-wrap">{intermediary.address}</p>
              </DetailField>
            ) : null}
          </DetailGrid>
        </CardContent>
      </Card>

      {intermediary.note ? (
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>{t("notesSection")}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm whitespace-pre-wrap">{intermediary.note}</p>
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
