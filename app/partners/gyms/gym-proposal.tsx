"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { BrandLogo } from "@/components/landing/brand-logo";
import { cn } from "@/lib/utils";
import { COPY, fmt, type Lang } from "../content";
import { RetentionChart } from "../charts";
import { GYM_COPY, GYM_DATA } from "./gym-content";

const CONTACT_EMAIL = "flatandstrong@gmail.com";
const LINKEDIN = "https://linkedin.com/in/dipneupane";
const INSTAGRAM = "https://www.instagram.com/flatandstrong";

const withLang = (path: string, lang: Lang) => (lang === "ne" ? `${path}${path.includes("?") ? "&" : "?"}lang=ne` : path);

/** The worked examples, from the rates (rounded to whole rupees). */
function examples() {
  const d = GYM_DATA;
  const membership = d.membershipPerMonth * d.months;
  const sessions = d.sessions * d.sessionPrice;
  const gymFee = (amount: number) => Math.round(amount * d.gymFee);
  const trainerFee = Math.round(sessions * d.trainerFee);
  const earnings = sessions - trainerFee;
  const facility = Math.round(earnings * d.facilityPercent);
  return {
    membership,
    sessions,
    membershipFee: gymFee(membership),
    membershipKept: membership - gymFee(membership),
    trainerFee,
    earnings,
    facility,
    total: membership + sessions,
  };
}

const SECTION_KEYS = ["what", "gets", "how", "money", "control", "why", "join"] as const;

