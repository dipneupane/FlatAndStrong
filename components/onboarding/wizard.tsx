"use client";

import { useWizardState } from "./use-wizard-state";
import { WizardHeader } from "./wizard-header";
import { IntroStep } from "./steps/intro-step";
import { BodyMetricsStep } from "./steps/body-metrics-step";
import { FitnessStep } from "./steps/fitness-step";
import { ScheduleStep } from "./steps/schedule-step";
import { EquipmentStep } from "./steps/equipment-step";
import { PreviewStep } from "./steps/preview-step";
import { AccountStep } from "./steps/account-step";
import { QRStep } from "./steps/qr-step";

/**
 * Multi-step onboarding wizard. State lives in `useWizardState`; each step
 * is a presentational component that calls back into the controller.
 */
export function OnboardingWizard() {
  const wiz = useWizardState();

  return (
    <div className="min-h-dvh bg-neutral-50 text-fs-black">
      <WizardHeader
        stepLabel={wiz.stepLabel}
        progressPct={wiz.progressPct}
      />
      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14 md:py-16">
        {wiz.step === 1 && (
          <IntroStep
            data={wiz.data}
            update={wiz.update}
            onNext={wiz.next}
          />
        )}
        {wiz.step === 2 && (
          <BodyMetricsStep
            data={wiz.data}
            update={wiz.update}
            onBack={wiz.back}
            onNext={wiz.next}
          />
        )}
        {wiz.step === 3 && (
          <FitnessStep
            data={wiz.data}
            update={wiz.update}
            onBack={wiz.back}
            onNext={wiz.next}
          />
        )}
        {wiz.step === 4 && (
          <ScheduleStep
            data={wiz.data}
            update={wiz.update}
            onBack={wiz.back}
            onNext={wiz.next}
          />
        )}
        {wiz.step === 5 && (
          <EquipmentStep
            data={wiz.data}
            update={wiz.update}
            onBack={wiz.back}
            onNext={wiz.next}
          />
        )}
        {wiz.step === 6 && (
          <PreviewStep
            data={wiz.data}
            onBack={wiz.back}
            onNext={wiz.next}
            goTo={wiz.goTo}
          />
        )}
        {wiz.step === 7 && (
          <AccountStep
            data={wiz.data}
            update={wiz.update}
            onBack={wiz.back}
            onComplete={wiz.next}
          />
        )}
        {wiz.step === 8 && (
          <QRStep data={wiz.data} onBack={wiz.back} />
        )}
      </main>
    </div>
  );
}
