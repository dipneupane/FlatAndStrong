"use client";

import Link from "next/link";
import { BrandLogo } from "@/components/landing/brand-logo";

interface WizardHeaderProps {
  stepLabel: string;
  progressPct: number;
}

/**
 * Sticky onboarding header — logo + step label + exit + progress bar.
 */
export function WizardHeader({ stepLabel, progressPct }: WizardHeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" aria-label="Flat & Strong home">
          <BrandLogo size={32} />
        </Link>
        <div className="text-xs text-neutral-500">{stepLabel}</div>
        <Link
          href="/"
          className="text-sm text-neutral-500 transition hover:text-fs-black"
        >
          Exit
        </Link>
      </div>
      <div className="relative h-1 bg-neutral-100">
        <div
          className="h-full bg-fs-yellow transition-all duration-300"
          style={{ width: `${progressPct}%` }}
          aria-hidden
        />
      </div>
    </header>
  );
}
