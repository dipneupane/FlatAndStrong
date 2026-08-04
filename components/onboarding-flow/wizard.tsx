"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { toast } from "sonner";
import { Clock, Dumbbell, ShieldCheck, Target } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { RadioDot, CheckBox } from "@/components/onboarding/chip";
import { RulerPicker } from "./ruler-picker";
import { CreateAccountStep } from "./steps/create-account-step";
import {
  useGetGenderQuery,
  useGetFitnessLevelQuery,
  useGetFitnessGoalQuery,
  useGetWorkOutDayQuery,
  useGetEquipmentQuery,
  useGetInjuryQuery,
  useGetLanguageQuery,
} from "@/store/services/master";
import { useUpdateProfileMutation } from "@/store/services/onboarding";
import {
  ALL_SCREENS,
  AUTO_ADVANCE_SCREENS,
  DEFAULT_STEP_DATA,
  NONE_ID,
  type ScreenId,
  type StepData,
} from "./types";


const DURATION_OPTIONS = [20, 30, 45, 60, 90, 120];

const AGE_RANGES = [
  { id: 1, name: "Under 18" },
  { id: 2, name: "18–25" },
  { id: 3, name: "26–35" },
  { id: 4, name: "36–45" },
  { id: 5, name: "46–55" },
  { id: 6, name: "56+" },
];

const TIME_PRESETS = [
  { label: "5 AM",  hour: 5,  minute: 0, emoji: "🌅" },
  { label: "6 AM",  hour: 6,  minute: 0, emoji: "🌄" },
  { label: "7 AM",  hour: 7,  minute: 0, emoji: "☀️" },
  { label: "9 AM",  hour: 9,  minute: 0, emoji: "🌤️" },
  { label: "12 PM", hour: 12, minute: 0, emoji: "🌞" },
  { label: "5 PM",  hour: 17, minute: 0, emoji: "🌇" },
  { label: "7 PM",  hour: 19, minute: 0, emoji: "🌆" },
  { label: "9 PM",  hour: 21, minute: 0, emoji: "🌙" },
];

const MEASUREMENT_OPTS = [
  { id: 1, label: "Metric",   desc: "Centimetres & kilograms", emoji: "📏" },
  { id: 2, label: "Imperial", desc: "Feet, inches & pounds",   emoji: "🦅" },
];

// ── Helpers ───────────────────────────────────────────────────────────────────

function ChipBtn({ selected, onClick, className, children }: {
  selected: boolean; onClick: () => void; className?: string; children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "border bg-white text-fs-black transition",
        selected ? "border-fs-yellow bg-fs-yellow" : "border-neutral-200 hover:border-fs-black",
        className,
      )}
    >
      {children}
    </button>
  );
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 py-2.5 text-sm">
      <span className="shrink-0 text-neutral-500">{label}</span>
      <span className="text-right font-semibold">{value || "—"}</span>
    </div>
  );
}

function ReviewCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-5">
      <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-neutral-500">{title}</p>
      <div className="divide-y divide-neutral-100">{children}</div>
    </div>
  );
}

// ── canProceed ────────────────────────────────────────────────────────────────

function canProceed(id: ScreenId, data: StepData): boolean {
  switch (id) {
    case "welcome":        return true;
    case "gender":         return data.genderId !== null;
    case "age_range":      return data.ageRangeId !== null;
    case "height":         return true;
    case "weight":         return true;
    case "fitness_level":  return data.fitnessLevelId !== null;
    case "fitness_goal":   return data.fitnessGoalId !== null;
    case "duration":       return data.sessionDuration > 0;
    case "workout_days":   return data.dayIds.length > 0;
    case "workout_time":   return true;
    case "equipment":      return data.equipmentIds.length > 0;
    case "injuries":       return data.contraindicationIds.length > 0;
    case "measurement":    return data.measurementUnitId !== 0;
    case "language":       return data.languageId !== null;
    case "review":         return true;
    case "create_account": return true; // form has its own submit button
  }
}

// ── WizardHeader ─────────────────────────────────────────────────────────────

