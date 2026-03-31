"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/button-link";
import { ArrowLeft } from "lucide-react";

export function PageHeader({
  title,
  description,
  actions,
  backHref,
  className,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
  backHref?: string;
  className?: string;
}) {
  const tCommon = useTranslations("Common");
  return (
    <div className={cn("flex flex-col gap-4", className)}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-4">
        <div className="flex min-w-0 flex-1 items-start gap-4">
          {backHref ? (
            <ButtonLink
              variant="ghost"
              size="icon"
              href={backHref}
              aria-label={tCommon("goBack")}
              className="shrink-0"
            >
              <ArrowLeft className="h-4 w-4" />
            </ButtonLink>
          ) : null}
          <div className="min-w-0 flex-1">
            <h1 className="font-display text-2xl font-semibold tracking-tight text-brand-secondary sm:text-3xl lg:text-[2rem] lg:leading-snug">
              {title}
            </h1>
            {description ? (
              <p className="mt-1 max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground sm:mt-1.5 line-clamp-4 sm:line-clamp-2">
                {description}
              </p>
            ) : null}
          </div>
        </div>
        {actions ? (
          <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-nowrap">
            {actions}
          </div>
        ) : null}
      </div>
    </div>
  );
}
