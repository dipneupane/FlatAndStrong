"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { PageHeader } from "@/components/shared/page-header";
import { ButtonLink } from "@/components/ui/button-link";

export function ListPageLayout({
  title,
  description,
  createHref,
  createLabel,
  children,
}: {
  title: string;
  description?: string;
  createHref?: string;
  createLabel?: string;
  children: ReactNode;
}) {
  const tCommon = useTranslations("Common");
  return (
    <>
      <PageHeader
        title={title}
        description={description}
        actions={
          createHref ? (
            <ButtonLink href={createHref}>{createLabel ?? tCommon("add")}</ButtonLink>
          ) : undefined
        }
      />
      {children}
    </>
  );
}
