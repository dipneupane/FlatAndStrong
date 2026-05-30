"use client";

import { Chip, RadioDot } from "../chip";
import { StepSection, StepShell } from "./step-shell";
import type { WizardData } from "../types";
import { useGetFitnessGoalQuery, useGetFitnessLevelQuery } from "@/store/services/master";

const GOAL_EMOJI: Record<string, string> = {
  "fat loss": "🔥",
  "muscle gain": "💪",
  strength: "🏋️",
  endurance: "🏃",
  "general fitness": "✨",
  mobility: "🧘",
};

interface Props {
  data: WizardData;
  update<K extends keyof WizardData>(key: K, value: WizardData[K]): void;
  onBack: () => void;
  onNext: () => void;
}

export function FitnessStep({ data, update, onBack, onNext }: Props) {
  const { data: levels = [], isLoading: levelsLoading } = useGetFitnessLevelQuery();
  const { data: goals = [], isLoading: goalsLoading } = useGetFitnessGoalQuery();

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
          {levelsLoading
            ? Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="h-16 animate-pulse rounded-2xl bg-neutral-200" />
              ))
            : levels.map((l) => {
                const selected = data.fitnessLevelId === l.id;
                return (
                  <Chip
                    key={l.id}
                    variant="row"
                    selected={selected}
                    onClick={() => update("fitnessLevelId", l.id)}
                    className="py-4!"
                  >
                    <span className="block">
                      <span className="block font-display font-bold">{l.name}</span>
                      {l.description && (
                        <span className="mt-0.5 block text-sm text-neutral-600">
                          {l.description}
                        </span>
                      )}
                    </span>
                    <RadioDot selected={selected} />
                  </Chip>
                );
              })}
        </div>
      </StepSection>

      <StepSection label="Primary goal" className="mt-8">
        <div className="grid gap-3 sm:grid-cols-2">
          {goalsLoading
            ? Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-24 animate-pulse rounded-2xl bg-neutral-200" />
              ))
            : goals.map((g) => {
                const selected = data.fitnessGoalId === g.id;
                return (
                  <Chip
                    key={g.id}
                    variant="card"
                    selected={selected}
                    onClick={() => update("fitnessGoalId", g.id)}
                    className="p-4!"
                  >
                    <span className="block text-2xl">
                      {GOAL_EMOJI[g.name.toLowerCase()] ?? "🎯"}
                    </span>
                    <span className="mt-2 block font-display font-bold">{g.name}</span>
                    {g.description && (
                      <span className="mt-0.5 block text-xs text-neutral-600">
                        {g.description}
                      </span>
                    )}
                  </Chip>
                );
              })}
        </div>
      </StepSection>
    </StepShell>
  );
}
