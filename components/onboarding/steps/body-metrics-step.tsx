"use client";

import { Chip } from "../chip";
import { StepSection, StepShell } from "./step-shell";
import type { AgeRange, WizardData } from "../types";

const AGE_RANGES: AgeRange[] = ["Under 18", "18–25", "26–35", "36–45", "46–55", "56+"];

interface Props {
  data: WizardData;
  update<K extends keyof WizardData>(key: K, value: WizardData[K]): void;
  onBack: () => void;
  onNext: () => void;
}

function Stepper({
  value,
  min,
  max,
  unit,
  onChange,
}: {
  value: number;
  min: number;
  max: number;
  unit: string;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-neutral-300 bg-white px-4 py-3">
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-neutral-300 text-lg font-bold transition hover:border-fs-black hover:bg-neutral-100 active:scale-95"
        aria-label={`Decrease ${unit}`}
      >
        −
      </button>
      <div className="flex flex-1 items-baseline justify-center gap-1.5">
        <span className="font-display text-3xl font-bold">{value}</span>
        <span className="text-sm font-semibold text-neutral-500">{unit}</span>
      </div>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-neutral-300 text-lg font-bold transition hover:border-fs-black hover:bg-neutral-100 active:scale-95"
        aria-label={`Increase ${unit}`}
      >
        +
      </button>
    </div>
  );
}

export function BodyMetricsStep({ data, update, onBack, onNext }: Props) {
  return (
    <StepShell
      eyebrow="Step 2 of 6"
      title="Your body metrics."
      lead="This helps us personalise your plan for better results."
      actions={
        <>
          <button
            onClick={onBack}
            className="text-sm font-semibold text-neutral-600 hover:text-fs-black"
          >
            ← Back
          </button>
          <button
            onClick={onNext}
            className="rounded-full bg-fs-black px-7 py-3 font-semibold text-white transition hover:bg-fs-ink-800"
          >
            Next →
          </button>
        </>
      }
    >
      <StepSection label="Age range">
        <div className="grid grid-cols-3 gap-3">
          {AGE_RANGES.map((range) => (
            <Chip
              key={range}
              variant="pill"
              selected={data.ageRange === range}
              onClick={() => update("ageRange", range)}
              className="rounded-xl! py-3 text-center!"
            >
              {range}
            </Chip>
          ))}
        </div>
      </StepSection>

      <StepSection label="Height" className="mt-8">
        <Stepper
          value={data.heightCm}
          min={100}
          max={250}
          unit="cm"
          onChange={(v) => update("heightCm", v)}
        />
      </StepSection>

      <StepSection label="Weight" className="mt-8">
        <Stepper
          value={data.weightKg}
          min={30}
          max={300}
          unit="kg"
          onChange={(v) => update("weightKg", v)}
        />
      </StepSection>
    </StepShell>
  );
}
