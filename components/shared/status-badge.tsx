"use client";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

type StatusBadgeProps = {
  value: string;
  label?: string | Record<string, string> | ((value: string) => string);
  variants: Record<string, string>;
  className?: string;
  capitalize?: boolean;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
};

function formatLabel(
  value: string,
  label: StatusBadgeProps["label"],
  capitalize: boolean
): string {
  const display =
    label === undefined
      ? value
      : typeof label === "function"
        ? label(value)
        : typeof label === "object" && label !== null
          ? label[value] ?? value
          : label;
  return capitalize
    ? display.charAt(0).toUpperCase() + display.slice(1).toLowerCase()
    : display;
}

export function StatusBadge({
  value,
  label,
  variants,
  className,
  capitalize = false,
  icon,
  iconPosition = "left",
}: StatusBadgeProps) {
  const formatted = formatLabel(value, label, capitalize);
  const variantClass = variants[value] ?? "bg-muted text-muted-foreground";

  return (
    <Badge
      variant="secondary"
      className={cn("font-normal", variantClass, className)}
    >
      {icon && iconPosition === "left" && <span className="mr-1">{icon}</span>}
      {formatted}
      {icon && iconPosition === "right" && <span className="ml-1">{icon}</span>}
    </Badge>
  );
}

type CreateStatusBadgeConfig<T extends string> = {
  variants: Record<T, string>;
  label?: (value: string) => string;
  labels?: Record<string, string>;
  capitalize?: boolean;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
};

export function createStatusBadge<T extends string>(config: CreateStatusBadgeConfig<T>) {
  const { variants, label, labels, capitalize = false, icon, iconPosition } = config;
  const resolvedLabel = labels !== undefined ? (v: string) => labels[v] ?? v : label;

  return function CreatedStatusBadge({
    value,
    className,
  }: {
    value: T;
    className?: string;
  }) {
    return (
      <StatusBadge
        value={value}
        variants={variants}
        label={resolvedLabel}
        capitalize={capitalize}
        className={className}
        icon={icon}
        iconPosition={iconPosition}
      />
    );
  };
}