function WizardHeader({ current, total }: { current: number; total: number }) {
  const pct = Math.round(((current + 1) / total) * 100);
  return (
    <header className="sticky top-0 z-20 border-b border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" aria-label="Flat & Strong home">
          <Image src="/logo.png" alt="Flat & Strong" width={120} height={32} className="h-8 w-auto object-contain" />
        </Link>
        <span />
        <Link href="/" className="text-sm text-neutral-500 transition hover:text-fs-black">
          Exit
        </Link>
      </div>
      <div className="relative h-1 bg-neutral-100">
        <div
          className="h-full bg-fs-yellow transition-all duration-300"
          style={{ width: `${pct}%` }}
          aria-hidden
        />
      </div>
    </header>
  );
}

// ── LoadingSkeleton ───────────────────────────────────────────────────────────

function LoadingSkeleton() {
  return (
    <div className="min-h-dvh bg-neutral-50">
      <header className="sticky top-0 z-20 border-b border-neutral-200 bg-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-4 sm:px-6">
          <Image src="/logo.png" alt="Flat & Strong" width={120} height={32} className="h-8 w-auto object-contain" />
          <div className="h-3 w-16 animate-pulse rounded bg-neutral-200" />
          <div className="h-3 w-6 animate-pulse rounded bg-neutral-200" />
        </div>
        <div className="h-1 w-full bg-neutral-100" />
      </header>
      <div className="mx-auto max-w-lg px-4 pt-8">
        <div className="mb-3 h-10 w-10 animate-pulse rounded-xl bg-neutral-200" />
        <div className="h-10 w-56 animate-pulse rounded-xl bg-neutral-200" />
        <div className="mt-2 h-4 w-72 animate-pulse rounded bg-neutral-200" />
        <div className="mt-10 space-y-3">
          {[1, 2, 3].map((i) => <div key={i} className="h-16 animate-pulse rounded-2xl bg-neutral-200" />)}
        </div>
      </div>
    </div>
  );
}

// ── Main Wizard ───────────────────────────────────────────────────────────────

