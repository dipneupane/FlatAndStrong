"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  Banknote,
  Building2,
  Clock,
  MapPin,
  UserCog,
  CalendarCheck,
  Check,
  ChevronDown,
  Dumbbell,
  Eye,
  House,
  Mail,
  MonitorPlay,
  Repeat,
  Tag,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/landing/brand-logo";
import { cn } from "@/lib/utils";
import { COPY, DATA, fmt, type Lang } from "./content";
import {
  DISTRICT_COLOR,
  DistrictSplit,
  KeepBar,
  MunicipalityBars,
  PairBars,
  PriceLadder,
  RetentionChart,
} from "./charts";

export type Audience = "trainer" | "gym";

const PATH: Record<Audience, string> = { trainer: "/partners/trainers", gym: "/partners/gyms" };
const ROLE_ICON = {
  online: MonitorPlay,
  home: House,
  gym: Dumbbell,
  book: CalendarCheck,
  check: UserCheck,
  swap: Repeat,
} as const;
const INSIGHT_ICON = { people: Users, eye: Eye, tag: Tag } as const;
const CONTROL_ICON = { price: Banknote, clock: Clock, pin: MapPin } as const;
const CONTACT_EMAIL = "flatandstrong@absolvis.com";
const LINKEDIN = "https://linkedin.com/in/dipneupane";

const withLang = (path: string, lang: Lang) =>
  lang === "ne" ? `${path}${path.includes("?") ? "&" : "?"}lang=ne` : path;

