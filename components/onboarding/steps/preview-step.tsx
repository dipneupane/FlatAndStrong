"use client";

import { Star } from "lucide-react";
import { StepShell } from "./step-shell";
import type {
  Equipment,
  FitnessLevel,
  Gender,
  Goal,
  Injury,
  Language,
  StepNumber,
  Units,
  WeekDay,
  WizardData,
} from "../types";

const GENDER_LABEL: Record<Gender, string> = {
  male: "Male",
  female: "Female",
  other: "Other",
};
const LANG_LABEL: Record<Language, string> = {
  en: "English 🇺🇸",
  ne: "नेपाली 🇳🇵",
};
const UNITS_LABEL: Record<Units, string> = {
  metric: "Metric (cm / kg)",
  imperial: "Imperial (in / lb)",
};
const LEVEL_LABEL: Record<FitnessLevel, string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};
const GOAL_LABEL: Record<Goal, string> = {
  "fat-loss": "Fat Loss",
  "muscle-gain": "Muscle Gain",
  strength: "Strength",
  endurance: "Endurance",
  general: "General Fitness",
  mobility: "Mobility",
};
const EQUIP_LABEL: Record<Equipment, string> = {
  bodyweight: "Bodyweight",
  dumbbells: "Dumbbells",
  kettlebells: "Kettlebells",
  band: "Resistance band",
  gym: "Full gym",
};
const DAY_LABEL: Record<WeekDay, string> = {
  sun: "Sun",
  mon: "Mon",
  tue: "Tue",
  wed: "Wed",
  thu: "Thu",
  fri: "Fri",
  sat: "Sat",
};
const INJURY_LABEL: Record<Injury, string> = {
  knee: "Knee",
  back: "Back",
  shoulder: "Shoulder",
  ankle: "Ankle",
  neck: "Neck",
  wrist: "Wrist",
  elbow: "Elbow",
};

function formatTime(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return hhmm;
  const period = h >= 12 ? "PM" : "AM";
  const hour12 = ((h + 11) % 12) + 1;
  return `${hour12.toString().padStart(2, "0")}:${m
    .toString()
    .padStart(2, "0")} ${period}`;
}

interface Props {
  data: WizardData;
  onBack: () => void;
  onNext: () => void;
  goTo: (step: StepNumber) => void;
}

export function PreviewStep({ data, onBack, onNext, goTo }: Props) {
  const dayOrder: WeekDay[] = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
  const orderedDays = dayOrder
    .filter((d) => data.days.includes(d))
    .map((d) => DAY_LABEL[d])
    .join(", ");

  const equipmentLabel =
    data.equipment.length === 0
      ? "None selected"
      : data.equipment.map((e) => EQUIP_LABEL[e]).join(", ");

  const injuriesLabel =
    data.injuries.length === 0
      ? "None"
      : data.injuries.map((i) => INJURY_LABEL[i]).join(", ");

  return (
    <StepShell
      eyebrow="Step 5 of 5"
      title="Review your plan."
      lead={
        <>
          Tap <span className="font-semibold text-fs-yellow-deep">Edit</span> on
          any card to update it before you continue.
        </>
      }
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
            Create account →
          </button>
        </>
      }
    >
      {/* Looking great banner */}
      <div className="mb-6 flex items-center gap-4 rounded-2xl border border-fs-yellow/40 bg-fs-yellow-tint p-4">
        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-fs-yellow text-fs-black">
          <Star className="h-5 w-5 fill-current" />
        </div>
        <div>
          <div className="font-display font-bold">Looking great!</div>
          <p className="text-sm text-neutral-700">
            Your personalised plan is ready. Just one more step.
          </p>
        </div>
      </div>

      <div className="grid gap-4">
        <SummaryCard label="About you" onEdit={() => goTo(1)}>
          <Row k="Gender" v={GENDER_LABEL[data.gender]} />
          <Row k="Language" v={LANG_LABEL[data.language]} />
          <Row k="Units" v={UNITS_LABEL[data.units]} />
        </SummaryCard>

        <SummaryCard label="Fitness profile" onEdit={() => goTo(2)}>
          <Row k="Level" v={LEVEL_LABEL[data.level]} />
          <Row k="Goal" v={GOAL_LABEL[data.goal]} />
        </SummaryCard>

        <SummaryCard label="Schedule" onEdit={() => goTo(3)}>
          <Row k="Duration" v={`${data.duration} min`} />
          <Row k="Days" v={orderedDays || "None selected"} />
          <Row k="Time" v={formatTime(data.preferredTime)} />
        </SummaryCard>

        <SummaryCard label="Equipment & health" onEdit={() => goTo(4)}>
          <Row k="Equipment" v={equipmentLabel} />
          <Row k="Injuries" v={injuriesLabel} />
        </SummaryCard>
      </div>
    </StepShell>
  );
}

function SummaryCard({
  label,
  onEdit,
  children,
}: {
  label: string;
  onEdit: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-5">
      <div className="mb-3 flex items-center justify-between">
        <div className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
          {label}
        </div>
        <button
          onClick={onEdit}
          className="text-xs font-bold text-fs-yellow-deep underline"
        >
          Edit
        </button>
      </div>
      <div className="divide-y divide-neutral-100">{children}</div>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between py-2 text-sm">
      <span className="text-neutral-500">{k}</span>
      <span className="text-right font-semibold">{v}</span>
    </div>
  );
}
