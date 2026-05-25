"use client";

import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { Chip } from "../chip";
import { StepSection, StepShell } from "./step-shell";
import type { Gender, Language, Units, WizardData } from "../types";

const GENDERS: Array<{ value: Gender; label: string; emoji: string }> = [
  { value: "male", label: "Male", emoji: "👨" },
  { value: "female", label: "Female", emoji: "👩" },
  { value: "other", label: "Other", emoji: "🧑" },
];

const LANGUAGES: Array<{ value: Language; label: string }> = [
  { value: "en", label: "🇺🇸 English" },
  { value: "ne", label: "🇳🇵 नेपाली" },
];

const UNITS: Array<{ value: Units; label: string }> = [
  { value: "metric", label: "📏 Metric (cm / kg)" },
  { value: "imperial", label: "📐 Imperial (in / lb)" },
];

interface IntroStepProps {
  data: WizardData;
  update<K extends keyof WizardData>(key: K, value: WizardData[K]): void;
  onNext: () => void;
}

export function IntroStep({ data, update, onNext }: IntroStepProps) {
  return (
    <StepShell
      eyebrow="Step 1 of 5"
      title={
        <>
          Let&apos;s build your
          <br />
          perfect plan.
        </>
      }
      lead="5 quick questions — we'll create a workout programme designed exactly for you."
      actions={
        <>
          <span className="text-sm text-neutral-500">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-fs-black underline"
            >
              Log in
            </Link>
          </span>
          <button
            onClick={onNext}
            className="rounded-full bg-fs-black px-7 py-3 font-semibold text-white transition hover:bg-fs-ink-800"
          >
            Get started →
          </button>
        </>
      }
    >
      {/* Trust badge */}
      <div className="mb-10 flex items-start gap-4 rounded-2xl border border-fs-yellow/40 bg-fs-yellow-tint p-4">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-fs-yellow text-fs-black">
          <ShieldCheck className="h-5 w-5" />
        </div>
        <div>
          <div className="font-display font-bold">Your data is 100% private</div>
          <p className="mt-1 text-sm text-neutral-700">
            We only use your answers to build your plan. We never share or sell
            your data.
          </p>
        </div>
      </div>

      <StepSection label="I am a">
        <div className="grid grid-cols-3 gap-3">
          {GENDERS.map((g) => (
            <Chip
              key={g.value}
              variant="tile"
              selected={data.gender === g.value}
              onClick={() => update("gender", g.value)}
            >
              <span className="text-2xl">{g.emoji}</span>
              {g.label}
            </Chip>
          ))}
        </div>
      </StepSection>

      <StepSection label="Language" className="mt-8">
        <div className="grid grid-cols-2 gap-3">
          {LANGUAGES.map((l) => (
            <Chip
              key={l.value}
              variant="pill"
              selected={data.language === l.value}
              onClick={() => update("language", l.value)}
              className="!rounded-xl py-3"
            >
              {l.label}
            </Chip>
          ))}
        </div>
      </StepSection>

      <StepSection label="Measurement" className="mt-8">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {UNITS.map((u) => (
            <Chip
              key={u.value}
              variant="pill"
              selected={data.units === u.value}
              onClick={() => update("units", u.value)}
              className="!rounded-xl py-3"
            >
              {u.label}
            </Chip>
          ))}
        </div>
      </StepSection>
    </StepShell>
  );
}
