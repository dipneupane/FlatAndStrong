"use client";

import * as React from "react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

type CardDivProps = React.ComponentProps<typeof Card>;

export const DASHBOARD_PAGE_STACK = "flex flex-col gap-6 sm:gap-8";

export const DASHBOARD_METRICS_GRID =
  "grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-4 lg:grid-cols-4";

export const DASHBOARD_TWO_COL =
  "grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-start lg:gap-8";

export const DASHBOARD_SURFACE = "shadow-none";

export function DashboardShell({
  className,
  children,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div className={cn("relative w-full", className)} {...props}>
      {children}
    </div>
  );
}

const statLinkCardInteractive = cn(
  "h-full transition-colors duration-150 ease-out",
  DASHBOARD_SURFACE,
  "group-hover:bg-muted/30",
);

const statLinkCardStatic = cn("h-full", DASHBOARD_SURFACE);

const statLinkFocus =
  "group block rounded-xl outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2";

export function DashboardStatLinkCard({
  href,
  label,
  value,
  subline,
  icon: Icon,
  className,
  style,
}: {
  href?: string;
  label: React.ReactNode;
  value: React.ReactNode;
  subline?: React.ReactNode;
  icon: LucideIcon;
  className?: string;
  style?: React.CSSProperties;
}) {
  const card = (
    <Card
      size="sm"
      className={cn(href ? statLinkCardInteractive : statLinkCardStatic, className)}
      style={style}
    >
      <CardContent className="flex items-start justify-between gap-4 py-4 sm:py-5">
        <div className="min-w-0 space-y-1">
          <CardDescription className="text-xs font-medium leading-snug text-muted-foreground">
            {label}
          </CardDescription>
          <div className="font-display text-2xl font-semibold tabular-nums tracking-tight text-foreground">
            {value}
          </div>
          {subline ? (
            <CardDescription className="pt-0.5 text-xs leading-snug">{subline}</CardDescription>
          ) : null}
        </div>
        <div
          className="flex size-10 shrink-0 items-center justify-center rounded-md border border-border/80 bg-muted/50 text-muted-foreground"
          aria-hidden
        >
          <Icon className="size-4" aria-hidden />
        </div>
      </CardContent>
    </Card>
  );

  if (href) {
    return (
      <Link href={href} className={statLinkFocus}>
        {card}
      </Link>
    );
  }

  return <div className="rounded-xl">{card}</div>;
}

export function DashboardSimpleSection({
  title,
  action,
  children,
  className,
}: {
  title: React.ReactNode;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Card size="sm" className={cn(DASHBOARD_SURFACE, className)}>
      <CardHeader className="gap-0 border-b border-border pb-3">
        <CardTitle className="font-display text-sm font-semibold text-foreground">{title}</CardTitle>
        {action ? <CardAction>{action}</CardAction> : null}
      </CardHeader>
      <CardContent className="pt-4">{children}</CardContent>
    </Card>
  );
}

export function DashboardSectionEyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "font-display text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground",
        className,
      )}
    >
      {children}
    </p>
  );
}

const cardSurface = "bg-card";

export function DashboardHeroCard({ className, size = "sm", ...props }: CardDivProps) {
  return (
    <Card
      size={size}
      className={cn(cardSurface, DASHBOARD_SURFACE, "overflow-hidden", className)}
      {...props}
    />
  );
}

export function DashboardPanelCard({ className, size = "sm", ...props }: CardDivProps) {
  return (
    <Card
      size={size}
      className={cn(cardSurface, DASHBOARD_SURFACE, "min-h-0 min-w-0", className)}
      {...props}
    />
  );
}

export function DashboardMutedTile({ className, size = "sm", ...props }: CardDivProps) {
  return (
    <Card
      size={size}
      className={cn("min-w-0 bg-muted/40 py-0", DASHBOARD_SURFACE, className)}
      {...props}
    />
  );
}

export function DashboardStatCard({ className, size = "sm", ...props }: CardDivProps) {
  return (
    <Card
      size={size}
      className={cn(cardSurface, DASHBOARD_SURFACE, "min-w-0", className)}
      {...props}
    />
  );
}

export function DashboardMetricCell({
  label,
  value,
  hint,
  className,
}: {
  label: React.ReactNode;
  value: React.ReactNode;
  hint?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex min-w-[7.5rem] flex-1 flex-col gap-1 py-2 sm:min-w-0 sm:py-3",
        className,
      )}
    >
      <span className="text-xs font-medium leading-tight text-muted-foreground">{label}</span>
      <span className="font-display text-2xl font-semibold tabular-nums tracking-tight text-foreground">
        {value}
      </span>
      {hint ? (
        <span className="text-[0.7rem] leading-snug text-muted-foreground">{hint}</span>
      ) : null}
    </div>
  );
}

export function DashboardMetricRail({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap gap-x-6 gap-y-3 rounded-lg border border-border bg-transparent px-4 py-3 sm:flex-nowrap sm:gap-x-8 sm:px-5",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function DashboardIconOrb({
  icon: Icon,
  className,
  "aria-hidden": ariaHidden = true,
}: {
  icon: LucideIcon;
  className?: string;
  "aria-hidden"?: boolean;
}) {
  return (
    <div
      className={cn(
        "flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary",
        className,
      )}
    >
      <Icon className="size-4 opacity-90" aria-hidden={ariaHidden} />
    </div>
  );
}

export function DashboardPanelHeader({
  icon: Icon,
  title,
  description,
  className,
  right,
}: {
  icon?: LucideIcon;
  title: React.ReactNode;
  description?: React.ReactNode;
  className?: string;
  right?: React.ReactNode;
}) {
  return (
    <CardHeader className={cn("px-4 pb-3 pt-4 sm:px-6", className)}>
      {right ? (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex min-w-0 flex-1 items-start gap-3">
            {Icon ? <DashboardIconOrb icon={Icon} /> : null}
            <div className="min-w-0 space-y-1">
              <CardTitle className="font-display text-base font-semibold leading-snug text-foreground">
                {title}
              </CardTitle>
              {description ? (
                <CardDescription className="text-sm leading-normal text-muted-foreground">
                  {description}
                </CardDescription>
              ) : null}
            </div>
          </div>
          <div className="shrink-0 sm:pt-0.5">{right}</div>
        </div>
      ) : (
        <div className="flex items-start gap-3">
          {Icon ? <DashboardIconOrb icon={Icon} /> : null}
          <div className="min-w-0 flex-1 space-y-1">
            <CardTitle className="font-display text-base font-semibold leading-snug text-foreground">
              {title}
            </CardTitle>
            {description ? (
              <CardDescription className="text-sm leading-normal text-muted-foreground">
                {description}
              </CardDescription>
            ) : null}
          </div>
        </div>
      )}
    </CardHeader>
  );
}

export function DashboardActivityRow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn("min-w-0 py-2 sm:py-2.5", className)}>{children}</div>;
}

export { CardContent, CardTitle };
