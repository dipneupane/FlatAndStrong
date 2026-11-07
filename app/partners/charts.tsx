"use client";

import { cn } from "@/lib/utils";
import { DATA, fmt, type Copy, type Lang } from "./content";

/* Brand-palette series colours. Each district/series also carries a text label,
 * so colour is never the only cue. */
export const DISTRICT_COLOR: Record<string, string> = {
  ktm: "bg-fs-black",
  ltp: "bg-fs-yellow",
  bkt: "bg-neutral-400",
};

function compact(n: number, lang: Lang) {
  // EN: 2.02M · NE: २०.२ लाख
  if (lang === "ne") return `${fmt(n / 100000, lang, { maximumFractionDigits: 1 })} लाख`;
  return `${fmt(n / 1_000_000, lang, { maximumFractionDigits: 2 })}M`;
}

/** 100% bar of the Valley population split by district. */
export function DistrictSplit({ c, lang }: { c: Copy; lang: Lang }) {
  const total = DATA.valleyTotal;
  return (
    <div>
      <div className="flex h-14 overflow-hidden rounded-2xl">
        {DATA.districts.map((d) => (
          <div
            key={d.key}
            className={cn("flex items-center justify-center", DISTRICT_COLOR[d.key])}
            style={{ width: `${(d.pop / total) * 100}%` }}
            title={`${c.market.districts[d.key as keyof typeof c.market.districts]}: ${fmt(d.pop, lang)}`}
          >
            <span
              className={cn(
                "text-sm font-bold",
                d.key === "ktm" ? "text-white" : "text-fs-black",
              )}
            >
              {fmt(Math.round((d.pop / total) * 100), lang)}%
            </span>
          </div>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-3 gap-3">
        {DATA.districts.map((d) => (
          <div key={d.key} className="flex items-start gap-2">
            <span className={cn("mt-1.5 h-3 w-3 shrink-0 rounded-sm", DISTRICT_COLOR[d.key])} />
            <div>
              <div className="text-sm font-semibold">
                {c.market.districts[d.key as keyof typeof c.market.districts]}
              </div>
              <div className="font-display text-xl font-bold tabular-nums">{compact(d.pop, lang)}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Horizontal bars of the ten largest municipalities, coloured by district. */
export function MunicipalityBars({ c, lang }: { c: Copy; lang: Lang }) {
  const max = DATA.municipalities[0].pop;
  return (
    <ul className="space-y-2">
      {DATA.municipalities.map((m) => (
        <li key={m.key} className="grid grid-cols-[8.5rem_1fr] items-center gap-3 sm:grid-cols-[10rem_1fr]">
          <span className="truncate text-sm text-neutral-700">
            {c.market.municipalities[m.key as keyof typeof c.market.municipalities]}
          </span>
          <div className="flex items-center gap-2">
            <div
              className={cn("h-5 rounded-r-md", DISTRICT_COLOR[m.district])}
              style={{ width: `${Math.max((m.pop / max) * 100, 4)}%` }}
            />
            <span className="shrink-0 text-xs font-semibold tabular-nums text-neutral-600">
              {compact(m.pop, lang)}
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Two vertical bars with values on top (used for health + payments). */
export function PairBars({
  items,
  max,
  unit = "",
}: {
  items: { label: string; value: number; display: string; strong?: boolean }[];
  max: number;
  unit?: string;
}) {
  return (
    <div className="flex h-48 items-end gap-6">
      {items.map((it) => (
        <div key={it.label} className="flex h-full flex-1 flex-col items-center justify-end">
          <span className="mb-2 font-display text-2xl font-bold tabular-nums">
            {it.display}
            {unit}
          </span>
          <div
            className={cn(
              "w-full max-w-24 rounded-t-xl",
              it.strong ? "bg-fs-yellow" : "bg-neutral-300",
            )}
            style={{ height: `${Math.max((it.value / max) * 100, 2)}%` }}
          />
          <span className="mt-2 text-center text-xs font-medium text-neutral-600">{it.label}</span>
        </div>
      ))}
    </div>
  );
}

/** Linear 0–12,000 scale showing where each price point/range sits. */
export function PriceLadder({ c, lang }: { c: Copy; lang: Lang }) {
  const MAX = 12500;
  const pct = (v: number) => `${(v / MAX) * 100}%`;
  return (
    <div className="space-y-4">
      {DATA.priceLadder.map((p) => {
        const isRange = p.max > p.min;
        const isPt = p.key === "pt";
        const label = isRange
          ? `${fmt(p.min, lang)}–${fmt(p.max, lang)}`
          : fmt(p.min, lang);
        return (
          <div key={p.key}>
            <div className="mb-1 flex items-baseline justify-between gap-3 text-sm">
              <span className={cn("text-neutral-700", isPt && "font-semibold text-fs-black")}>
                {c.market.prices[p.key as keyof typeof c.market.prices]}
              </span>
              <span className="font-semibold tabular-nums">{label}</span>
            </div>
            <div className="relative h-3 rounded-full bg-neutral-100">
              <div
                className={cn(
                  "absolute top-0 h-3 rounded-full",
                  isPt ? "bg-fs-yellow" : "bg-fs-black",
                )}
                style={{
                  left: pct(p.min),
                  width: isRange ? `calc(${pct(p.max - p.min)})` : "0.75rem",
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** 100 new members over 12 months: traditional vs with regular check-ins. */
export function RetentionChart({ c, lang }: { c: Copy; lang: Lang }) {
  const W = 560;
  const H = 240;
  const pad = { l: 36, r: 16, t: 16, b: 32 };
  const months = Array.from({ length: 13 }, (_, i) => i);
  // Rounded so server and client produce byte-identical SVG (no hydration drift).
  const r1 = (n: number) => Math.round(n * 10) / 10;
  const x = (m: number) => r1(pad.l + (m / 12) * (W - pad.l - pad.r));
  const y = (v: number) => r1(pad.t + (1 - v / 100) * (H - pad.t - pad.b));
  const series = (churn: number) =>
    months.map((m) => Math.round(100 * Math.pow(1 - churn, m) * 100) / 100);
  const trad = series(DATA.churn.traditional);
  const eng = series(DATA.churn.engaged);
  const path = (s: number[]) => s.map((v, i) => `${i ? "L" : "M"}${x(i)},${y(v)}`).join(" ");
  const area = `${path(eng)} ${trad
    .map((v, i) => `L${x(12 - i)},${y(trad[12 - i])}`)
    .join(" ")} Z`;

  return (
    <figure>
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={c.retention.chartTitle}>
        {[0, 25, 50, 75, 100].map((g) => (
          <g key={g}>
            <line x1={pad.l} x2={W - pad.r} y1={y(g)} y2={y(g)} className="stroke-neutral-200" />
            <text x={pad.l - 8} y={y(g) + 4} textAnchor="end" className="fill-neutral-500 text-[11px]">
              {fmt(g, lang)}
            </text>
          </g>
        ))}
        {[0, 3, 6, 9, 12].map((m) => (
          <text key={m} x={x(m)} y={H - 10} textAnchor="middle" className="fill-neutral-500 text-[11px]">
            {fmt(m, lang)}
          </text>
        ))}
        <path d={area} className="fill-fs-yellow/25" />
        <path d={path(trad)} fill="none" strokeWidth={3} className="stroke-neutral-400" strokeDasharray="6 5" />
        <path d={path(eng)} fill="none" strokeWidth={3.5} className="stroke-fs-black" />
        {/* Month-6 markers */}
        {[
          { v: trad[6], cls: "fill-neutral-500" },
          { v: eng[6], cls: "fill-fs-black" },
        ].map((p, i) => (
          <g key={i}>
            <circle cx={x(6)} cy={y(p.v)} r={5} className={p.cls} />
            <text x={x(6) + 9} y={y(p.v) + (i ? -8 : 16)} className={cn("text-[13px] font-bold", p.cls)}>
              {fmt(Math.round(p.v), lang)}
            </text>
          </g>
        ))}
        <text x={x(12)} y={y(eng[12]) - 10} textAnchor="end" className="fill-fs-black text-[12px] font-semibold">
          {fmt(Math.round(eng[12]), lang)}
        </text>
        <text x={x(12)} y={y(trad[12]) + 18} textAnchor="end" className="fill-neutral-500 text-[12px] font-semibold">
          {fmt(Math.round(trad[12]), lang)}
        </text>
      </svg>
      <figcaption className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-neutral-600">
        <span className="inline-flex items-center gap-2">
          <span className="h-1 w-5 rounded bg-fs-black" /> {c.retention.engaged}
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-0 w-5 border-t-2 border-dashed border-neutral-400" /> {c.retention.traditional}
        </span>
        <span className="text-neutral-400">· {c.retention.month} 0–12</span>
      </figcaption>
    </figure>
  );
}

/** Stacked bar: what the partner keeps vs what the platform takes. */
export function KeepBar({
  label,
  total,
  platform,
  platformLabel,
  keepLabel,
  lang,
}: {
  label: string;
  total: number;
  /** Platform amount in NPR, or null when it is the (unfixed) platform fee. */
  platform: number | null;
  platformLabel: string;
  keepLabel: string;
  lang: Lang;
}) {
  const platformPct = platform === null ? 6 : (platform / total) * 100;
  return (
    <div>
      <div className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-neutral-500">{label}</div>
      <div className="flex h-11 overflow-hidden rounded-xl text-xs font-semibold">
        <div
          className="flex items-center bg-fs-black px-3 text-white"
          style={{ width: `${100 - platformPct}%` }}
        >
          {keepLabel}{" "}
          {platform === null
            ? `${lang === "ne" ? "रु" : "NPR"} ${fmt(total, lang)} − ${lang === "ne" ? "शुल्क" : "fee"}`
            : `${lang === "ne" ? "रु" : "NPR"} ${fmt(total - platform, lang)}`}
        </div>
        <div
          className={cn(
            "flex items-center justify-center",
            platform === null
              ? "bg-[repeating-linear-gradient(45deg,#facc15_0_6px,#fef9c3_6px_12px)]"
              : "bg-fs-yellow",
          )}
          style={{ width: `${platformPct}%` }}
          title={platformLabel}
        />
      </div>
      <div className="mt-1 text-right text-xs text-neutral-500">
        {platformLabel}
        {platform !== null && `: ${lang === "ne" ? "रु" : "NPR"} ${fmt(platform, lang)}`}
      </div>
    </div>
  );
}
