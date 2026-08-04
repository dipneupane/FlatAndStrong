"use client";

import { useEffect } from "react";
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

const LEVEL_EMOJI: Record<string, string> = {
  beginner: "🌱",
  intermediate: "⚡",
  advanced: "🔥",
  expert: "🏆",
  elite: "🥇",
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

  // Auto-select Beginner
  useEffect(() => {
    if (levels.length > 0 && data.fitnessLevelId === 0) {
      const beginner = levels.find((l) => l.name.toLowerCase().includes("beginner"));
      if (beginner) update("fitnessLevelId", beginner.id);
    }
  }, [levels]); // eslint-disable-line react-hooks/exhaustive-deps

  // Auto-select Fat Loss
  useEffect(() => {
    if (goals.length > 0 && data.fitnessGoalId === 0) {
      const fatLoss = goals.find((g) => g.name.toLowerCase().includes("fat loss"));
      if (fatLoss) update("fitnessGoalId", fatLoss.id);
    }
  }, [goals]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <StepShell
      eyebrow="Step 3 of 6"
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
                const emoji =
                  LEVEL_EMOJI[l.name.toLowerCase()] ??
                  LEVEL_EMOJI[l.name.toLowerCase().split(" ")[0]] ??
                  "🏅";
                return (
                  <Chip
                    key={l.id}
                    variant="row"
                    selected={selected}
                    onClick={() => update("fitnessLevelId", l.id)}
                    className="py-4! text-left!"
                  >
                    <span className="flex items-center gap-3">
                      <span className="text-2xl">{emoji}</span>
                      <span className="block">
                        <span className="block font-display font-bold">{l.name}</span>
                        {l.description && (
                          <span className="mt-0.5 block text-sm text-neutral-600">
                            {l.description}
                          </span>
                        )}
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
