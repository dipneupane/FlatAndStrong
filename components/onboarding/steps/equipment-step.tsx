"use client";

import { useEffect } from "react";
import { CheckBox, Chip } from "../chip";
import { StepSection, StepShell } from "./step-shell";
import type { WizardData } from "../types";
import { useGetEquipmentQuery, useGetInjuryQuery } from "@/store/services/master";

const EQUIPMENT_EMOJI: Record<string, string> = {
  bodyweight: "🤸",
  dumbbells: "🏋️",
  kettlebells: "🔔",
  "resistance band": "➰",
  "full gym access": "🏟️",
  gym: "🏟️",
};

interface Props {
  data: WizardData;
  update<K extends keyof WizardData>(key: K, value: WizardData[K]): void;
  onBack: () => void;
  onNext: () => void;
}

export function EquipmentStep({ data, update, onBack, onNext }: Props) {
  const { data: equipmentList = [], isLoading: equipmentLoading } = useGetEquipmentQuery();
  const { data: injuryList = [], isLoading: injuryLoading } = useGetInjuryQuery();

  // Auto-select Gym
  useEffect(() => {
    if (equipmentList.length > 0 && data.equipmentIds.length === 0) {
      const gym = equipmentList.find((e) => e.name.toLowerCase() === "gym");
      if (gym) update("equipmentIds", [gym.id]);
    }
  }, [equipmentList]); // eslint-disable-line react-hooks/exhaustive-deps

  function toggleEquipment(id: number) {
    const set = new Set(data.equipmentIds);
    if (set.has(id)) set.delete(id);
    else set.add(id);
    update("equipmentIds", Array.from(set));
  }

  function toggleInjury(id: number) {
    const set = new Set(data.contraindicationIds);
    if (set.has(id)) set.delete(id);
    else set.add(id);
    update("contraindicationIds", Array.from(set));
  }

  const noneSelected = data.contraindicationIds.length === 0;

  return (
    <StepShell
      eyebrow="Step 5 of 6"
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
          {equipmentLoading
            ? Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="h-14 animate-pulse rounded-2xl bg-neutral-200" />
              ))
            : equipmentList.map((eq) => {
                const selected = data.equipmentIds.includes(eq.id);
                return (
                  <Chip
                    key={eq.id}
                    variant="row"
                    selected={selected}
                    onClick={() => toggleEquipment(eq.id)}
                    className="py-3.5!"
                  >
                    <span className="flex items-center gap-3 font-semibold">
                      <span className="text-xl">
                        {EQUIPMENT_EMOJI[eq.name.toLowerCase()] ?? "🏃"}
                      </span>
                      {eq.name}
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
          <span className="text-xs text-neutral-500">select all that apply</span>
        }
        className="mt-8"
      >
        <div className="grid gap-2 sm:grid-cols-2">
          {/* None — always at the top */}
          <Chip
            variant="row"
            selected={noneSelected}
            onClick={() => update("contraindicationIds", [])}
            className="py-3! sm:col-span-2"
          >
            <span className="text-sm font-semibold text-neutral-500">None</span>
            <CheckBox selected={noneSelected} />
          </Chip>

          {injuryLoading
            ? Array.from({ length: 7 }).map((_, i) => (
                <div key={i} className="h-12 animate-pulse rounded-2xl bg-neutral-200" />
              ))
            : injuryList.map((inj) => {
                const selected = data.contraindicationIds.includes(inj.id);
                return (
                  <Chip
                    key={inj.id}
                    variant="row"
                    selected={selected}
                    onClick={() => toggleInjury(inj.id)}
                    className="py-3!"
                  >
                    <span className="text-sm font-semibold">{inj.name}</span>
                    <CheckBox selected={selected} />
                  </Chip>
                );
              })}
        </div>
      </StepSection>
    </StepShell>
  );
}
