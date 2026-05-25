"use client";

import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes } from "react";

interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  /** Visual: "pill" (rounded-full), "card" (rounded-2xl + padding), "tile" (square). Default: card. */
  variant?: "pill" | "card" | "tile" | "row";
}

/**
 * Selectable chip / pill / card / tile used across the wizard. Selection is
 * driven by the `selected` prop — parents own the choice. Styles are
 * Flat & Strong brand: black text on white at rest, black-on-yellow when active.
 */
export function Chip({
  selected = false,
  variant = "card",
  className,
  children,
  type = "button",
  ...rest
}: ChipProps) {
  const base = "transition border bg-white text-fs-black";

  const variantStyles: Record<NonNullable<ChipProps["variant"]>, string> = {
    pill: "rounded-full px-4 py-2 text-sm font-semibold",
    card: "rounded-2xl border-neutral-300 px-4 py-3 text-left hover:border-fs-black",
    tile: "rounded-xl border-neutral-300 p-4 flex flex-col items-center gap-2 text-sm font-semibold hover:border-fs-black",
    row: "rounded-xl border-neutral-300 px-4 py-3 flex items-center justify-between gap-3 hover:border-fs-black",
  };

  const selectedStyles = selected
    ? "bg-fs-yellow border-fs-yellow text-fs-black"
    : "border-neutral-300";

  return (
    <button
      type={type}
      data-selected={selected}
      className={cn(base, variantStyles[variant], selectedStyles, className)}
      {...rest}
    >
      {children}
    </button>
  );
}

/** Yellow radio dot indicator for single-select rows. */
export function RadioDot({ selected }: { selected: boolean }) {
  return (
    <span
      className={cn(
        "relative inline-flex h-5 w-5 shrink-0 rounded-full border-2 transition",
        selected ? "border-fs-black bg-fs-black" : "border-neutral-300",
      )}
    >
      {selected && (
        <span className="absolute inset-1 rounded-full bg-fs-yellow" />
      )}
    </span>
  );
}

/** Yellow check indicator for multi-select rows. */
export function CheckBox({ selected }: { selected: boolean }) {
  return (
    <span
      className={cn(
        "grid h-[22px] w-[22px] shrink-0 place-items-center rounded-md border-2 transition",
        selected ? "border-fs-black bg-fs-black" : "border-neutral-300",
      )}
    >
      {selected && (
        <span className="text-[13px] font-black leading-none text-fs-yellow">
          ✓
        </span>
      )}
    </span>
  );
}
