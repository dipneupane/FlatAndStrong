"use client";

import { Chip } from "../chip";
import { StepSection, StepShell } from "./step-shell";
import type { SessionDuration, WeekDay, WizardData } from "../types";

const DURATIONS: SessionDuration[] = [20, 30, 45, 60, 90, 120];

const DAYS: Array<{ value: WeekDay; label: string; full: string }> = [
  { value: "sun", label: "Su", full: "Sunday" },
  { value: "mon", label: "Mo", full: "Monday" },
  { value: "tue", label: "Tu", full: "Tuesday" },
  { value: "wed", label: "We", full: "Wednesday" },
  { value: "thu", label: "Th", full: "Thursday" },
  { value: "fri", label: "Fr", full: "Friday" },
  { value: "sat", label: "Sa", full: "Saturday" },
];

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
  function toggleDay(day: WeekDay) {
    const set = new Set(data.days);
    if (set.has(day)) set.delete(day);
    else set.add(day);
    update("days", Array.from(set) as WeekDay[]);
  }

  const restDays = DAYS.filter((d) => !data.days.includes(d.value))
    .map((d) => d.full)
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
            {data.days.length} day{data.days.length === 1 ? "" : "s"} selected
            {restDays ? ` · Rest: ${restDays}` : ""}
          </>
        }
        className="mt-8"
      >
        <div className="grid grid-cols-7 gap-2">
          {DAYS.map((d) => (
            <Chip
              key={d.value}
              variant="pill"
              selected={data.days.includes(d.value)}
              onClick={() => toggleDay(d.value)}
              className="!aspect-square !rounded-xl !p-0 !text-sm !font-semibold"
              aria-label={d.full}
            >
              {d.label}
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
              className="!px-4 !py-1.5 !text-xs"
            >
              {t.label}
            </Chip>
          ))}
        </div>
      </StepSection>
    </StepShell>
  );
}
