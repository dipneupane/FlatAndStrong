import type { ReactNode } from "react";
import { PageHeader } from "@/components/shared/page-header";

export function FormPageLayout({
  title,
  description,
  backHref,
  children,
}: {
  title: string;
  description?: string;
  backHref?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-8">
      <PageHeader title={title} description={description} backHref={backHref} />
      {children}
    </div>
  );
}
