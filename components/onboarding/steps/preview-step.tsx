"use client";

import { Star } from "lucide-react";
import { StepShell } from "./step-shell";
import type { StepNumber, WizardData } from "../types";
import {
  useGetEquipmentQuery,
  useGetFitnessGoalQuery,
  useGetFitnessLevelQuery,
  useGetGenderQuery,
  useGetInjuryQuery,
  useGetLanguageQuery,
  useGetMeasurementUnitQuery,
  useGetWorkOutDayQuery,
} from "@/store/services/master";

function formatTime(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return hhmm;
  const period = h >= 12 ? "PM" : "AM";
  const hour12 = ((h + 11) % 12) + 1;
  return `${hour12.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")} ${period}`;
}

interface Props {
  data: WizardData;
  onBack: () => void;
  onNext: () => void;
  goTo: (step: StepNumber) => void;
}

export function PreviewStep({ data, onBack, onNext, goTo }: Props) {
  const { data: genders = [] } = useGetGenderQuery();
  const { data: languages = [] } = useGetLanguageQuery();
  const { data: units = [] } = useGetMeasurementUnitQuery();
  const { data: levels = [] } = useGetFitnessLevelQuery();
  const { data: goals = [] } = useGetFitnessGoalQuery();
  const { data: workoutDays = [] } = useGetWorkOutDayQuery();
  const { data: equipmentList = [] } = useGetEquipmentQuery();
  const { data: injuryList = [] } = useGetInjuryQuery();

  const genderName = genders.find((g) => g.id === data.genderId)?.name ?? "—";
  const languageName = languages.find((l) => l.id === data.languageId)?.name ?? "—";
  const unitName = units.find((u) => u.id === data.measurementUnitId)?.name ?? "—";
  const levelName = levels.find((l) => l.id === data.fitnessLevelId)?.name ?? "—";
  const goalName = goals.find((g) => g.id === data.fitnessGoalId)?.name ?? "—";

  const orderedDays = workoutDays
    .filter((d) => data.dayIds.includes(d.id))
    .map((d) => d.name)
    .join(", ");

  const equipmentLabel =
    data.equipmentIds.length === 0
      ? "None selected"
      : equipmentList
          .filter((e) => data.equipmentIds.includes(e.id))
          .map((e) => e.name)
          .join(", ");

  const injuriesLabel =
    data.contraindicationIds.length === 0
      ? "None"
      : injuryList
          .filter((i) => data.contraindicationIds.includes(i.id))
          .map((i) => i.name)
          .join(", ");

  return (
    <StepShell
      eyebrow="Step 6 of 6"
      title="Review your plan."
      lead={
        <>
          Tap <span className="font-semibold text-fs-yellow-deep">Edit</span> on any card
          to update it before you continue.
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
          <Row k="Gender" v={genderName} />
          <Row k="Language" v={languageName} />
          <Row k="Units" v={unitName} />
        </SummaryCard>

        <SummaryCard label="Body metrics" onEdit={() => goTo(2)}>
          {data.ageRange && <Row k="Age range" v={data.ageRange} />}
          <Row k="Height" v={`${data.heightCm} cm`} />
          <Row k="Weight" v={`${data.weightKg} kg`} />
        </SummaryCard>

        <SummaryCard label="Fitness profile" onEdit={() => goTo(3)}>
          <Row k="Level" v={levelName} />
          <Row k="Goal" v={goalName} />
        </SummaryCard>

        <SummaryCard label="Schedule" onEdit={() => goTo(4)}>
          <Row k="Duration" v={`${data.duration} min`} />
          <Row k="Days" v={orderedDays || "None selected"} />
          <Row k="Time" v={formatTime(data.preferredTime)} />
        </SummaryCard>

        <SummaryCard label="Equipment & health" onEdit={() => goTo(5)}>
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
        <button onClick={onEdit} className="text-xs font-bold text-fs-yellow-deep underline">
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
