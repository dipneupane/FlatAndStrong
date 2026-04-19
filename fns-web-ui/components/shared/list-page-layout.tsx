"use client";

import type { ReactNode } from "react";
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
  return (
    <>
      <PageHeader
        title={title}
        description={description}
        actions={
          createHref ? (
            <ButtonLink href={createHref}>{createLabel ?? "Add"}</ButtonLink>
          ) : undefined
        }
      />
      {children}
    </>
  );
}
