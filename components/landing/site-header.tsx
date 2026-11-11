"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "./brand-logo";

const NAV_LINKS = [
  { href: "/#features", label: "Features" },
  { href: "/#how", label: "How it works" },
  { href: "/#get-the-app", label: "Get the app" },
];

/**
 * Sticky-on-load top nav for the landing page. Overlays the dark hero
 * so the menu links + CTA stay readable against either tone. Collapses to a
 * hamburger sheet on mobile.
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 text-white sm:px-6 sm:py-5">
        <Link href="/" aria-label="Flat&Strong home" onClick={() => setOpen(false)}>
          <BrandLogo size={36} tone="light" />
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-white/70 md:flex">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-white">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/onboarding"
            className="rounded-full bg-fs-yellow px-4 py-2 text-xs font-semibold text-fs-black transition hover:bg-fs-yellow-deep sm:px-5 sm:text-sm"
          >
            Get started
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="grid h-10 w-10 place-items-center rounded-full text-white transition hover:bg-white/10 md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu sheet */}
      {open && (
        <nav className="mx-4 rounded-2xl border border-white/10 bg-fs-black/95 p-2 backdrop-blur md:hidden">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-4 py-3 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
