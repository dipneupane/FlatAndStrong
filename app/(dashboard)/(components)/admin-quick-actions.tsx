"use client";

import React from "react";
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

const QUICK_ACTIONS = [
  {
    href: "/intermediaries/create",
    icon: Handshake,
    label: "Add intermediary",
    description: "Create the intermediary account and email login details",
  },
  {
    href: "/commitments/create",
    icon: FileCheck,
    label: "Create commitment",
    description: "Assign a supplier to a seller location with a container quota",
  },
  {
    href: "/seller-locations",
    icon: Store,
    label: "Seller locations",
    description: "Edit capacity, status, and notes per location",
  },
  {
    href: "/intermediaries",
    icon: Users,
    label: "Intermediaries",
    description: "Open the directory of intermediaries and their suppliers",
  },
];

export function AdminQuickActions() {
  const reveal = dashRevealProps(1);

  return (
    <div className={cn(reveal.className)} style={reveal.style}>
      <DashboardSimpleSection title="Common tasks">
        <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
          {QUICK_ACTIONS.map((action) => (
            <QuickAction
              key={action.href}
              href={action.href}
              icon={action.icon}
              label={action.label}
              description={action.description}
            />
          ))}
        </div>
      </DashboardSimpleSection>
    </div>
  );
}
