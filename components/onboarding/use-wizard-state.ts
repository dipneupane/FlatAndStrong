"use client";

import { useCallback, useMemo, useState } from "react";
import {
  ASSESSMENT_STEPS,
  DEFAULT_WIZARD_DATA,
  TOTAL_STEPS,
  type StepNumber,
  type WizardData,
} from "./types";

interface WizardController {
  step: StepNumber;
  data: WizardData;
  progressPct: number;
  stepLabel: string;
  goTo(step: StepNumber): void;
  next(): void;
  back(): void;
  update<K extends keyof WizardData>(key: K, value: WizardData[K]): void;
  patch(partial: Partial<WizardData>): void;
}

/**
 * Wizard controller — owns step routing and the form payload. Lives in the
 * top-level Wizard component and is passed down to each step.
 */
export function useWizardState(): WizardController {
  const [step, setStep] = useState<StepNumber>(1);
  const [data, setData] = useState<WizardData>(DEFAULT_WIZARD_DATA);

  const goTo = useCallback((n: StepNumber) => {
    setStep(n);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, []);

  const next = useCallback(() => {
    setStep((s) => Math.min(TOTAL_STEPS, s + 1) as StepNumber);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, []);

  const back = useCallback(() => {
    setStep((s) => Math.max(1, s - 1) as StepNumber);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, []);

  const update = useCallback(
    <K extends keyof WizardData>(key: K, value: WizardData[K]) => {
      setData((d) => ({ ...d, [key]: value }));
    },
    [],
  );

  const patch = useCallback((partial: Partial<WizardData>) => {
    setData((d) => ({ ...d, ...partial }));
  }, []);

  const progressPct = useMemo(() => {
    if (step <= ASSESSMENT_STEPS) {
      return Math.round((step / ASSESSMENT_STEPS) * 100);
    }
    return 100;
  }, [step]);

  const stepLabel = useMemo(() => {
    if (step <= ASSESSMENT_STEPS) return `Step ${step} of ${ASSESSMENT_STEPS}`;
    if (step === TOTAL_STEPS - 1) return "Create account";
    return "Done";
  }, [step]);

  return { step, data, progressPct, stepLabel, goTo, next, back, update, patch };
}
