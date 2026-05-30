"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { StepShell } from "./step-shell";
import type { WizardData } from "../types";
import { useGetFitnessGoalQuery, useGetFitnessLevelQuery } from "@/store/services/master";

interface Props {
  data: WizardData;
  onBack: () => void;
}

/**
 * Final confirmation + QR + app-store redirect. The QR pattern is decorative
 * (deterministic PRNG) — replace with a real generated QR when the API is
 * ready.
 */
export function QRStep({ data, onBack }: Props) {
  return (
    <StepShell
      eyebrow="Your plan is ready"
      title={
        <>
          You&apos;re all set
          {data.account.email ? `, ${data.account.email.split("@")[0]}` : ""}!
        </>
      }
      lead="Scan the QR code with your phone camera to download the Flat & Strong app — your assessment is already saved to your account."
      actions={
        <>
          <button
            onClick={onBack}
            className="text-sm font-semibold text-neutral-600 hover:text-fs-black"
          >
            ← Back
          </button>
          <Link
            href="/"
            className="text-sm font-semibold text-neutral-600 hover:text-fs-black"
          >
            Back to home
          </Link>
        </>
      }
    >
      <div className="grid items-center gap-8 md:grid-cols-5">
        <div className="md:col-span-2">
          <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-fs-card">
            <div className="aspect-square w-full rounded-2xl border border-neutral-200 bg-white p-4">
              <DecorativeQR />
            </div>
            <div className="mt-4 text-center">
              <div className="font-display font-bold">Scan to download</div>
              <div className="mt-1 text-xs text-neutral-500">
                Auto-detects iOS or Android
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-4 md:col-span-3">
          <PlanSummary data={data} />

          <div className="grid gap-3 sm:grid-cols-2">
            <a
              href="#"
              className="flex items-center gap-3 rounded-2xl bg-fs-black p-4 text-white transition hover:bg-fs-ink-800"
            >
              <svg
                className="h-8 w-8"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden
              >
                <path d="M17.05 12.04c-.02-2.13 1.74-3.15 1.82-3.2-1-1.45-2.55-1.65-3.1-1.67-1.31-.13-2.57.78-3.24.78-.68 0-1.71-.76-2.81-.74-1.44.02-2.78.84-3.52 2.13-1.5 2.6-.38 6.45 1.08 8.56.72 1.04 1.57 2.2 2.69 2.16 1.08-.04 1.49-.7 2.79-.7s1.67.7 2.81.68c1.16-.02 1.9-1.05 2.61-2.09.82-1.2 1.16-2.36 1.18-2.42-.03-.01-2.27-.87-2.29-3.49zM14.93 5.5c.59-.72.99-1.71.88-2.7-.85.04-1.88.57-2.5 1.28-.55.63-1.03 1.64-.9 2.6.95.07 1.92-.48 2.52-1.18z" />
              </svg>
              <div>
                <div className="text-[10px] text-white/70">Download on the</div>
                <div className="font-display font-bold">App Store</div>
              </div>
            </a>
            <a
              href="#"
              className="flex items-center gap-3 rounded-2xl bg-fs-black p-4 text-white transition hover:bg-fs-ink-800"
            >
              <svg
                className="h-8 w-8"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden
              >
                <path d="M3.6 2.2c-.36.38-.57.97-.57 1.74v16.12c0 .77.21 1.36.57 1.74l.09.08L13 12.1v-.21L3.69 2.12l-.09.08zM16.81 15.21l-3.1-3.11v-.21l3.1-3.1.07.04 3.67 2.08c1.05.6 1.05 1.57 0 2.17l-3.67 2.08-.07.05zm-1.13 1.18L12.18 12.9 3.6 21.62c.35.37.92.42 1.57.05l10.51-5.28zM12.18 11.1l3.5-3.49L5.17 2.33c-.65-.37-1.22-.32-1.57.05L12.18 11.1z" />
              </svg>
              <div>
                <div className="text-[10px] text-white/70">Get it on</div>
                <div className="font-display font-bold">Google Play</div>
              </div>
            </a>
          </div>

          <div className="rounded-2xl bg-neutral-100 p-4 text-sm text-neutral-700">
            💡 <span className="font-semibold">Tip:</span> Log in to the app
            with the same email you used here — your assessment is already
            there.
          </div>
        </div>
      </div>
    </StepShell>
  );
}

function PlanSummary({ data }: { data: WizardData }) {
  const { data: goals = [] } = useGetFitnessGoalQuery();
  const { data: levels = [] } = useGetFitnessLevelQuery();

  const goalName = goals.find((g) => g.id === data.fitnessGoalId)?.name ?? "—";
  const levelName = levels.find((l) => l.id === data.fitnessLevelId)?.name ?? "—";

  const items = [
    { k: "Goal", v: goalName },
    { k: "Frequency", v: `${data.dayIds.length} days / wk` },
    { k: "Duration", v: `${data.duration} min` },
    { k: "Level", v: levelName },
  ];
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-5">
      <div className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
        Your plan summary
      </div>
      <div className="mt-3 grid grid-cols-2 gap-x-3">
        {items.map((it) => (
          <div
            key={it.k}
            className="flex justify-between border-b border-neutral-100 py-2 text-sm"
          >
            <span className="text-neutral-500">{it.k}</span>
            <span className="font-semibold capitalize">{it.v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function DecorativeQR() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const grid = ref.current;
    if (!grid) return;
    const N = 21;
    grid.style.gridTemplateColumns = `repeat(${N}, 1fr)`;
    grid.innerHTML = "";

    let s = 1337;
    const rand = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    const cells: boolean[] = [];
    for (let i = 0; i < N * N; i++) cells.push(rand() > 0.5);

    // Finder patterns (top-left, top-right, bottom-left)
    function finder(r: number, c: number) {
      for (let dr = 0; dr < 7; dr++) {
        for (let dc = 0; dc < 7; dc++) {
          const on =
            !(dr > 0 && dr < 6 && dc > 0 && dc < 6) ||
            (dr > 1 && dr < 5 && dc > 1 && dc < 5);
          cells[(r + dr) * N + (c + dc)] = on;
        }
      }
    }
    finder(0, 0);
    finder(0, N - 7);
    finder(N - 7, 0);

    for (let i = 0; i < cells.length; i++) {
      const cell = document.createElement("div");
      cell.className = cells[i]
        ? "rounded-[1px] bg-fs-black"
        : "";
      grid.appendChild(cell);
    }
  }, []);

  return <div ref={ref} className="grid h-full w-full gap-[2px]" aria-hidden />;
}
