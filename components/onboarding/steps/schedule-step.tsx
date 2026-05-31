"use client";

import { Chip } from "../chip";
import { StepSection, StepShell } from "./step-shell";
import type { SessionDuration, WizardData } from "../types";
import { useGetWorkOutDayQuery } from "@/store/services/master";

const DURATIONS: SessionDuration[] = [20, 30, 45, 60, 90, 120];

const QUICK_TIMES = [
  { value: "05:00", label: "5 AM" },
  { value: "06:00", label: "6 AM" },
  { value: "07:00", label: "7 AM" },
  { value: "09:00", label: "9 AM" },
  { value: "12:00", label: "12 PM" },
  { value: "17:00", label: "5 PM" },
  { value: "19:00", label: "7 PM" },
  { value: "21:00", label: "9 PM" },
];

interface Props {
  data: WizardData;
  update<K extends keyof WizardData>(key: K, value: WizardData[K]): void;
  onBack: () => void;
  onNext: () => void;
}

export function ScheduleStep({ data, update, onBack, onNext }: Props) {
  const { data: workoutDays = [], isLoading: daysLoading } = useGetWorkOutDayQuery();

  function toggleDay(dayId: number) {
    const set = new Set(data.dayIds);
    if (set.has(dayId)) set.delete(dayId);
    else set.add(dayId);
    update("dayIds", Array.from(set));
  }

  const restDays = workoutDays
    .filter((d) => !data.dayIds.includes(d.id))
    .map((d) => d.name)
    .join(", ");

  return (
    <StepShell
      eyebrow="Step 3 of 5"
      title="Your schedule."
      lead="When and how long do you want to train? We'll send a reminder before each session."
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
      <StepSection
        label="Session duration"
        hint="💡 30–45 min suits most beginners. Advanced athletes often go 60–120 min."
      >
        <div className="flex flex-wrap gap-2">
          {DURATIONS.map((d) => (
            <Chip
              key={d}
              variant="pill"
              selected={data.duration === d}
              onClick={() => update("duration", d)}
            >
              {d} min
            </Chip>
          ))}
        </div>
      </StepSection>

      <StepSection
        label="Workout days"
        hint={
          <>
            {data.dayIds.length} day{data.dayIds.length === 1 ? "" : "s"} selected
            {restDays ? ` · Rest: ${restDays}` : ""}
          </>
        }
        className="mt-8"
      >
        <div className="grid grid-cols-7 gap-2">
          {daysLoading
            ? Array.from({ length: 7 }).map((_, i) => (
                <div key={i} className="aspect-square animate-pulse rounded-xl bg-neutral-200" />
              ))
            : workoutDays.map((d) => (
                <Chip
                  key={d.id}
                  variant="pill"
                  selected={data.dayIds.includes(d.id)}
                  onClick={() => toggleDay(d.id)}
                  className="aspect-square! rounded-xl! p-0! text-sm! font-semibold!"
                  aria-label={d.name}
                >
                  {d.name.slice(0, 2)}
                </Chip>
              ))}
        </div>
      </StepSection>

      <StepSection label="Preferred workout time" className="mt-8">
        <div className="flex items-center rounded-xl border border-neutral-300 bg-white">
          <input
            type="time"
            value={data.preferredTime}
            onChange={(e) => update("preferredTime", e.target.value)}
            className="w-full rounded-xl px-4 py-3 font-display text-lg font-bold outline-none"
          />
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {QUICK_TIMES.map((t) => (
            <Chip
              key={t.value}
              variant="pill"
              selected={data.preferredTime === t.value}
              onClick={() => update("preferredTime", t.value)}
              className="px-4! py-1.5! text-xs!"
            >
              {t.label}
            </Chip>
          ))}
        </div>
      </StepSection>
    </StepShell>
  );
}
