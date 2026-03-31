"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { CardDescription, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { Handshake, FileCheck, Store, Users } from "lucide-react";
import { DashboardSimpleSection } from "@/components/shared/dashboard-primitives";
import { cn } from "@/lib/utils";
import { dashRevealProps } from "@/lib/dash-reveal";

function QuickAction({
  href,
  icon: Icon,
  label,
  description,
}: {
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  description: string;
}) {
  return (
    <ButtonLink
      href={href}
      variant="ghost"
      className={cn(
        "flex h-auto min-h-0 w-full min-w-0 flex-col items-stretch gap-2 rounded-md border border-border bg-transparent p-3 text-left shadow-none outline-none transition-colors hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-ring",
        "touch-manipulation sm:min-h-[3.25rem] sm:flex-row sm:items-start sm:gap-3 sm:p-4",
      )}
    >
      <Badge
        variant="secondary"
        className="flex h-9 w-9 shrink-0 items-center justify-center self-start rounded-md p-0 sm:mt-0.5 [&>svg]:size-4"
      >
        <Icon className="size-4" aria-hidden />
      </Badge>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5 text-left">
        <CardTitle className="break-words text-sm font-medium leading-snug text-pretty text-foreground">
          {label}
        </CardTitle>
        <CardDescription className="break-words text-xs leading-snug text-pretty">
          {description}
        </CardDescription>
      </div>
    </ButtonLink>
  );
}

export function AdminQuickActions() {
  const t = useTranslations("AdminQuickActions");
  const reveal = dashRevealProps(1);

  return (
    <div className={cn(reveal.className)} style={reveal.style}>
      <DashboardSimpleSection title={t("title")}>
        <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
          {(
            [
              {
                href: "/intermediaries/create",
                icon: Handshake,
                labelKey: "addIntermediary",
                descKey: "addIntermediaryDesc",
              },
              {
                href: "/commitments/create",
                icon: FileCheck,
                labelKey: "createCommitment",
                descKey: "createCommitmentDesc",
              },
              {
                href: "/seller-locations",
                icon: Store,
                labelKey: "sellerLocations",
                descKey: "sellerLocationsDesc",
              },
              {
                href: "/intermediaries",
                icon: Users,
                labelKey: "viewIntermediaries",
                descKey: "viewIntermediariesDesc",
              },
            ] as const
          ).map((action) => (
            <QuickAction
              key={action.href}
              href={action.href}
              icon={action.icon}
              label={t(action.labelKey)}
              description={t(action.descKey)}
            />
          ))}
        </div>
      </DashboardSimpleSection>
    </div>
  );
}