export function OnboardingFlowWizard() {
  const router = useRouter();
  const { status } = useSession();

  // Snapshot auth state once session is known; prevents activeScreens from
  // changing mid-wizard if the session resolves after the user has already started.
  const resolvedAuthRef = useRef<boolean | null>(null);
  if (status !== "loading" && resolvedAuthRef.current === null) {
    resolvedAuthRef.current = status === "authenticated";
  }
  const isAuthenticated = resolvedAuthRef.current ?? false;

  const { data: genders       = [], isLoading: gL } = useGetGenderQuery();
  const { data: fitnessLevels = [], isLoading: fL } = useGetFitnessLevelQuery();
  const { data: fitnessGoals  = [], isLoading: gG } = useGetFitnessGoalQuery();
  const { data: workoutDays   = [], isLoading: dL } = useGetWorkOutDayQuery();
  const { data: equipment     = [], isLoading: eL } = useGetEquipmentQuery();
  const { data: injuries      = [], isLoading: iL } = useGetInjuryQuery();
  const { data: languages     = [], isLoading: lL } = useGetLanguageQuery();
  const ageRanges = AGE_RANGES;
  const masterLoading = gL || fL || gG || dL || eL || iL || lL;

  const [updateProfile, { isLoading: isUpdating }] = useUpdateProfileMutation();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [stepData, setStepData]         = useState<StepData>(DEFAULT_STEP_DATA);
  const [animKey, setAnimKey]           = useState(0);
  const directionRef                    = useRef<"forward" | "backward">("forward");

  // All users always reach the create_account screen;
  // authenticated users see a "go to dashboard" UI there instead of the signup form.
  const activeScreens = ALL_SCREENS;

  const currentScreen = activeScreens[currentIndex];
  const isFirst       = currentIndex === 0;
  const isLast        = currentIndex === activeScreens.length - 1;
  const isAutoAdvance = AUTO_ADVANCE_SCREENS.includes(currentScreen.id);
  const proceed       = canProceed(currentScreen.id, stepData);


  // Auto-select defaults when master data loads
  useEffect(() => {
    if (genders.length > 0 && stepData.genderId === null) {
      setStepData((d) => ({ ...d, genderId: genders[0].id }));
    }
  }, [genders]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (fitnessLevels.length > 0 && stepData.fitnessLevelId === null) {
      const beginner = fitnessLevels.find((l) => l.name.toLowerCase() === "beginner") ?? fitnessLevels[0];
      setStepData((d) => ({ ...d, fitnessLevelId: beginner.id }));
    }
  }, [fitnessLevels]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (fitnessGoals.length > 0 && stepData.fitnessGoalId === null) {
      const fatLoss = fitnessGoals.find((g) => g.name.toLowerCase().includes("fat")) ?? fitnessGoals[0];
      setStepData((d) => ({ ...d, fitnessGoalId: fatLoss.id }));
    }
  }, [fitnessGoals]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (workoutDays.length > 0 && stepData.dayIds.length === 0) {
      const targets = ["sunday", "monday", "tuesday", "friday"];
      const ids = workoutDays
        .filter((d) => targets.includes(d.name.toLowerCase()))
        .map((d) => d.id);
      if (ids.length > 0) setStepData((d) => ({ ...d, dayIds: ids }));
    }
  }, [workoutDays]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (languages.length > 0 && stepData.languageId === null) {
      const english = languages.find((l) => l.name.toLowerCase().includes("english")) ?? languages[0];
      setStepData((d) => ({ ...d, languageId: english.id }));
    }
  }, [languages]); // eslint-disable-line react-hooks/exhaustive-deps

  const onChange = useCallback((updates: Partial<StepData>) => {
    setStepData((d) => ({ ...d, ...updates }));
  }, []);

  function goToStep(nextIndex: number) {
    directionRef.current = nextIndex > currentIndex ? "forward" : "backward";
    setCurrentIndex(nextIndex);
    setAnimKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  const handleBack = () => {
    if (isFirst) { router.back(); return; }
    goToStep(currentIndex - 1);
  };

  const handleNext = () => {
    if (!isLast) { goToStep(currentIndex + 1); return; }
    handleComplete();
  };

  async function handleComplete() {
    try {
      const { hour, minute } = stepData.workoutTime;
      const timeHHMM = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
      const res = await updateProfile({
        nickName:            "",
        planName:            "",
        fitnessLevelId:      stepData.fitnessLevelId ?? 0,
        fitnessGoalId:       stepData.fitnessGoalId ?? 0,
        sessionDuration:     stepData.sessionDuration,
        equipmentIds:        stepData.equipmentIds.filter((id) => id !== NONE_ID),
        contraindicationIds: stepData.contraindicationIds.filter((id) => id !== NONE_ID),
        workoutDays:         stepData.dayIds.map((id) => ({ dayId: id, preferredTime: timeHHMM })),
      });
      if (!res.data?.succeeded) {
        toast.error(res.data?.messages?.[0] ?? "Something went wrong.");
        return;
      }
      toast.success("Profile saved!");
      router.push("/dashboard");
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  }

  if (masterLoading) return <LoadingSkeleton />;

  // ── renderContent ─────────────────────────────────────────────────────────

  function renderContent() {
    const id = currentScreen.id;

    switch (id) {

      case "welcome":
        return (
          <div className="space-y-4">
            {/* Privacy card */}
            <div className="flex items-start gap-4 rounded-2xl border border-fs-yellow/40 bg-fs-yellow-tint p-4">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-fs-yellow text-fs-black">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <div className="font-display font-bold">Your data is 100% private</div>
                <p className="mt-1 text-sm text-fs-yellow-deep">
                  We only use your answers to build your plan. We never share or sell your data.
                </p>
              </div>
            </div>

            {/* Feature rows */}
            <div className="space-y-3 pt-1">
              {[
                { icon: <Dumbbell className="h-5 w-5" />, text: "Personalised workout plan" },
                { icon: <Target   className="h-5 w-5" />, text: "Matched to your fitness level & goals" },
                { icon: <Clock    className="h-5 w-5" />, text: "Fits your schedule & equipment" },
              ].map(({ icon, text }) => (
                <div key={text} className="flex items-center gap-4">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-neutral-200 bg-white text-fs-black">
                    {icon}
                  </div>
                  <span className="font-semibold">{text}</span>
                </div>
              ))}
            </div>

            {!isAuthenticated && (
              <p className="pt-1 text-sm text-neutral-500">
                Already have an account?{" "}
                <Link href="/login" className="font-semibold text-fs-black underline">Log in</Link>
              </p>
            )}
          </div>
        );

      case "gender":
        return (
          <div className="grid grid-cols-3 gap-3">
            {genders.map((g) => (
              <ChipBtn
                key={g.id}
                selected={stepData.genderId === g.id}
                onClick={() => { onChange({ genderId: g.id }); setTimeout(handleNext, 200); }}
                className="rounded-2xl p-5 text-center text-sm font-semibold"
              >
                {g.name}
              </ChipBtn>
            ))}
          </div>
        );

      case "age_range":
        return (
          <div className="grid grid-cols-2 gap-3">
            {ageRanges.map((a) => (
              <ChipBtn
                key={a.id}
                selected={stepData.ageRangeId === a.id}
                onClick={() => { onChange({ ageRangeId: a.id }); setTimeout(handleNext, 200); }}
                className="rounded-2xl px-4 py-5 text-center font-semibold"
              >
                {a.name}
              </ChipBtn>
            ))}
          </div>
        );

      case "height":
        return (
          <div className="-mx-4">
            <RulerPicker
              value={stepData.heightInCm}
              min={100} max={250}
              unit="cm"
              majorEvery={10} labelEvery={10}
              onChange={(v) => onChange({ heightInCm: v })}
            />
          </div>
        );

      case "weight":
        return (
          <div className="-mx-4">
            <RulerPicker
              value={stepData.weightInKg}
              min={30} max={200}
              unit="kg"
              majorEvery={10} labelEvery={10}
              onChange={(v) => onChange({ weightInKg: v })}
            />
          </div>
        );

      case "fitness_level":
        return (
          <div className="grid gap-3">
            {fitnessLevels.map((l) => {
              const selected = stepData.fitnessLevelId === l.id;
              return (
                <ChipBtn
                  key={l.id}
                  selected={selected}
                  onClick={() => { onChange({ fitnessLevelId: l.id }); setTimeout(handleNext, 200); }}
                  className="flex items-center gap-3 rounded-2xl px-4 py-4 text-left"
                >
                  <span className="flex-1">
                    <span className="block font-display font-bold">{l.name}</span>
                    {l.description && <span className="mt-0.5 block text-sm text-neutral-600">{l.description}</span>}
                  </span>
                  <RadioDot selected={selected} />
                </ChipBtn>
              );
            })}
          </div>
        );

      case "fitness_goal":
        return (
          <div className="grid gap-3 sm:grid-cols-2">
            {fitnessGoals.map((g) => {
              const selected = stepData.fitnessGoalId === g.id;
              return (
                <ChipBtn
                  key={g.id}
                  selected={selected}
                  onClick={() => { onChange({ fitnessGoalId: g.id }); setTimeout(handleNext, 200); }}
                  className="flex flex-col rounded-2xl px-4 py-5 text-left"
                >
                  <span className="block font-display font-bold">{g.name}</span>
                  {g.description && <span className="mt-0.5 block text-xs text-neutral-600">{g.description}</span>}
                </ChipBtn>
              );
            })}
          </div>
        );

      case "duration":
        return (
          <div className="grid grid-cols-3 gap-3">
            {DURATION_OPTIONS.map((d) => (
              <ChipBtn
                key={d}
                selected={stepData.sessionDuration === d}
                onClick={() => { onChange({ sessionDuration: d }); setTimeout(handleNext, 200); }}
                className="rounded-2xl py-5 text-center"
              >
                <span className="block font-display text-2xl font-bold">{d}</span>
                <span className="block text-xs text-neutral-500">min</span>
              </ChipBtn>
            ))}
          </div>
        );

      case "workout_days":
        return (
          <div className="grid grid-cols-2 gap-3">
            {workoutDays.map((d) => {
              const selected = stepData.dayIds.includes(d.id);
              return (
                <ChipBtn
                  key={d.id}
                  selected={selected}
                  onClick={() => {
                    const set = new Set(stepData.dayIds);
                    if (set.has(d.id)) set.delete(d.id); else set.add(d.id);
                    onChange({ dayIds: Array.from(set) });
                  }}
                  className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-left font-semibold"
                >
                  <span>{d.name}</span>
                  <CheckBox selected={selected} />
                </ChipBtn>
              );
            })}
          </div>
        );

      case "workout_time":
        return (
          <div className="grid grid-cols-2 gap-3">
            {TIME_PRESETS.map((t) => {
              const selected = stepData.workoutTime.hour === t.hour && stepData.workoutTime.minute === t.minute;
              return (
                <ChipBtn
                  key={t.label}
                  selected={selected}
                  onClick={() => { onChange({ workoutTime: { hour: t.hour, minute: t.minute } }); setTimeout(handleNext, 200); }}
                  className="rounded-2xl px-4 py-4 text-center font-semibold"
                >
                  {t.label}
                </ChipBtn>
              );
            })}
          </div>
        );

      case "equipment": {
        const noneEq = stepData.equipmentIds.includes(NONE_ID);
        function toggleEquip(eid: number) {
          if (eid === NONE_ID) { onChange({ equipmentIds: noneEq ? [] : [NONE_ID] }); return; }
          const without = stepData.equipmentIds.filter((i) => i !== NONE_ID);
          const set = new Set(without);
          if (set.has(eid)) set.delete(eid); else set.add(eid);
          onChange({ equipmentIds: Array.from(set) });
        }
        return (
          <div className="grid gap-2 sm:grid-cols-2">
            <ChipBtn selected={noneEq} onClick={() => toggleEquip(NONE_ID)}
              className="flex items-center justify-between rounded-xl px-4 py-3 font-semibold sm:col-span-2">
              <span>None</span>
              <CheckBox selected={noneEq} />
            </ChipBtn>
            {equipment.map((eq) => {
              const selected = stepData.equipmentIds.includes(eq.id);
              return (
                <ChipBtn key={eq.id} selected={selected} onClick={() => toggleEquip(eq.id)}
                  className="flex items-center justify-between rounded-xl px-4 py-3 text-left font-semibold">
                  <span className="flex-1">{eq.name}</span>
                  <CheckBox selected={selected} />
                </ChipBtn>
              );
            })}
          </div>
        );
      }

      case "injuries": {
        const noneInj = stepData.contraindicationIds.includes(NONE_ID);
        function toggleInj(iid: number) {
          if (iid === NONE_ID) { onChange({ contraindicationIds: [NONE_ID] }); return; }
          const without = stepData.contraindicationIds.filter((i) => i !== NONE_ID);
          const set = new Set(without);
          if (set.has(iid)) set.delete(iid); else set.add(iid);
          const result = Array.from(set);
          onChange({ contraindicationIds: result.length > 0 ? result : [NONE_ID] });
        }
        return (
          <div className="grid gap-2 sm:grid-cols-2">
            <ChipBtn selected={noneInj} onClick={() => toggleInj(NONE_ID)}
              className="flex items-center justify-between rounded-xl px-4 py-3 font-semibold sm:col-span-2">
              <span>None</span>
              <CheckBox selected={noneInj} />
            </ChipBtn>
            {injuries.map((inj) => {
              const selected = stepData.contraindicationIds.includes(inj.id);
              return (
                <ChipBtn key={inj.id} selected={selected} onClick={() => toggleInj(inj.id)}
                  className="flex items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-semibold">
                  <span>{inj.name}</span>
                  <CheckBox selected={selected} />
                </ChipBtn>
              );
            })}
          </div>
        );
      }

      case "measurement":
        return (
          <div className="grid gap-3">
            {MEASUREMENT_OPTS.map((m) => {
              const selected = stepData.measurementUnitId === m.id;
              return (
                <ChipBtn
                  key={m.id}
                  selected={selected}
                  onClick={() => { onChange({ measurementUnitId: m.id }); setTimeout(handleNext, 200); }}
                  className="flex items-center gap-4 rounded-2xl px-5 py-4"
                >
                  <span className="flex-1 text-left">
                    <span className="block font-display font-bold">{m.label}</span>
                    <span className="block text-sm text-neutral-600">{m.desc}</span>
                  </span>
                  <RadioDot selected={selected} />
                </ChipBtn>
              );
            })}
          </div>
        );

      case "language":
        return (
          <div className="grid grid-cols-2 gap-3">
            {languages.map((l) => {
              const selected = stepData.languageId === l.id;
              return (
                <ChipBtn
                  key={l.id}
                  selected={selected}
                  onClick={() => { onChange({ languageId: l.id }); setTimeout(handleNext, 200); }}
                  className="flex items-center justify-between rounded-2xl px-4 py-4 font-semibold"
                >
                  <span className="flex-1 text-left">{l.name}</span>
                  <RadioDot selected={selected} />
                </ChipBtn>
              );
            })}
          </div>
        );

      case "review": {
        const h   = stepData.workoutTime.hour;
        const m   = stepData.workoutTime.minute;
        const per = h >= 12 ? "PM" : "AM";
        const h12 = ((h + 11) % 12) + 1;
        const timeStr = `${h12}:${String(m).padStart(2, "0")} ${per}`;

        const levelName = fitnessLevels.find((l) => l.id === stepData.fitnessLevelId)?.name ?? "—";
        const goalName  = fitnessGoals.find((g) => g.id === stepData.fitnessGoalId)?.name ?? "—";
        const genderName = genders.find((g) => g.id === stepData.genderId)?.name ?? "—";
        const ageName   = ageRanges.find((a) => a.id === stepData.ageRangeId)?.name ?? "—";
        const langName  = languages.find((l) => l.id === stepData.languageId)?.name ?? "—";
        const dayNames  = workoutDays.filter((d) => stepData.dayIds.includes(d.id)).map((d) => d.name).join(", ");
        const equipNames = stepData.equipmentIds.includes(NONE_ID) ? "None"
          : equipment.filter((e) => stepData.equipmentIds.includes(e.id)).map((e) => e.name).join(", ");
        const injuryNames = stepData.contraindicationIds.includes(NONE_ID) ? "None"
          : injuries.filter((i) => stepData.contraindicationIds.includes(i.id)).map((i) => i.name).join(", ");

        return (
          <div className="space-y-4">
            <ReviewCard title="About you">
              <ReviewRow label="Gender"    value={genderName} />
              <ReviewRow label="Age range" value={ageName} />
              <ReviewRow label="Height"    value={`${stepData.heightInCm} cm`} />
              <ReviewRow label="Weight"    value={`${stepData.weightInKg} kg`} />
            </ReviewCard>
            <ReviewCard title="Fitness profile">
              <ReviewRow label="Level" value={levelName} />
              <ReviewRow label="Goal"  value={goalName} />
            </ReviewCard>
            <ReviewCard title="Schedule">
              <ReviewRow label="Days"     value={dayNames || "—"} />
              <ReviewRow label="Duration" value={`${stepData.sessionDuration} min`} />
              <ReviewRow label="Time"     value={timeStr} />
            </ReviewCard>
            <ReviewCard title="Setup">
              <ReviewRow label="Equipment" value={equipNames || "—"} />
              <ReviewRow label="Injuries"  value={injuryNames} />
              <ReviewRow label="Language"  value={langName} />
            </ReviewCard>
          </div>
        );
      }

      case "create_account":
        return (
          <CreateAccountStep
            data={stepData}
            onChange={onChange}
            onComplete={() => router.push("/onboarding/success")}
            masterData={{ fitnessLevels, fitnessGoals, workoutDays, equipment, injuries }}
          />
        );
    }
  }

  // ── Render ────────────────────────────────────────────────────────────────

  return (
    <div className="flex min-h-dvh flex-col bg-neutral-50 text-fs-black">
      <WizardHeader current={currentIndex} total={activeScreens.length} />

      <main className="mx-auto w-full max-w-lg flex-1 px-4 pb-32 flex flex-col justify-center">
        <div
          key={animKey}
          className={cn(
            directionRef.current === "forward" ? "step-enter-forward" : "step-enter-backward",
          )}
        >
          {/* Title */}
          <div className="mb-8 text-center">
            <h1 className="font-display text-3xl font-bold leading-tight sm:text-4xl">
              {currentScreen.title}
            </h1>
            <p className="mt-2 text-neutral-600">{currentScreen.subtitle}</p>
          </div>

          {renderContent()}
        </div>
      </main>

      {/* Fixed bottom nav */}
      <div className="fixed inset-x-0 bottom-0 border-t border-neutral-200 bg-white px-4 py-4 safe-bottom">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleBack}
            className="text-sm font-semibold text-neutral-600 hover:text-fs-black"
          >
            ← Back
          </button>

          {/* CTA: hidden for auto-advance screens unless a value is already selected (e.g. back navigation or pre-filled default) */}
          {(!isAutoAdvance || proceed) && currentScreen.id !== "create_account" ? (
            <button
              type="button"
              onClick={handleNext}
              disabled={!proceed || isUpdating}
              className={cn(
                "rounded-full px-6 py-2.5 text-sm font-semibold transition",
                proceed && !isUpdating
                  ? "bg-fs-black text-white hover:bg-fs-ink-800"
                  : "cursor-not-allowed bg-neutral-200 text-neutral-400",
              )}
            >
              {isUpdating ? "Saving…" : isLast ? "Finish setup" : currentScreen.id === "welcome" ? "Let's go →" : "Continue →"}
            </button>
          ) : (
            <span />
          )}
        </div>
      </div>
    </div>
  );
}
