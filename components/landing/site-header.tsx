"use client";

import Link from "next/link";
import { BrandLogo } from "./brand-logo";

/**
 * Sticky-on-load top nav for the landing page. Overlays the dark hero
 * so the menu links + CTA stay readable against either tone.
 */
export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 text-white sm:px-6 sm:py-5">
        <Link href="/" aria-label="Flat & Strong home">
          <BrandLogo size={36} className="text-white" />
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-white/70 md:flex">
          <a href="#features" className="hover:text-white">
            Features
          </a>
          <a href="#how" className="hover:text-white">
            How it works
          </a>
          <a href="#download" className="hover:text-white">
            Download
          </a>
        </nav>

        <Link
          href="/onboarding"
          className="rounded-full bg-fs-yellow px-4 py-2 text-xs font-semibold text-fs-black transition hover:bg-fs-yellow-deep sm:px-5 sm:text-sm"
        >
          Get started
        </Link>
      </div>
    </header>
  );
}