export function GymProposal({ initialLang }: { initialLang: Lang }) {
  const [lang, setLang] = useState<Lang>(initialLang);
  const g = GYM_COPY[lang];
  const s = g.sections;
  const ne = lang === "ne";
  const rs = (n: number) => `${ne ? "रु" : "Rs"} ${fmt(n, lang)}`;
  const ex = examples();

  const switchLang = (next: Lang) => {
    setLang(next);
    // Keep the choice in the URL so a shared link opens in the same language.
    const url = new URL(window.location.href);
    if (next === "ne") url.searchParams.set("lang", "ne");
    else url.searchParams.delete("lang");
    window.history.replaceState(null, "", url);
  };

  // Worked examples written out line by line, so every number can be followed.
  const m = s.money;
  const pct = (p: number, amount: number) => m.pctOf(`${fmt(p, lang)}%`, rs(amount));
  const membershipCalc = `${fmt(GYM_DATA.months, lang)} ${m.monthsUnit} × ${rs(GYM_DATA.membershipPerMonth)}`;
  const trainingCalc = `${fmt(GYM_DATA.sessions, lang)} ${m.sessionsUnit} × ${rs(GYM_DATA.sessionPrice)}`;
  const fsBoth = `${pct(10, ex.membership)} (${rs(ex.membershipFee)}) + ${pct(15, ex.sessions)} (${rs(ex.trainerFee)})`;
  const row = (label: string, calc: string, amount: number, you = false): ExampleRow => ({ label, calc, amount: rs(amount), you });
  const workedExamples: ExampleProps[] = [
    {
      title: m.examples.membership,
      paid: [row(m.membershipWord, membershipCalc, ex.membership)],
      total: rs(ex.membership),
      split: [
        row(m.youReceive, pct(90, ex.membership), ex.membershipKept, true),
        row(m.fsKeeps, pct(10, ex.membership), ex.membershipFee),
      ],
    },
    {
      title: m.examples.inHouse,
      paid: [row(m.membershipWord, membershipCalc, ex.membership), row(m.trainingWord, trainingCalc, ex.sessions)],
      total: rs(ex.total),
      split: [
        row(
          m.youReceive,
          `${pct(90, ex.membership)} (${rs(ex.membershipKept)}) + ${pct(85, ex.sessions)} (${rs(ex.sessions - ex.trainerFee)})`,
          ex.total - ex.membershipFee - ex.trainerFee,
          true,
        ),
        row(m.fsKeeps, fsBoth, ex.membershipFee + ex.trainerFee),
      ],
      note: m.inHouseNote,
    },
    {
      title: m.examples.independent,
      paid: [row(m.membershipWord, membershipCalc, ex.membership), row(m.trainingWord, trainingCalc, ex.sessions)],
      total: rs(ex.total),
      split: [
        row(m.youReceive, `${pct(90, ex.membership)} (${rs(ex.membershipKept)}) + ${m.facilityWord} (${rs(ex.facility)})`, ex.membershipKept + ex.facility, true),
        row(m.trainerKeeps, `${rs(ex.sessions)} − ${rs(ex.trainerFee)} − ${rs(ex.facility)}`, ex.earnings - ex.facility),
        row(m.fsKeeps, fsBoth, ex.membershipFee + ex.trainerFee),
      ],
      note: m.independentNote(rs(ex.earnings)),
    },
  ];

  const prose = cn("text-[15px] text-neutral-700 sm:text-base", ne ? "leading-8" : "leading-7");
  const sectionNo = (k: (typeof SECTION_KEYS)[number]) => fmt(SECTION_KEYS.indexOf(k) + 1, lang).padStart(2, ne ? "०" : "0");

  return (
    <div
      lang={lang}
      className={cn(
        "min-h-dvh bg-white text-fs-black",
        ne && "[font-family:var(--font-deva),sans-serif] [&_.font-display]:[font-family:var(--font-deva),sans-serif]",
      )}
    >
      {/* ── Top bar ─────────────────────────────────────────── */}
      <header className="sticky top-0 z-30 border-b border-neutral-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link href={withLang("/partners", lang)} aria-label="Flat&Strong partners">
            <BrandLogo size={28} />
          </Link>
          <div className="flex items-center gap-2">
            <div role="group" aria-label="Language" className="flex rounded-full border border-neutral-200 p-1 text-xs font-semibold">
              {(["en", "ne"] as Lang[]).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => switchLang(l)}
                  aria-pressed={lang === l}
                  className={cn("rounded-full px-3.5 py-2 transition", lang === l ? "bg-fs-black text-white" : "text-neutral-500 hover:text-fs-black")}
                >
                  {GYM_COPY[l].langLabel}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 sm:px-6">
        {/* ── Cover ─────────────────────────────────────────── */}
        <div className="pb-12 pt-14 sm:pt-20">
          <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">{g.cover.kicker}</p>
          <h1 className={cn("mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl", ne ? "leading-tight" : "leading-[1.08]")}>
            {g.cover.title}
          </h1>
          <p className="mt-4 border-l-4 border-fs-yellow pl-4 text-lg font-medium text-neutral-800 sm:text-xl">{g.cover.subtitle}</p>
          <p className="mt-5 text-sm text-neutral-500">{g.cover.prepared}</p>

          <div className="mt-10 rounded-2xl bg-neutral-50 p-6 sm:p-8">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-neutral-500">{g.cover.summaryTitle}</h2>
            <ul className="mt-4 space-y-3">
              {g.cover.summary.map((line) => (
                <li key={line} className={cn("flex gap-3", prose)}>
                  <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-fs-yellow-deep" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label={g.cover.contentsTitle} className="mt-10">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-neutral-500">{g.cover.contentsTitle}</h2>
            <ol className="mt-3 grid gap-x-8 gap-y-1.5 text-sm sm:grid-cols-2">
              {SECTION_KEYS.map((k) => (
                <li key={k}>
                  <a href={`#${k}`} className="group flex gap-3 text-neutral-700 hover:text-fs-black">
                    <span className="font-mono text-neutral-400">{sectionNo(k)}</span>
                    <span className="group-hover:underline">{s[k].title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>

        {/* ── 01 What is Flat&Strong ───────────────────────── */}
        <Section id="what" no={sectionNo("what")} title={s.what.title} ne={ne}>
          {s.what.body.map((p) => (
            <p key={p} className={prose}>
              {p}
            </p>
          ))}
        </Section>

        {/* ── 02 What your gym gets ────────────────────────── */}
        <Section id="gets" no={sectionNo("gets")} title={s.gets.title} ne={ne}>
          <p className={prose}>{s.gets.intro}</p>
          <dl className="divide-y divide-neutral-200 border-y border-neutral-200">
            {s.gets.items.map((item) => (
              <div key={item.title} className="grid gap-1 py-4 sm:grid-cols-[13rem_1fr] sm:gap-6">
                <dt className="font-semibold">{item.title}</dt>
                <dd className={prose}>{item.text}</dd>
              </div>
            ))}
          </dl>
        </Section>

        {/* ── 03 How it works ──────────────────────────────── */}
        <Section id="how" no={sectionNo("how")} title={s.how.title} ne={ne}>
          <p className={prose}>{s.how.intro}</p>
          <ol className="space-y-4">
            {s.how.steps.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-neutral-300 text-xs font-semibold">
                  {fmt(i + 1, lang)}
                </span>
                <p className={cn(prose, "pt-0.5")}>
                  <span className="font-semibold text-fs-black">{step.title}</span> {step.text}
                </p>
              </li>
            ))}
          </ol>
          <h3 className="pt-4 font-semibold">{s.how.ptTitle}</h3>
          <p className={prose}>{s.how.ptBody}</p>
        </Section>

        {/* ── 04 The money ─────────────────────────────────── */}
        <Section id="money" no={sectionNo("money")} title={s.money.title} ne={ne}>
          <p className={prose}>{s.money.intro}</p>

          <div className="overflow-x-auto rounded-xl border border-neutral-200">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead className="bg-neutral-50 text-xs uppercase tracking-wide text-neutral-500">
                <tr>
                  {s.money.table.head.map((h) => (
                    <th key={h} scope="col" className="px-4 py-3 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 align-top">
                {s.money.table.rows.map(([what, fs, you]) => (
                  <tr key={what}>
                    <th scope="row" className="px-4 py-3 font-semibold">
                      {what}
                    </th>
                    <td className="px-4 py-3 text-neutral-700">{fs}</td>
                    <td className="px-4 py-3 text-neutral-700">{you}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="pt-4 font-semibold">{s.money.examplesTitle}</h3>
          <div className="space-y-5">
            {workedExamples.map((x, i) => (
              <Example key={x.title} no={fmt(i + 1, lang)} {...x} clientPays={m.clientPays} />
            ))}
          </div>

          <div className="space-y-5 pt-4">
            {[
              [s.money.facilityTitle, s.money.facilityBody],
              [s.money.renewalsTitle, s.money.renewals],
              [s.money.refundsTitle, s.money.refunds],
            ].map(([title, body]) => (
              <div key={title}>
                <h3 className="font-semibold">{title}</h3>
                <p className={cn(prose, "mt-1.5")}>{body}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* ── 05 You stay in control ───────────────────────── */}
        <Section id="control" no={sectionNo("control")} title={s.control.title} ne={ne}>
          <p className={prose}>{s.control.intro}</p>
          <dl className="divide-y divide-neutral-200 border-y border-neutral-200">
            {s.control.items.map((item) => (
              <div key={item.title} className="grid gap-1 py-4 sm:grid-cols-[13rem_1fr] sm:gap-6">
                <dt className="font-semibold">{item.title}</dt>
                <dd className={prose}>{item.text}</dd>
              </div>
            ))}
          </dl>
        </Section>

        {/* ── 06 Why now ───────────────────────────────────── */}
        <Section id="why" no={sectionNo("why")} title={s.why.title} ne={ne}>
          {s.why.body.map((p) => (
            <p key={p} className={prose}>
              {p}
            </p>
          ))}
          <figure className="rounded-xl border border-neutral-200 p-5 sm:p-6">
            <figcaption className="mb-4 text-sm font-semibold">{s.why.chartTitle}</figcaption>
            <RetentionChart c={COPY[lang]} lang={lang} />
            <p className="mt-3 text-xs text-neutral-500">{s.why.chartNote}</p>
          </figure>
          <p className="border-l-4 border-fs-yellow pl-4 font-display text-xl font-semibold">{s.why.closing}</p>
        </Section>

        {/* ── 07 Founding partner ──────────────────────────── */}
        <Section id="join" no={sectionNo("join")} title={s.join.title} ne={ne}>
          <p className={prose}>{s.join.body}</p>
          <ul className="space-y-2">
            {s.join.perks.map((perk) => (
              <li key={perk} className={cn("flex gap-3", prose)}>
                <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-fs-yellow-deep" />
                <span>{perk}</span>
              </li>
            ))}
          </ul>
          <p className={prose}>{s.join.closing}</p>

          <div className="flex flex-col gap-5 rounded-2xl bg-fs-black p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <p className="font-semibold">{s.join.contactName}</p>
              <p className="text-sm text-white/60">{s.join.contactRole}</p>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-white/80">
                <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-1.5 hover:text-white">
                  <Mail className="h-4 w-4" /> {CONTACT_EMAIL}
                </a>
                <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  LinkedIn
                </a>
                <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                  Instagram
                </a>
              </div>
            </div>
            <Link
              href={withLang("/partners/apply?type=gym", lang)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-fs-yellow px-5 py-3 text-sm font-semibold text-fs-black hover:bg-fs-yellow-deep"
            >
              {s.join.cta} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="pt-4">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-neutral-500">{s.join.sourcesTitle}</h3>
            <ol className="mt-2 list-decimal space-y-1 pl-5 text-xs text-neutral-500">
              {s.join.sources.map((src) => (
                <li key={src}>{src}</li>
              ))}
            </ol>
          </div>
        </Section>
      </main>

      <footer className="border-t border-neutral-200 py-8 text-center text-xs text-neutral-500">
        © {fmt(2026, lang)} Flat&Strong · flatandstrong.com ·{" "}
        <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="hover:text-fs-black hover:underline">
          @flatandstrong
        </a>
      </footer>
    </div>
  );
}

function Section({ id, no, title, ne, children }: { id: string; no: string; title: string; ne: boolean; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-neutral-200 py-12 sm:py-14">
      <div className="flex items-baseline gap-4">
        <span className="font-mono text-sm font-semibold text-fs-yellow-deep">{no}</span>
        <h2 className={cn("font-display text-2xl font-bold tracking-tight sm:text-3xl", ne ? "leading-snug" : "leading-tight")}>{title}</h2>
      </div>
      <div className="mt-6 space-y-5">{children}</div>
    </section>
  );
}

type ExampleRow = { label: string; calc: string; amount: string; you?: boolean };
type ExampleProps = { title: string; paid: ExampleRow[]; total: string; split: ExampleRow[]; note?: string };

/** One worked example, laid out like a receipt: what the client pays, then where every rupee goes. */
function Example({ no, title, paid, total, split, note, clientPays }: ExampleProps & { no: string; clientPays: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-neutral-200">
      <div className="flex items-start gap-3 bg-neutral-50 px-4 py-3 sm:px-5">
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-fs-black text-xs font-semibold text-white">{no}</span>
        <p className="font-semibold">{title}</p>
      </div>
      <dl className="px-4 py-3 text-sm sm:px-5">
        {paid.map((r) => (
          <Line key={r.label} {...r} />
        ))}
        <div className="mt-1 flex items-baseline justify-between gap-4 border-t border-neutral-300 pt-2 font-semibold">
          <dt>{clientPays}</dt>
          <dd className="tabular-nums">{total}</dd>
        </div>
      </dl>
      <dl className="space-y-1 border-t border-dashed border-neutral-300 px-4 py-3 text-sm sm:px-5">
        {split.map((r) => (
          <Line key={r.label} {...r} />
        ))}
      </dl>
      {note && <p className="border-t border-neutral-200 px-4 py-3 text-sm text-neutral-600 sm:px-5">{note}</p>}
    </div>
  );
}

function Line({ label, calc, amount, you }: ExampleRow) {
  return (
    <div className={cn("flex items-baseline justify-between gap-4 py-1", you && "-mx-2 rounded-lg bg-fs-yellow-tint px-2 py-2 font-semibold")}>
      <dt>
        {label}
        <span className={cn("block text-xs", you ? "font-normal text-neutral-700" : "text-neutral-500")}>{calc}</span>
      </dt>
      <dd className={cn("shrink-0 tabular-nums", you && "text-base")}>{amount}</dd>
    </div>
  );
}
