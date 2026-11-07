import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, Dumbbell } from "lucide-react";
import { BrandLogo } from "@/components/landing/brand-logo";
import { cn } from "@/lib/utils";
import { CHOOSER, type Lang } from "./content";

export const metadata: Metadata = {
  title: { absolute: "Partner Briefing — Flat&Strong" },
  description: "Kathmandu Valley partner briefings for independent trainers and gym owners.",
};

/** Chooser: sends independent trainers and gym owners to their own briefing page. */
export default async function PartnersPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const lang: Lang = (await searchParams).lang === "ne" ? "ne" : "en";
  const c = CHOOSER[lang];
  const q = lang === "ne" ? "?lang=ne" : "";
  const options = [
    { href: `/partners/trainers${q}`, Icon: Dumbbell, ...c.trainer },
    { href: `/partners/gyms${q}`, Icon: Building2, ...c.gym },
  ];

  return (
    <main
      lang={lang}
      className={cn(
        "relative min-h-dvh overflow-hidden bg-fs-black text-white",
        lang === "ne" &&
          "[font-family:var(--font-deva),sans-serif] [&_.font-display]:[font-family:var(--font-deva),sans-serif]",
      )}
    >
      <div className="absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-fs-yellow/20 blur-3xl" />
      <div className="relative mx-auto max-w-5xl px-4 py-6 sm:px-6">
        <div className="flex items-center justify-between">
          <BrandLogo size={30} tone="light" />
          <div className="flex rounded-full border border-white/15 bg-white/5 p-1 text-xs font-semibold">
            {(["en", "ne"] as Lang[]).map((l) => (
              <Link
                key={l}
                href={l === "ne" ? "/partners?lang=ne" : "/partners"}
                className={cn(
                  "rounded-full px-3.5 py-2.5",
                  lang === l ? "bg-fs-yellow text-fs-black" : "text-white/70 hover:text-white",
                )}
              >
                {l === "en" ? "English" : "नेपाली"}
              </Link>
            ))}
          </div>
        </div>

        <h1 className="mt-20 font-display text-4xl font-bold leading-tight sm:text-6xl">{c.title}</h1>
        <p className="mt-4 max-w-2xl text-white/70 sm:text-lg">{c.sub}</p>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {options.map(({ href, Icon, title, text }, i) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "group flex flex-col rounded-3xl p-7 transition",
                i === 0 ? "bg-fs-yellow text-fs-black" : "border border-white/15 bg-white/5 hover:bg-white/10",
              )}
            >
              <span
                className={cn(
                  "grid h-12 w-12 place-items-center rounded-2xl",
                  i === 0 ? "bg-fs-black text-fs-yellow" : "bg-fs-yellow text-fs-black",
                )}
              >
                <Icon className="h-6 w-6" />
              </span>
              <span className="mt-6 font-display text-2xl font-bold">{title}</span>
              <span className={cn("mt-2 flex-1", i === 0 ? "text-fs-black/75" : "text-white/70")}>{text}</span>
              <span className="mt-6 inline-flex items-center gap-2 font-semibold">
                {c.open} <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
