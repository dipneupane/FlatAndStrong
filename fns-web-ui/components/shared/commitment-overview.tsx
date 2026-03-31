"use client";

import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Building2, MapPin, Users } from "lucide-react";
import { cn } from "@/lib/utils";

interface CommitmentOverviewData {
  id: number;
  supplierName: string;
  intermediaryName: string;
  sellerLocation: string;
  noOfContainers: number;
}

function PartyItem({
  icon,
  label,
  value,
  iconClassName,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  iconClassName: string;
}) {
  return (
    <div className="flex items-start gap-2.5 min-w-0">
      <div
        className={cn(
          "mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-md",
          iconClassName
        )}
      >
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
          {label}
        </p>
        <p className="text-sm font-medium truncate">{value}</p>
      </div>
    </div>
  );
}

export function CommitmentParties({
  commitment,
  className,
}: {
  commitment: CommitmentOverviewData;
  className?: string;
}) {
  const t = useTranslations("Forms.labels");
  return (
    <div className={cn("grid gap-4 grid-cols-1 sm:grid-cols-3", className)}>
      <PartyItem
        icon={<Building2 className="size-3.5" />}
        label={t("supplier")}
        value={commitment.supplierName}
        iconClassName="bg-primary/10 text-primary"
      />
      <PartyItem
        icon={<Users className="size-3.5" />}
        label={t("intermediary")}
        value={commitment.intermediaryName}
        iconClassName="bg-secondary/20 text-secondary-foreground"
      />
      <PartyItem
        icon={<MapPin className="size-3.5" />}
        label={t("destination")}
        value={commitment.sellerLocation}
        iconClassName="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
      />
    </div>
  );
}

export function CommitmentOverviewCard({
  commitment,
  className,
}: {
  commitment: CommitmentOverviewData;
  className?: string;
}) {
  return (
    <Card className={cn("border-primary/20 bg-primary/[0.03]", className)}>
      <CardContent className="py-4">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <Badge
            variant="outline"
            className="border-primary/30 text-primary text-xs font-semibold"
          >
            Commitment #{commitment.id}
          </Badge>
          <Separator className="flex-1 hidden sm:block" />
          <Badge variant="secondary" className="text-xs tabular-nums">
            {commitment.noOfContainers} container
            {commitment.noOfContainers !== 1 ? "s" : ""}
          </Badge>
        </div>
        <CommitmentParties commitment={commitment} />
      </CardContent>
    </Card>
  );
}
