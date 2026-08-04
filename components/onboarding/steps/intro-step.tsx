"use client";

import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import { useEffect } from "react";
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

const LANGUAGE_EMOJI: Record<string, string> = {
  english: "🇬🇧",
  nepali: "🇳🇵",
  hindi: "🇮🇳",
  spanish: "🇪🇸",
  french: "🇫🇷",
  german: "🇩🇪",
  chinese: "🇨🇳",
  japanese: "🇯🇵",
};

const MEASUREMENT_EMOJI: Record<string, string> = {
  metric: "📏",
  imperial: "🦅",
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

  // Auto-select defaults once API data loads
  useEffect(() => {
    if (genders.length > 0 && data.genderId === 0) {
      const male = genders.find((g) => g.name.toLowerCase() === "male");
      if (male) update("genderId", male.id);
    }
  }, [genders]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (languages.length > 0 && data.languageId === 0) {
      const english = languages.find((l) => l.name.toLowerCase() === "english");
      if (english) update("languageId", english.id);
    }
  }, [languages]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (units.length > 0 && data.measurementUnitId === 0) {
      const metric = units.find((u) => u.name.toLowerCase().includes("metric"));
      if (metric) update("measurementUnitId", metric.id);
    }
  }, [units]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <StepShell
      eyebrow="Step 1 of 6"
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
            languages.map((l) => {
              const emoji = LANGUAGE_EMOJI[l.name.toLowerCase()] ?? "🌐";
              return (
                <Chip
                  key={l.id}
                  variant="row"
                  selected={data.languageId === l.id}
                  onClick={() => update("languageId", l.id)}
                  className="rounded-xl! py-3"
                >
                  <span className="flex items-center gap-2 font-semibold">
                    <span className="text-xl">{emoji}</span>
                    {l.name}
                  </span>
                  <span
                    className={`h-4 w-4 rounded-full border-2 transition ${
                      data.languageId === l.id
                        ? "border-fs-black bg-fs-black"
                        : "border-neutral-300"
                    }`}
                  />
                </Chip>
              );
            })
          )}
        </div>
      </StepSection>

      <StepSection label="Measurement" className="mt-8">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {unitsLoading ? (
            <SkeletonRow count={2} />
          ) : (
            units.map((u) => {
              const key = u.name.toLowerCase().replace(/s$/, "");
              const emoji = MEASUREMENT_EMOJI[key] ?? MEASUREMENT_EMOJI[u.name.toLowerCase()] ?? "📐";
              return (
                <Chip
                  key={u.id}
                  variant="row"
                  selected={data.measurementUnitId === u.id}
                  onClick={() => update("measurementUnitId", u.id)}
                  className="rounded-xl! py-3"
                >
                  <span className="flex items-center gap-2 font-semibold">
                    <span className="text-xl">{emoji}</span>
                    {u.name}
                  </span>
                  <span
                    className={`h-4 w-4 rounded-full border-2 transition ${
                      data.measurementUnitId === u.id
                        ? "border-fs-black bg-fs-black"
                        : "border-neutral-300"
                    }`}
                  />
                </Chip>
              );
            })
          )}
        </div>
      </StepSection>
    </StepShell>
  );
}
