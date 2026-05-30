"use client";

import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { Chip } from "../chip";
import { StepSection, StepShell } from "./step-shell";
import type { WizardData } from "../types";
import {
  useGetGenderQuery,
  useGetLanguageQuery,
  useGetMeasurementUnitQuery,
} from "@/store/services/master";

const GENDER_EMOJI: Record<string, string> = {
  male: "👨",
  female: "👩",
  other: "🧑",
};

interface IntroStepProps {
  data: WizardData;
  update<K extends keyof WizardData>(key: K, value: WizardData[K]): void;
  onNext: () => void;
}

function SkeletonRow({ count, height = "h-12" }: { count: number; height?: string }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={`${height} animate-pulse rounded-2xl bg-neutral-200`} />
      ))}
    </>
  );
}

export function IntroStep({ data, update, onNext }: IntroStepProps) {
  const { data: genders = [], isLoading: gendersLoading } = useGetGenderQuery();
  const { data: languages = [], isLoading: languagesLoading } = useGetLanguageQuery();
  const { data: units = [], isLoading: unitsLoading } = useGetMeasurementUnitQuery();

  return (
    <StepShell
      eyebrow="Step 1 of 5"
      title={
        <>
          Let&apos;s build your
          <br />
          perfect plan.
        </>
      }
      lead="5 quick questions — we'll create a workout programme designed exactly for you."
      actions={
        <>
          <span className="text-sm text-neutral-500">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-fs-black underline">
              Log in
            </Link>
          </span>
          <button
            onClick={onNext}
            className="rounded-full bg-fs-black px-7 py-3 font-semibold text-white transition hover:bg-fs-ink-800"
          >
            Get started →
          </button>
        </>
      }
    >
      <div className="mb-10 flex items-start gap-4 rounded-2xl border border-fs-yellow/40 bg-fs-yellow-tint p-4">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-fs-yellow text-fs-black">
          <ShieldCheck className="h-5 w-5" />
        </div>
        <div>
          <div className="font-display font-bold">Your data is 100% private</div>
          <p className="mt-1 text-sm text-neutral-700">
            We only use your answers to build your plan. We never share or sell your data.
          </p>
        </div>
      </div>

      <StepSection label="I am a">
        <div className="grid grid-cols-3 gap-3">
          {gendersLoading ? (
            <SkeletonRow count={3} height="h-20" />
          ) : (
            genders.map((g) => (
              <Chip
                key={g.id}
                variant="tile"
                selected={data.genderId === g.id}
                onClick={() => update("genderId", g.id)}
              >
                <span className="text-2xl">
                  {GENDER_EMOJI[g.name.toLowerCase()] ?? "🧑"}
                </span>
                {g.name}
              </Chip>
            ))
          )}
        </div>
      </StepSection>

      <StepSection label="Language" className="mt-8">
        <div className="grid grid-cols-2 gap-3">
          {languagesLoading ? (
            <SkeletonRow count={2} />
          ) : (
            languages.map((l) => (
              <Chip
                key={l.id}
                variant="pill"
                selected={data.languageId === l.id}
                onClick={() => update("languageId", l.id)}
                className="rounded-xl! py-3"
              >
                {l.name}
              </Chip>
            ))
          )}
        </div>
      </StepSection>

      <StepSection label="Measurement" className="mt-8">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {unitsLoading ? (
            <SkeletonRow count={2} />
          ) : (
            units.map((u) => (
              <Chip
                key={u.id}
                variant="pill"
                selected={data.measurementUnitId === u.id}
                onClick={() => update("measurementUnitId", u.id)}
                className="rounded-xl! py-3"
              >
                {u.name}
              </Chip>
            ))
          )}
        </div>
      </StepSection>
    </StepShell>
  );
}