export function PartnerBriefing({ audience, initialLang }: { audience: Audience; initialLang: Lang }) {
  const [lang, setLang] = useState<Lang>(initialLang);
  const c = COPY[lang];
  const a = c[audience];
  const other: Audience = audience === "trainer" ? "gym" : "trainer";
  const ne = lang === "ne";
  const npr = ne ? "रु" : "NPR";

  const switchLang = (next: Lang) => {
    setLang(next);
    // Keep the choice in the URL so a shared link opens in the same language.
    const url = new URL(window.location.href);
    if (next === "ne") url.searchParams.set("lang", "ne");
    else url.searchParams.delete("lang");
    window.history.replaceState(null, "", url);
  };

  const outsideCore = DATA.valleyTotal - DATA.municipalities[0].pop;
  const ltv = (churn: number) => Math.round(DATA.avgFee / churn / 500) * 500;
  const ltvTrad = ltv(DATA.churn.traditional);
  const ltvEng = ltv(DATA.churn.engaged);
  const exTotal = audience === "trainer" ? DATA.ptFee : DATA.avgFee;
  const exCut = audience === "trainer" ? DATA.trainerFirstCut : DATA.gymFirstCut;

  const sectionTitle = cn(
    "mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl",
    ne ? "leading-snug" : "leading-tight",
  );
  const eyebrow = "text-xs font-semibold uppercase tracking-widest text-fs-yellow-deep";
  const card = "rounded-3xl border border-neutral-200 bg-white p-6 sm:p-7";
  const navKeys = ["role", "deal", "market", "competition", "retention", "next"] as const;

  return (
    <div
      lang={lang}
      className={cn(
        "min-h-dvh bg-neutral-50 text-fs-black",
        ne &&
          "[font-family:var(--font-deva),sans-serif] [&_.font-display]:[font-family:var(--font-deva),sans-serif]",
      )}
    >
      {/* ── Top bar ─────────────────────────────────────────── */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-fs-black/90 text-white backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link href={withLang("/partners", lang)} aria-label="Flat&Strong partners">
            <BrandLogo size={30} tone="light" />
          </Link>
          <nav className="hidden items-center gap-5 text-sm text-white/70 xl:flex">
            {navKeys.map((k) => (
              <a key={k} href={`#${k}`} className="hover:text-white">
                {c.nav[k]}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link
              href={withLang(PATH[other], lang)}
              className="hidden rounded-full border border-white/15 px-3 py-1.5 text-xs font-semibold text-white/80 hover:bg-white/10 sm:inline-flex"
            >
              {a.switchLabel} →
            </Link>
            <div
              role="group"
              aria-label="Language"
              className="flex rounded-full border border-white/15 bg-white/5 p-1 text-xs font-semibold"
            >
              {(["en", "ne"] as Lang[]).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => switchLang(l)}
                  aria-pressed={lang === l}
                  className={cn(
                    "rounded-full px-3.5 py-2.5 transition",
                    lang === l ? "bg-fs-yellow text-fs-black" : "text-white/70 hover:text-white",
                  )}
                >
                  {COPY[l].langLabel}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-fs-black text-white">
        <div className="absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-fs-yellow/20 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pt-20">
          <div className="flex flex-wrap items-center gap-3 text-xs text-white/70">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1">
              {audience === "trainer" ? <Dumbbell className="h-3.5 w-3.5 text-fs-yellow" /> : <Building2 className="h-3.5 w-3.5 text-fs-yellow" />}
              {c.hero.badge}
            </span>
            <span>{c.hero.readTime}</span>
          </div>
          <h1
            className={cn(
              "mt-6 max-w-4xl font-display text-4xl font-bold sm:text-5xl md:text-6xl",
              ne ? "leading-tight" : "leading-[1.02]",
            )}
          >
            {a.hero.title1}
            <br />
            <span className="text-fs-yellow">{a.hero.title2}</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base text-white/70 sm:text-lg">{a.hero.sub}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {DATA.districts.map((d) => (
              <span key={d.key} className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-sm">
                <span className={cn("h-2.5 w-2.5 rounded-full", d.key === "ktm" ? "bg-white" : DISTRICT_COLOR[d.key])} />
                {c.market.districts[d.key]}
              </span>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
            {c.hero.kpis.map((k, i) => (
              <div
                key={k.label}
                className={cn(
                  "rounded-2xl border p-5",
                  i === 3 ? "border-fs-yellow bg-fs-yellow text-fs-black" : "border-white/10 bg-white/5",
                )}
              >
                <div className="font-display text-2xl font-bold min-[400px]:text-3xl sm:text-4xl">{k.value}</div>
                <div className={cn("mt-2 text-sm", i === 3 ? "text-fs-black/80" : "text-white/65")}>{k.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-medium text-white/90">{a.hero.ask}</p>
            <Link
              href={withLang(`/partners/apply?type=${audience}`, lang)}
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-fs-yellow px-5 py-3 text-sm font-semibold text-fs-black shadow-fs-glow transition hover:bg-fs-yellow-deep"
            >
              {a.hero.cta}
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl space-y-20 px-4 py-16 sm:px-6 sm:py-20">
        {/* ── Role / how bookings work ──────────────────────── */}
        <section id="role" className="scroll-mt-20">
          <span className={eyebrow}>{a.role.eyebrow}</span>
          <h2 className={cn(sectionTitle, "max-w-3xl")}>{a.role.title}</h2>
          <p className="mt-3 max-w-3xl text-neutral-600">{a.role.lead}</p>
          {audience === "trainer" ? <TrainerModes lang={lang} /> : <GymOverflow lang={lang} />}
          <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-fs-yellow-soft px-4 py-2 text-sm font-semibold">
            <Check className="h-4 w-4" /> {a.role.note}
          </p>

          {/* Partner controls their own terms from the profile page */}
          <div className="mt-8 rounded-3xl border-2 border-dashed border-fs-yellow-deep bg-white p-6 sm:p-7">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-fs-black text-fs-yellow">
                <UserCog className="h-5 w-5" />
              </span>
              <h3 className="font-display text-xl font-bold">{a.control.title}</h3>
            </div>
            <div className={cn("mt-5 grid gap-4", a.control.items.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2")}>
              {a.control.items.map((it) => {
                const Icon = CONTROL_ICON[it.icon as keyof typeof CONTROL_ICON];
                return (
                  <div key={it.title} className="flex gap-3 rounded-2xl bg-fs-yellow-tint p-4">
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-fs-yellow-deep" />
                    <div>
                      <div className="font-semibold">{it.title}</div>
                      <div className="text-sm text-neutral-600">{it.text}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Deal ───────────────────────────────────────────── */}
        <section id="deal" className="scroll-mt-20">
          <span className={eyebrow}>{c.deal.eyebrow}</span>
          <h2 className={cn(sectionTitle, "max-w-3xl")}>{a.dealTitle}</h2>

          <ol className="mt-8 grid gap-3 md:grid-cols-4">
            {a.flow.map((f, i) => (
              <li
                key={f.title}
                className={cn(
                  "rounded-2xl p-5",
                  i === 2 ? "bg-fs-yellow" : i === 3 ? "bg-fs-black text-white" : "border border-neutral-200 bg-white",
                )}
              >
                <span
                  className={cn(
                    "grid h-8 w-8 place-items-center rounded-full text-sm font-bold",
                    i === 3 ? "bg-fs-yellow text-fs-black" : "bg-fs-black text-white",
                  )}
                >
                  {fmt(i + 1, lang)}
                </span>
                <div className="mt-3 font-display font-bold">{f.title}</div>
                <div className={cn("mt-1 text-sm", i === 3 ? "text-white/70" : "text-neutral-700")}>{f.text}</div>
              </li>
            ))}
          </ol>

          <div className={cn(card, "mt-6")}>
            <h3 className="text-sm font-semibold text-neutral-500">{c.deal.timelineTitle}</h3>
            <div className="mt-4 grid grid-cols-4 gap-1.5 sm:grid-cols-6">
              {Array.from({ length: 6 }, (_, i) => (
                <div key={i} className={cn("text-center", i >= 4 && "hidden sm:block")}>
                  <div
                    className={cn(
                      "flex h-14 items-center justify-center rounded-lg px-1 text-[11px] font-semibold leading-tight sm:text-xs",
                      i === 0
                        ? "bg-fs-yellow"
                        : "bg-[repeating-linear-gradient(45deg,#fef9c3_0_6px,#fffbea_6px_12px)] text-neutral-700",
                    )}
                  >
                    {i === 0 ? c.deal.commission : i === 1 ? c.deal.fixedFee : ""}
                  </div>
                  <div className="mt-1.5 text-[11px] text-neutral-500">
                    {i === 0 ? c.deal.m1 : i === 1 ? c.deal.mN : fmt(i + 1, lang)}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-neutral-500">{c.deal.feeNote}</p>
          </div>

          {/* Benefits + terms for this audience only */}
          <div className="mt-6 overflow-hidden rounded-3xl border-2 border-fs-black bg-white">
            <div className="bg-fs-black px-6 py-5 text-white sm:px-8">
              <div className="font-display text-2xl font-bold">{a.headline}</div>
            </div>
            <div className="grid gap-px bg-neutral-200 sm:grid-cols-2 lg:grid-cols-4">
              {a.pillars.map((p, i) => (
                <div key={p.title} className="bg-white p-6">
                  <div className="flex items-center gap-2">
                    <span className="grid h-7 w-7 place-items-center rounded-lg bg-fs-yellow text-xs font-bold">
                      {fmt(i + 1, lang)}
                    </span>
                    <span className="font-display font-bold">{p.title}</span>
                  </div>
                  <ul className="mt-3 space-y-2 text-sm text-neutral-700">
                    {p.items.map((it) => (
                      <li key={it} className="flex gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-fs-yellow-deep" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="grid gap-6 border-t border-neutral-200 p-6 sm:p-8 lg:grid-cols-3">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-widest text-neutral-500">{c.deal.youPay}</h4>
                <ul className="mt-3 space-y-2 text-sm">
                  {a.pay.map((p, i) => (
                    <li key={p} className="flex gap-2">
                      <span
                        className={cn(
                          "mt-1 h-3 w-3 shrink-0 rounded-sm",
                          i === 0 ? "bg-fs-yellow" : "bg-[repeating-linear-gradient(45deg,#facc15_0_3px,#fef9c3_3px_6px)]",
                        )}
                      />
                      <span className={i === 0 ? "font-semibold" : ""}>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-widest text-neutral-500">{c.deal.youDont}</h4>
                <ul className="mt-3 space-y-2 text-sm">
                  {a.free.map((p) => (
                    <li key={p} className="flex gap-2">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-neutral-400" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-widest text-neutral-500">{a.exampleTitle}</h4>
                <div className="mt-3 space-y-4">
                  <KeepBar
                    label={c.deal.m1}
                    total={exTotal}
                    platform={exTotal * exCut}
                    platformLabel={c.deal.commission}
                    keepLabel={a.youKeep}
                    lang={lang}
                  />
                  <KeepBar
                    label={c.deal.mN}
                    total={exTotal}
                    platform={null}
                    platformLabel={c.deal.fixedFee}
                    keepLabel={a.youKeep}
                    lang={lang}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className={cn(card, "mt-6")}>
            <h3 className="text-sm font-semibold text-neutral-500">{c.deal.statusTitle}</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {c.deal.status.map((s) => (
                <span key={s.label} className="inline-flex items-center gap-2 rounded-full border border-neutral-200 px-3 py-1.5 text-sm">
                  <span
                    className={cn(
                      "h-2 w-2 rounded-full",
                      s.s === "live" ? "bg-green-500" : s.s === "rolling" ? "bg-fs-yellow-deep" : "bg-neutral-300",
                    )}
                  />
                  {s.label}
                  <span className="text-xs text-neutral-500">
                    · {c.deal.statusLabels[s.s as keyof typeof c.deal.statusLabels]}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── Market ─────────────────────────────────────────── */}
        <section id="market" className="scroll-mt-20">
          <span className={eyebrow}>{c.market.eyebrow}</span>
          <h2 className={sectionTitle}>{c.market.title}</h2>

          <div className="mt-8 grid gap-6 lg:grid-cols-5">
            <div className={cn(card, "lg:col-span-3")}>
              <h3 className="text-sm font-semibold text-neutral-500">{c.market.districtsTitle}</h3>
              <div className="mt-4">
                <DistrictSplit c={c} lang={lang} />
              </div>
              <div className="mt-8 border-t border-neutral-100 pt-6">
                <h3 className="mb-4 text-sm font-semibold text-neutral-500">{c.market.muniTitle}</h3>
                <MunicipalityBars c={c} lang={lang} />
              </div>
            </div>
            <div className="flex flex-col gap-6 lg:col-span-2">
              <div className="rounded-3xl bg-fs-black p-7 text-white">
                <div className="font-display text-5xl font-bold text-fs-yellow tabular-nums">
                  {ne
                    ? `${fmt(outsideCore / 100000, lang, { maximumFractionDigits: 1 })} लाख`
                    : `${fmt(outsideCore / 1_000_000, lang, { maximumFractionDigits: 2 })}M`}
                </div>
                <div className="mt-1 font-semibold">{c.market.outsideCore}</div>
                <p className="mt-3 text-sm text-white/65">{c.market.outsideCoreNote}</p>
              </div>
              <div className={card}>
                <h3 className="mb-4 text-sm font-semibold text-neutral-500">{c.market.healthTitle}</h3>
                <PairBars
                  max={40}
                  unit="%"
                  items={[
                    { label: c.market.metro, value: DATA.overweight.metro, display: fmt(DATA.overweight.metro, lang), strong: true },
                    { label: c.market.rural, value: DATA.overweight.rural, display: fmt(DATA.overweight.rural, lang) },
                  ]}
                />
                <p className="mt-4 text-sm text-neutral-600">{c.market.healthNote}</p>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className={card}>
              <h3 className="mb-4 text-sm font-semibold text-neutral-500">{c.market.payTitle}</h3>
              <PairBars
                max={DATA.payments.qrNow}
                items={[
                  { label: c.market.payThen, value: DATA.payments.qrThen, display: fmt(DATA.payments.qrThen, lang) },
                  { label: c.market.payNow, value: DATA.payments.qrNow, display: fmt(DATA.payments.qrNow, lang), strong: true },
                ]}
              />
              <p className="mt-4 text-sm text-neutral-600">{c.market.payNote}</p>
            </div>
            <div className={card}>
              <h3 className="mb-5 text-sm font-semibold text-neutral-500">{c.market.priceTitle}</h3>
              <PriceLadder c={c} lang={lang} />
              <p className="mt-5 rounded-xl bg-fs-yellow-tint p-3 text-sm text-neutral-700">
                <strong>{c.market.ptLabel}:</strong> {c.market.ptNote}
              </p>
            </div>
          </div>
        </section>

        {/* ── Competition ───────────────────────────────────── */}
        <section id="competition" className="scroll-mt-20">
          <span className={eyebrow}>{c.competition.eyebrow}</span>
          <h2 className={sectionTitle}>{c.competition.title}</h2>

          <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
            {c.competition.stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-neutral-200 bg-white p-5">
                <div className="font-display text-3xl font-bold">{s.value}</div>
                <div className="mt-1 text-sm text-neutral-600">{s.label}</div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-neutral-600">{c.competition.brands}</p>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <div className={card}>
              <h3 className="text-sm font-semibold text-neutral-500">{c.competition.insightsTitle}</h3>
              <ul className="mt-5 space-y-5">
                {c.competition.insights.map((it) => {
                  const Icon = INSIGHT_ICON[it.icon as keyof typeof INSIGHT_ICON];
                  return (
                    <li key={it.title} className="flex gap-4">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-fs-yellow">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <div className="font-display font-bold">{it.title}</div>
                        <div className="text-sm text-neutral-600">{it.text}</div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className={card}>
              <h3 className="text-sm font-semibold text-neutral-500">{c.competition.oldWayTitle}</h3>
              <ul className="mt-5 divide-y divide-neutral-100">
                {c.competition.oldWay.map((r) => (
                  <li key={r.old} className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 py-2.5 text-sm">
                    <span className="font-semibold">{r.old}</span>
                    <ArrowRight className="h-4 w-4 text-neutral-300" />
                    <span className="flex items-start gap-1.5 text-neutral-600">
                      <X className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                      {r.why}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── Retention ─────────────────────────────────────── */}
        <section id="retention" className="scroll-mt-20">
          <span className={eyebrow}>{c.retention.eyebrow}</span>
          <h2 className={sectionTitle}>{c.retention.title}</h2>

          <div className="mt-8 grid gap-6 lg:grid-cols-5">
            <div className={cn(card, "lg:col-span-3")}>
              <h3 className="mb-3 text-sm font-semibold text-neutral-500">{c.retention.chartTitle}</h3>
              <RetentionChart c={c} lang={lang} />
              <p className="mt-4 rounded-xl bg-fs-yellow-tint p-3 text-sm text-neutral-700">{c.retention.callout}</p>
            </div>
            <div className={cn(card, "lg:col-span-2")}>
              <h3 className="text-sm font-semibold text-neutral-500">{c.retention.ltvTitle}</h3>
              <div className="mt-6 space-y-5">
                {[
                  { label: c.retention.ltvTraditional, v: ltvTrad, strong: false },
                  { label: c.retention.ltvEngaged, v: ltvEng, strong: true },
                ].map((r) => (
                  <div key={r.label}>
                    <div className="mb-1 flex justify-between text-sm">
                      <span className="text-neutral-600">{r.label}</span>
                      <span className="font-display text-xl font-bold tabular-nums">
                        {npr} {fmt(r.v, lang)}
                      </span>
                    </div>
                    <div className="h-8 rounded-lg bg-neutral-100">
                      <div
                        className={cn("h-8 rounded-lg", r.strong ? "bg-fs-yellow" : "bg-neutral-300")}
                        style={{ width: `${(r.v / ltvEng) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-6 font-display text-lg font-bold">{c.retention.ltvNote}</p>
              <p className="mt-2 text-xs text-neutral-500">{c.retention.scenario}</p>
            </div>
          </div>
        </section>

        {/* ── Next steps ────────────────────────────────────── */}
        <section id="next" className="scroll-mt-20">
          <span className={eyebrow}>{c.next.eyebrow}</span>
          <h2 className={sectionTitle}>{a.nextTitle}</h2>

          <ol className="mt-8 grid gap-3 md:grid-cols-4">
            {c.next.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-neutral-200 bg-white p-5">
                <div className="flex items-center justify-between">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-fs-black text-sm font-bold text-white">
                    {fmt(i + 1, lang)}
                  </span>
                  <span className="rounded-full bg-fs-yellow-soft px-2.5 py-1 text-xs font-semibold">{s.when}</span>
                </div>
                <div className="mt-3 font-display font-bold">{s.title}</div>
                <div className="mt-1 text-sm text-neutral-600">{s.text}</div>
              </li>
            ))}
          </ol>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <div className={card}>
              <h3 className="text-sm font-semibold text-neutral-500">{c.next.perksTitle}</h3>
              <ul className="mt-4 space-y-3">
                {a.perks.map((p) => (
                  <li key={p} className="flex items-start gap-3">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-fs-yellow">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col justify-between rounded-3xl bg-fs-black p-7 text-white">
              <div>
                <div className="font-display text-4xl font-bold text-fs-yellow">{c.next.contactTitle}</div>
                <div className="mt-2 text-white/80">{c.next.contactName}</div>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={withLang(`/partners/apply?type=${audience}`, lang)}
                  className="inline-flex items-center gap-2 rounded-full bg-fs-yellow px-5 py-3 text-sm font-semibold text-fs-black hover:bg-fs-yellow-deep"
                >
                  {a.hero.cta} <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold hover:bg-white/10"
                >
                  <Mail className="h-4 w-4" /> {CONTACT_EMAIL}
                </a>
                <a
                  href={LINKEDIN}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold hover:bg-white/10"
                >
                  LinkedIn <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <details className="group mt-8 rounded-2xl border border-neutral-200 bg-white p-5">
            <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold">
              {c.next.sourcesTitle}
              <ChevronDown className="h-4 w-4 transition group-open:rotate-180" />
            </summary>
            <ol className="mt-4 list-decimal space-y-1.5 pl-5 text-xs text-neutral-600">
              {c.next.sources.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </details>
        </section>
      </main>

      <footer className="border-t border-neutral-200">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-6 text-sm text-neutral-500 sm:px-6">
          <BrandLogo size={26} />
          <Link href={withLang(PATH[other], lang)} className="py-2.5 font-semibold hover:text-fs-black">
            {a.switchLabel} →
          </Link>
        </div>
      </footer>
    </div>
  );
}

/** Trainer page: the three ways a founding trainer is assigned clients. */
function TrainerModes({ lang }: { lang: Lang }) {
  const cards = COPY[lang].trainer.role.cards;
  return (
    <div className="mt-8 grid gap-4 md:grid-cols-3">
      {cards.map((m, i) => {
        const Icon = ROLE_ICON[m.icon as keyof typeof ROLE_ICON];
        return (
          <div
            key={m.title}
            className={cn(
              "rounded-3xl p-6",
              i === 2 ? "bg-fs-black text-white" : "border border-neutral-200 bg-white",
            )}
          >
            <span
              className={cn(
                "grid h-12 w-12 place-items-center rounded-2xl",
                i === 2 ? "bg-fs-yellow text-fs-black" : "bg-fs-yellow-soft",
              )}
            >
              <Icon className="h-6 w-6" />
            </span>
            <div className="mt-4 font-display text-xl font-bold">{m.title}</div>
            <p className={cn("mt-1 text-sm", i === 2 ? "text-white/70" : "text-neutral-600")}>{m.text}</p>
          </div>
        );
      })}
    </div>
  );
}

type RoleCard = { icon: string; title: string; text: string };

function FlowBox({ item, className, dark }: { item: RoleCard; className?: string; dark?: boolean }) {
  const Icon = ROLE_ICON[item.icon as keyof typeof ROLE_ICON];
  return (
    <div className={cn("flex items-start gap-3 rounded-2xl p-5", className)}>
      <span
        className={cn(
          "grid h-10 w-10 shrink-0 place-items-center rounded-xl",
          dark ? "bg-fs-yellow text-fs-black" : "bg-white",
        )}
      >
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <div className="font-display font-bold">{item.title}</div>
        <div className={cn("mt-0.5 text-sm", dark ? "text-white/70" : "text-neutral-700")}>{item.text}</div>
      </div>
    </div>
  );
}

function FlowArrow() {
  return (
    <div className="flex items-center justify-center text-neutral-400">
      <ArrowDown className="h-6 w-6 lg:-rotate-90" />
    </div>
  );
}

/** Gym page: in-house trainer first, independent trainer only for overflow. */
function GymOverflow({ lang }: { lang: Lang }) {
  const [book, yes, no, end] = COPY[lang].gym.role.cards;
  const ne = lang === "ne";
  return (
    <div className="mt-8 grid items-center gap-3 lg:grid-cols-[1fr_auto_1.4fr_auto_1fr]">
      <FlowBox item={book} className="border border-neutral-200 bg-white" />
      <FlowArrow />
      <div className="grid gap-4">
        <div className="relative">
          <span className="absolute -top-2.5 left-4 z-10 rounded-full bg-green-600 px-2 py-0.5 text-[11px] font-bold uppercase text-white">
            {ne ? "पहिलो" : "1st"}
          </span>
          <FlowBox item={yes} className="bg-fs-black text-white" dark />
        </div>
        <div className="relative">
          <span className="absolute -top-2.5 left-4 z-10 rounded-full bg-fs-yellow-deep px-2 py-0.5 text-[11px] font-bold uppercase text-fs-black">
            {ne ? "दोस्रो" : "2nd"}
          </span>
          <FlowBox
            item={no}
            className="border border-dashed border-fs-yellow-deep bg-[repeating-linear-gradient(45deg,#fffbea_0_8px,#fef9c3_8px_16px)]"
          />
        </div>
      </div>
      <FlowArrow />
      <FlowBox item={end} className="bg-fs-yellow" />
    </div>
  );
}
