"use client";

import { Chip, RadioDot } from "../chip";
import { StepSection, StepShell } from "./step-shell";
import type { FitnessLevel, Goal, WizardData } from "../types";

const LEVELS: Array<{
  value: FitnessLevel;
  title: string;
  description: string;
}> = [
  {
    value: "beginner",
    title: "Beginner",
    description: "New to training or returning after a break.",
  },
  {
    value: "intermediate",
    title: "Intermediate",
    description: "Training consistently for 6+ months.",
  },
  {
    value: "advanced",
    title: "Advanced",
    description: "2+ years of structured training.",
  },
];

const GOALS: Array<{
  value: Goal;
  title: string;
  description: string;
  emoji: string;
}> = [
  { value: "fat-loss", title: "Fat Loss", description: "Lose weight and lean out.", emoji: "🔥" },
  { value: "muscle-gain", title: "Muscle Gain", description: "Build size and add mass.", emoji: "💪" },
  { value: "strength", title: "Strength", description: "Lift heavier, get stronger.", emoji: "🏋️" },
  { value: "endurance", title: "Endurance", description: "Improve stamina and cardio.", emoji: "🏃" },
  { value: "general", title: "General Fitness", description: "Stay active and healthy.", emoji: "✨" },
  { value: "mobility", title: "Mobility", description: "Flexibility, posture, movement.", emoji: "🧘" },
];

interface Props {
  data: WizardData;
  update<K extends keyof WizardData>(key: K, value: WizardData[K]): void;
  onBack: () => void;
  onNext: () => void;
}

export function FitnessStep({ data, update, onBack, onNext }: Props) {
  return (
    <StepShell
      eyebrow="Step 2 of 5"
      title="Your fitness profile."
      lead="We'll calibrate intensity and progression to match exactly where you are."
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
      <StepSection label="Current fitness level">
        <div className="grid gap-3">
          {LEVELS.map((l) => {
            const selected = data.level === l.value;
            return (
              <Chip
                key={l.value}
                variant="row"
                selected={selected}
                onClick={() => update("level", l.value)}
                className="!py-4"
              >
                <span className="block">
                  <span className="block font-display font-bold">{l.title}</span>
                  <span className="mt-0.5 block text-sm text-neutral-600">
                    {l.description}
                  </span>
                </span>
                <RadioDot selected={selected} />
              </Chip>
            );
          })}
        </div>
      </StepSection>

      <StepSection label="Primary goal" className="mt-8">
        <div className="grid gap-3 sm:grid-cols-2">
          {GOALS.map((g) => {
            const selected = data.goal === g.value;
            return (
              <Chip
                key={g.value}
                variant="card"
                selected={selected}
                onClick={() => update("goal", g.value)}
                className="!p-4"
              >
                <span className="block text-2xl">{g.emoji}</span>
                <span className="mt-2 block font-display font-bold">
                  {g.title}
                </span>
                <span className="mt-0.5 block text-xs text-neutral-600">
                  {g.description}
                </span>
              </Chip>
            );
          })}
        </div>
      </StepSection>
    </StepShell>
  );
}
