"use client";

import { CheckBox, Chip } from "../chip";
import { StepSection, StepShell } from "./step-shell";
import type { Equipment, Injury, WizardData } from "../types";

const EQUIPMENT: Array<{
  value: Equipment;
  label: string;
  emoji: string;
  fullWidth?: boolean;
}> = [
  { value: "bodyweight", label: "Bodyweight", emoji: "🤸" },
  { value: "dumbbells", label: "Dumbbells", emoji: "🏋️" },
  { value: "kettlebells", label: "Kettlebells", emoji: "🔔" },
  { value: "band", label: "Resistance band", emoji: "➰" },
  { value: "gym", label: "Full gym access", emoji: "🏟️", fullWidth: true },
];

const INJURIES: Array<{ value: Injury; label: string }> = [
  { value: "knee", label: "Knee" },
  { value: "back", label: "Back" },
  { value: "shoulder", label: "Shoulder" },
  { value: "ankle", label: "Ankle" },
  { value: "neck", label: "Neck" },
  { value: "wrist", label: "Wrist" },
  { value: "elbow", label: "Elbow" },
];

interface Props {
  data: WizardData;
  update<K extends keyof WizardData>(key: K, value: WizardData[K]): void;
  onBack: () => void;
  onNext: () => void;
}

export function EquipmentStep({ data, update, onBack, onNext }: Props) {
  function toggleEquipment(eq: Equipment) {
    const set = new Set(data.equipment);
    if (set.has(eq)) set.delete(eq);
    else set.add(eq);
    update("equipment", Array.from(set) as Equipment[]);
  }

  function toggleInjury(injury: Injury) {
    const set = new Set(data.injuries);
    if (set.has(injury)) set.delete(injury);
    else set.add(injury);
    update("injuries", Array.from(set) as Injury[]);
  }

  function selectNone() {
    update("injuries", []);
  }

  const noneSelected = data.injuries.length === 0;

  return (
    <StepShell
      eyebrow="Step 4 of 5"
      title={
        <>
          Equipment <span className="whitespace-nowrap">&amp; health.</span>
        </>
      }
      lead="We'll only programme exercises that suit your setup and keep you safe."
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
            Preview plan →
          </button>
        </>
      }
    >
      <StepSection label="Available equipment">
        <div className="grid gap-3 sm:grid-cols-2">
          {EQUIPMENT.map((eq) => {
            const selected = data.equipment.includes(eq.value);
            return (
              <Chip
                key={eq.value}
                variant="row"
                selected={selected}
                onClick={() => toggleEquipment(eq.value)}
                className={`!py-3.5 ${eq.fullWidth ? "sm:col-span-2" : ""}`}
              >
                <span className="flex items-center gap-3 font-semibold">
                  <span className="text-xl">{eq.emoji}</span> {eq.label}
                </span>
                <CheckBox selected={selected} />
              </Chip>
            );
          })}
        </div>
      </StepSection>

      <StepSection
        label={<span className="text-red-500">Injuries / limitations</span>}
        trailing={
          <span className="text-xs text-neutral-500">
            select all that apply
          </span>
        }
        className="mt-8"
      >
        <div className="grid gap-2 sm:grid-cols-2">
          {INJURIES.map((i) => {
            const selected = data.injuries.includes(i.value);
            return (
              <Chip
                key={i.value}
                variant="row"
                selected={selected}
                onClick={() => toggleInjury(i.value)}
                className="!py-3"
              >
                <span className="text-sm font-semibold">{i.label}</span>
                <CheckBox selected={selected} />
              </Chip>
            );
          })}
          <Chip
            variant="row"
            selected={noneSelected}
            onClick={selectNone}
            className="!py-3"
          >
            <span className="text-sm font-semibold italic text-neutral-500">
              None of the above
            </span>
            <CheckBox selected={noneSelected} />
          </Chip>
        </div>
      </StepSection>
    </StepShell>
  );
}
