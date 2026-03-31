"use client";

import { Fragment } from "react";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import type { RoutesKey, RoutesTranslator } from "@/types/i18n";
import { ROUTE_SEGMENT_LABELS } from "@/lib/constants/routes";

function formatSegment(segment: string, tRoutes: RoutesTranslator): string {
  if (segment.startsWith("[") && segment.endsWith("]")) {
    return "";
  }
  const labelKey = ROUTE_SEGMENT_LABELS[segment];
  if (labelKey) {
    return tRoutes(labelKey as RoutesKey);
  }
  const normalized = segment.replace(/-/g, " ");
  return normalized.charAt(0).toUpperCase() + normalized.slice(1);
}

export function AutoBreadcrumb() {
  const pathname = usePathname();
  const tRoutes = useTranslations("Routes");
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length <= 1) {
    return null;
  }

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {segments.map((segment, index) => {
          const label = formatSegment(segment, tRoutes);
          const href = `/${segments.slice(0, index + 1).join("/")}`;
          const isLast = index === segments.length - 1;

          if (!label) return null;

          return (
            <Fragment key={href}>
              {index > 0 && <BreadcrumbSeparator />}
              <BreadcrumbItem>
                {isLast ? (
                  <BreadcrumbPage>{label}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink href={href}>{label}</BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
