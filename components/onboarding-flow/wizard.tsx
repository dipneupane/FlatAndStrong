"use client";

// Web onboarding: a screen-for-screen copy of the Flat&Strong mobile onboarding
// (Fns-Mobile/app/auth/user-onboarding.tsx + styles/auth/userOnboarding.styles.ts): same screens,
// order, copy, defaults, icons, colours and sizes. Nothing advances on its own: every screen moves
// on only with its button. At the end the account is created here (email, or Google), then the
// success page offers the app downloads.

import { useCallback, useEffect, useRef, useState } from "react";
import { Inter } from "next/font/google";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import { FiEye, FiEyeOff } from "react-icons/fi";
import type { IconType } from "react-icons";
import {
  MdAccessibility, MdAccessibilityNew, MdAccessTime, MdBolt, MdChevronLeft, MdChevronRight, MdClose,
  MdDirectionsRun, MdDirectionsWalk, MdErrorOutline, MdFitnessCenter, MdFlag, MdLightbulbOutline,
  MdLocalFireDepartment, MdMan, MdMilitaryTech, MdPerson, MdRepeat, MdReplay, MdSchedule,
  MdSelfImprovement, MdShield, MdShuffle, MdSportsMartialArts, MdSquareFoot, MdStraighten,
  MdSwapVert, MdSyncAlt, MdTrackChanges, MdTrendingUp, MdWoman,
} from "react-icons/md";
import { cn } from "@/lib/utils";
import { auth } from "@/lib/firebase";
import { BrandLogo } from "@/components/landing/brand-logo";
import { RulerPicker } from "./ruler-picker";
import {
  useGetAgeRangeQuery,
  useGetEquipmentQuery,
  useGetFitnessGoalQuery,
  useGetFitnessLevelQuery,
  useGetGenderQuery,
  useGetInjuryQuery,
  useGetLanguageQuery,
  useGetTrainingExperienceQuery,
  useGetTrainingStyleQuery,
  useGetWorkOutDayQuery,
} from "@/store/services/master";
import {
  useLazyIsEmailAlreadyExistQuery,
  useSignUpByEmailMutation,
  useSignUpByGoogleMutation,
} from "@/store/services/account";
import type { SignUpPreferences } from "@/store/services/account/types";
import {
  ALL_SCREENS,
  DEFAULT_STEP_DATA,
  HEIGHT_IMPERIAL,
  HEIGHT_METRIC,
  NONE_ID,
  WEIGHT_IMPERIAL,
  WEIGHT_METRIC,
  toCm,
  toKg,
  validators,
  type RulerConfig,
  type StepData,
} from "./types";

const inter = Inter({ subsets: ["latin"], weight: ["400", "600", "700", "900"] });

/** Where the success page reads the new account's email (never in the URL). */
export const ONBOARDING_EMAIL_KEY = "fs.onboarding.email";

const DURATION_OPTIONS = [20, 30, 45, 60, 90, 120];
const TIME_PRESETS = [
  { label: "5 AM", hour: 5, minute: 0 },
  { label: "6 AM", hour: 6, minute: 0 },
  { label: "7 AM", hour: 7, minute: 0 },
  { label: "9 AM", hour: 9, minute: 0 },
  { label: "12 PM", hour: 12, minute: 0 },
  { label: "5 PM", hour: 17, minute: 0 },
  { label: "7 PM", hour: 19, minute: 0 },
  { label: "9 PM", hour: 21, minute: 0 },
];
const BUILD_STEPS = [
  "Reading your goal & experience",
  "Choosing your weekly split",
  "Selecting your exercises",
  "Balancing your weekly volume",
  "Personalizing sets, reps & weight",
];

type Item = { id: number; name: string; uniqueName?: string; description?: string };
const key = (i?: Item) => i?.uniqueName ?? i?.name ?? "";
const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();

// Icons, same rules as the app.
const levelIcon = (n: string): IconType =>
  n.includes("beginner") ? MdDirectionsWalk : n.includes("intermediate") ? MdDirectionsRun : n.includes("advanced") ? MdSportsMartialArts : MdFitnessCenter;
const experienceIcon = (n: string): IconType =>
  n.includes("new") || n.includes("never") ? MdFlag : n.includes("return") ? MdReplay : n.includes("building") ? MdTrendingUp : MdMilitaryTech;
const goalIcon = (n: string): IconType =>
  n.includes("fat") || n.includes("loss") ? MdLocalFireDepartment
    : n.includes("muscle") || n.includes("gain") ? MdFitnessCenter
      : n.includes("strength") ? MdSportsMartialArts
        : n.includes("endurance") || n.includes("cardio") ? MdDirectionsRun
          : n.includes("mobility") || n.includes("flex") ? MdAccessibilityNew
            : MdTrackChanges;
const styleIcon = (n: string): IconType =>
  n.includes("full body") ? MdAccessibilityNew
    : n.includes("upper") || n.includes("lower") ? MdSwapVert
      : n.includes("push") || n.includes("pull") || n.includes("legs") ? MdRepeat
        : n.includes("strength") ? MdSportsMartialArts
          : n.includes("functional") ? MdSyncAlt
            : n.includes("athletic") ? MdBolt
              : n.includes("hybrid") ? MdShuffle
                : n.includes("calisthenic") ? MdSelfImprovement
                  : n.includes("mobility") || n.includes("flex") ? MdAccessibility
                    : MdFitnessCenter;

// The API's message from a response or an error (camelCase normally; PascalCase from its
// unhandled-error handler), or a clear note when the server couldn't be reached.
type ApiLike = { succeeded?: boolean; Succeeded?: boolean; messages?: string[]; Messages?: string[] };
const apiFailed = (r?: ApiLike | null) => !!r && (r.succeeded === false || r.Succeeded === false);
const apiMessage = (r?: ApiLike | null) => r?.messages?.[0] ?? r?.Messages?.[0] ?? null;
function errorMessage(err: unknown, fallback: string): string {
  const e = err as { status?: number | string; data?: ApiLike | string; error?: string };
  if (e?.data && typeof e.data === "object" && apiMessage(e.data)) return apiMessage(e.data)!;
  if (e?.status === "FETCH_ERROR") return "We couldn't reach the server. Check your connection and try again.";
  if (typeof e?.status === "number") return `${fallback} (server error ${e.status})`;
  return fallback;
}

// Google's own sign-in errors, in plain words.
function firebaseMessage(code: string | undefined, message: string | undefined): string {
  switch (code) {
    case "auth/popup-blocked":
      return "Your browser blocked the Google window. Allow pop-ups for this site and try again.";
    case "auth/unauthorized-domain":
      return "Google sign-in isn't enabled for this website address yet. Add it under Firebase › Authentication › Settings › Authorized domains.";
    case "auth/operation-not-allowed":
      return "Google sign-in is turned off for this app in Firebase.";
    case "auth/network-request-failed":
      return "We couldn't reach Google. Check your connection and try again.";
    default:
      return `Google sign-up failed${code ? ` (${code})` : ""}. ${message ?? ""}`.trim();
  }
}

const fmtTime = (h: number, m: number) => {
  const period = h >= 12 ? "PM" : "AM";
  const dh = h > 12 ? h - 12 : h === 0 ? 12 : h;
  return `${String(dh).padStart(2, "0")}:${String(m).padStart(2, "0")} ${period}`;
};

// ── Building blocks (mobile styles, 1:1) ─────────────────────────────────────

const SELECTABLE = "border-2 transition-colors";
const ON = "border-[#ffdd00] bg-[#FFFBEB]";
const OFF = "border-[#EBEBEB] bg-[#FAFAFA] hover:border-[#dddddd]";

function Radio({ active }: { active: boolean }) {
  return (
    <span
      className={cn(
        "grid h-[22px] w-[22px] shrink-0 place-items-center rounded-full border-2",
        active ? "border-[#ffdd00] bg-[#ffdd00]" : "border-[#DDDDDD]",
      )}
    >
      {active && <span className="h-2 w-2 rounded-full bg-[#1A1A1A]" />}
    </span>
  );
}

function ListRow({ active, onClick, icon: Icon, title, sub }: {
  active: boolean; onClick: () => void; icon?: IconType; title: string; sub?: string | null;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn("flex w-full items-center justify-between gap-3 rounded-2xl px-[18px] py-[18px] text-left", SELECTABLE, active ? ON : OFF)}
    >
      <span className="flex flex-1 items-center gap-3">
        {Icon && (
          <span className={cn("grid h-[38px] w-[38px] shrink-0 place-items-center rounded-[10px]", active ? "bg-[#FEF08A]" : "bg-[#EFEFEF]")}>
            <Icon size={20} color={active ? "#1A1A1A" : "#999"} />
          </span>
        )}
        <span className="flex-1">
          <span className={cn("block text-[15px] font-semibold", active ? "text-[#1A1A1A]" : "text-[#444]")}>{title}</span>
          {sub ? <span className="mt-0.5 block text-xs text-[#AAA]">{sub}</span> : null}
        </span>
      </span>
      <Radio active={active} />
    </button>
  );
}

function BigCard({ active, onClick, icon: Icon, iconSize, label, sub }: {
  active: boolean; onClick: () => void; icon: IconType; iconSize: number; label: string; sub?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn("flex flex-1 flex-col items-center gap-2.5 rounded-[20px] py-8", SELECTABLE, active ? ON : OFF)}
    >
      <Icon size={iconSize} color={active ? "#1A1A1A" : "#CCCCCC"} />
      <span className={cn("text-base font-bold", active ? "text-[#1A1A1A]" : "text-[#BBBBBB]")}>{label}</span>
      {sub ? <span className={cn("text-xs", active ? "text-[#888]" : "text-[#CCCCCC]")}>{sub}</span> : null}
    </button>
  );
}

function InlineError({ text }: { text?: string }) {
  return text ? <p className="-mb-1 text-xs text-[#FF3B30]">{text}</p> : null;
}

function UnitToggle({ unitId, labels, onSelect }: { unitId: number; labels: [string, string]; onSelect: (id: number) => void }) {
  return (
    <div className="mx-auto mb-5 flex w-fit gap-2.5">
      {[1, 2].map((id, i) => (
        <button
          key={id}
          type="button"
          onClick={() => onSelect(id)}
          className={cn(
            "rounded-full border-2 px-6 py-2.5 text-sm font-semibold",
            unitId === id ? "border-[#ffdd00] bg-[#FFFBEB] text-[#1A1A1A]" : "border-[#EBEBEB] bg-[#FAFAFA] text-[#BBBBBB]",
          )}
        >
          {labels[i]}
        </button>
      ))}
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" width={22} height={22} aria-hidden>
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );
}

function Spinner({ className }: { className?: string }) {
  return <span className={cn("inline-block h-5 w-5 animate-spin rounded-full border-2 border-[#1A1A1A]/25 border-t-[#1A1A1A]", className)} />;
}

/** Shown while the account (and the first plan) is being created: the app's "Building your plan". */
function BuildingOverlay({ step }: { step: number }) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white px-8">
      <div className="mb-6 grid h-16 w-16 place-items-center rounded-2xl bg-[#ffdd00]">
        <Spinner className="h-7 w-7" />
      </div>
      <h2 className="text-center text-[22px] font-black text-[#1A1A1A]">Building your personalized plan</h2>
      <p className="mt-2 max-w-sm text-center text-[15px] text-[#999]">
        Sit tight — we&apos;re tailoring every detail to your goals, schedule and equipment.
      </p>
      <ul className="mt-8 w-full max-w-sm space-y-3">
        {BUILD_STEPS.map((s, i) => (
          <li key={s} className={cn("flex items-center gap-3 text-sm", i <= step ? "text-[#1A1A1A]" : "text-[#CCCCCC]")}>
            <span className={cn("grid h-5 w-5 place-items-center rounded-full text-[11px] font-bold", i < step ? "bg-[#ffdd00]" : i === step ? "border-2 border-[#ffdd00]" : "border-2 border-[#EBEBEB]")}>
              {i < step ? "✓" : ""}
            </span>
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}

// ── Wizard ────────────────────────────────────────────────────────────────────

export function OnboardingFlowWizard() {
  const router = useRouter();

  const { data: genders = [], isLoading: l1, isError: e1, refetch: r1 } = useGetGenderQuery();
  const { data: fitnessLevels = [], isLoading: l2, isError: e2, refetch: r2 } = useGetFitnessLevelQuery();
  const { data: fitnessGoals = [], isLoading: l3, isError: e3, refetch: r3 } = useGetFitnessGoalQuery();
  const { data: trainingStyles = [], isLoading: l4, isError: e4, refetch: r4 } = useGetTrainingStyleQuery();
  const { data: trainingExperiences = [], isLoading: l5, isError: e5, refetch: r5 } = useGetTrainingExperienceQuery();
  const { data: workoutDays = [], isLoading: l6, isError: e6, refetch: r6 } = useGetWorkOutDayQuery();
  const { data: equipment = [], isLoading: l7, isError: e7, refetch: r7 } = useGetEquipmentQuery();
  const { data: injuries = [], isLoading: l8, isError: e8, refetch: r8 } = useGetInjuryQuery();
  const { data: languages = [], isLoading: l9, isError: e9, refetch: r9 } = useGetLanguageQuery();
  const { data: ageRanges = [], isLoading: l10, isError: e10, refetch: r10 } = useGetAgeRangeQuery();
  const masterLoading = l1 || l2 || l3 || l4 || l5 || l6 || l7 || l8 || l9 || l10;
  const masterError = e1 || e2 || e3 || e4 || e5 || e6 || e7 || e8 || e9 || e10;
  const retryMaster = () => [r1, r2, r3, r4, r5, r6, r7, r8, r9, r10].forEach((r) => r());

  const [checkEmail] = useLazyIsEmailAlreadyExistQuery();
  const [signUpByEmail] = useSignUpByEmailMutation();
  const [signUpByGoogle] = useSignUpByGoogleMutation();

  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<"forward" | "backward">("forward");
  const [data, setData] = useState<StepData>(DEFAULT_STEP_DATA);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [checking, setChecking] = useState(false);
  const [googleBusy, setGoogleBusy] = useState(false);
  const [building, setBuilding] = useState<number | null>(null); // build step while creating the account
  const timeInput = useRef<HTMLInputElement>(null);

  const screens = ALL_SCREENS;
  const screen = screens[index];
  const isFirst = index === 0;
  const isLast = index === screens.length - 1;
  const isImperial = data.measurementUnitId === 2;

  // Defaults once the lists load, exactly like the app (only unset fields).
  useEffect(() => {
    if (masterLoading) return;
    setData((d) => {
      const n = { ...d };
      if (n.genderId === null && genders.length)
        n.genderId = (genders.find((g) => /male/i.test(g.name) && !/female/i.test(g.name)) ?? genders[0]).id;
      if (n.ageRangeId === null && ageRanges.length) n.ageRangeId = ageRanges[0].id;
      if (n.fitnessLevelId === null && fitnessLevels.length)
        n.fitnessLevelId = (fitnessLevels.find((l) => l.name.toLowerCase().includes("beginner")) ?? fitnessLevels[0]).id;
      if (n.fitnessGoalId === null && fitnessGoals.length)
        n.fitnessGoalId = (fitnessGoals.find((g) => /fat|loss/i.test(g.name)) ?? fitnessGoals[0]).id;
      if (n.trainingStyleId === null && trainingStyles.length)
        n.trainingStyleId = (trainingStyles.find((s) => /full body/i.test(s.name)) ?? trainingStyles[0]).id;
      if (n.trainingExperienceId === null && trainingExperiences.length) n.trainingExperienceId = trainingExperiences[0].id;
      if (n.dayIds.length === 0 && workoutDays.length) {
        const defaults = ["sunday", "monday", "wednesday", "thursday", "friday"];
        n.dayIds = workoutDays.filter((x) => defaults.includes(x.name.toLowerCase())).map((x) => x.id);
      }
      if (n.equipmentIds.length === 0 && equipment.length)
        n.equipmentIds = [(equipment.find((e) => /gym|full/i.test(e.name)) ?? equipment[0]).id];
      if (n.languageId === null && languages.length) {
        const wanted = typeof navigator !== "undefined" && navigator.language.toLowerCase().startsWith("ne") ? "nepali" : "english";
        n.languageId = (languages.find((l) => key(l).toLowerCase() === wanted) ?? languages.find((l) => l.name.toLowerCase().includes(wanted)) ?? languages[0]).id;
      }
      return n;
    });
  }, [masterLoading]); // eslint-disable-line react-hooks/exhaustive-deps

  const set = useCallback((u: Partial<StepData>) => setData((d) => ({ ...d, ...u })), []);
  const clearError = (k: string) => setErrors((e) => ({ ...e, [k]: "" }));

  const go = (next: number) => {
    setDirection(next > index ? "forward" : "backward");
    setIndex(next);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  };
  const back = () => (isFirst ? router.push("/") : go(index - 1));

  // ── Payload (unique names, like the app) ────────────────────────────────
  const preferences = (): SignUpPreferences => {
    const { hour, minute } = data.workoutTime;
    return {
      genderId: data.genderId ?? 0,
      ageRangeId: data.ageRangeId ?? 0,
      heightInCm: toCm(data.heightInCm, data.measurementUnitId),
      weightInKg: toKg(data.weightInKg, data.measurementUnitId),
      languageId: data.languageId ?? 0,
      measurementUnitId: data.measurementUnitId,
      trainingExperienceId: data.trainingExperienceId,
      fitnessLevel: key(fitnessLevels.find((l) => l.id === data.fitnessLevelId)),
      fitnessGoal: key(fitnessGoals.find((g) => g.id === data.fitnessGoalId)),
      trainingStyle: key(trainingStyles.find((s) => s.id === data.trainingStyleId)),
      sessionDurationInMinutes: data.sessionDuration,
      userTimeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      workoutTime: `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}:00`,
      days: data.dayIds.map((id) => key(workoutDays.find((d) => d.id === id))).filter(Boolean),
      equipments: data.equipmentIds.filter((id) => id !== NONE_ID).map((id) => key(equipment.find((e) => e.id === id))).filter(Boolean),
      injuries: data.contraindicationIds.filter((id) => id !== NONE_ID).map((id) => key(injuries.find((i) => i.id === id))).filter(Boolean),
    };
  };

  // While the account and the first plan are created: step through the build list.
  const startBuilding = () => {
    setBuilding(0);
    let s = 0;
    const timer = setInterval(() => {
      s = Math.min(s + 1, BUILD_STEPS.length - 1);
      setBuilding(s);
    }, 1800);
    return () => clearInterval(timer);
  };

  const finished = (email: string | null) => {
    try {
      if (email) sessionStorage.setItem(ONBOARDING_EMAIL_KEY, email);
    } catch {
      // the success page just won't name the email
    }
    router.push("/onboarding/success");
  };

  // ── Next / complete ─────────────────────────────────────────────────────
  const next = async () => {
    if (checking || googleBusy || building !== null) return;
    const id = screen.id;
    const e: Record<string, string> = {};
    if (id === "fitness_level" && !data.fitnessLevelId) e.fitnessLevel = "Please select your fitness level";
    if (id === "fitness_goal" && !data.fitnessGoalId) e.fitnessGoal = "Please select your fitness goal";
    if (id === "training_style" && !data.trainingStyleId) e.trainingStyle = "Please select a training style";
    if (id === "training_experience" && !data.trainingExperienceId) e.trainingExperience = "Please select your training experience";
    if (id === "workout_days" && data.dayIds.length === 0) e.workoutDays = "Please select at least one day";
    if (id === "create_account") {
      const em = validators.email(data.email.trim());
      const pw = validators.password(data.password);
      const cp = validators.confirmPassword(data.password, data.confirmPassword);
      if (em) e.email = em;
      if (pw) e.password = pw;
      if (cp) e.confirmPassword = cp;
    }
    if (Object.values(e).some(Boolean)) {
      setErrors(e);
      return;
    }
    if (!isLast) {
      go(index + 1);
      return;
    }

    // Create the account with email.
    const email = data.email.trim();
    setChecking(true);
    try {
      const exists = await checkEmail(email).unwrap();
      if (exists.data === true) {
        setErrors({ email: "An account with this email already exists. Please sign in instead." });
        return;
      }
    } catch {
      setErrors({ email: "Could not verify this email. Check your internet connection and try again." });
      return;
    } finally {
      setChecking(false);
    }

    const stop = startBuilding();
    try {
      const res = await signUpByEmail({ email, password: data.password, preferences: preferences() }).unwrap();
      if (apiFailed(res)) {
        setErrors({ email: apiMessage(res) ?? "Sign up failed. Please try again." });
        return;
      }
      finished(email);
    } catch (err: unknown) {
      console.error("Email sign-up failed", err);
      setErrors({ email: errorMessage(err, "Sign up failed. Please try again.") });
    } finally {
      stop();
      setBuilding(null);
    }
  };

  // Google: the popup, reject an email that already has an account, then create it.
  const googleSignUp = async () => {
    if (googleBusy || building !== null) return;
    setErrors((p) => ({ ...p, signUpMethod: "" }));
    setGoogleBusy(true);
    let stop: (() => void) | null = null;
    let result;
    try {
      result = await signInWithPopup(auth, new GoogleAuthProvider());
    } catch (err: unknown) {
      const { code, message } = (err ?? {}) as { code?: string; message?: string };
      if (code !== "auth/popup-closed-by-user" && code !== "auth/cancelled-popup-request") {
        console.error("Google popup failed", err);
        setErrors((p) => ({ ...p, signUpMethod: firebaseMessage(code, message) }));
      }
      setGoogleBusy(false);
      return;
    }
    try {
      const idToken = await result.user.getIdToken();
      const email = result.user.email;
      if (email) {
        let exists = false;
        try {
          exists = (await checkEmail(email).unwrap()).data === true;
        } catch {
          setErrors((p) => ({ ...p, signUpMethod: "Could not verify this email. Check your internet connection and try again." }));
          return;
        }
        if (exists) {
          await signOut(auth).catch(() => {});
          setErrors((p) => ({ ...p, signUpMethod: `An account with ${email} already exists. Please sign in instead.` }));
          return;
        }
      }
      stop = startBuilding();
      const res = await signUpByGoogle({ idToken, preferences: preferences() }).unwrap();
      if (apiFailed(res)) {
        setErrors((p) => ({ ...p, signUpMethod: apiMessage(res) ?? "Google sign-up failed. Please try again." }));
        return;
      }
      await signOut(auth).catch(() => {});
      finished(email);
    } catch (err: unknown) {
      console.error("Google sign-up failed", err);
      setErrors((p) => ({ ...p, signUpMethod: errorMessage(err, "Google sign-up failed. Please try again.") }));
    } finally {
      stop?.();
      setBuilding(null);
      setGoogleBusy(false);
    }
  };

  // ── States ──────────────────────────────────────────────────────────────
  if (masterLoading) {
    return (
      <div className={cn(inter.className, "flex min-h-dvh flex-col items-center justify-center gap-4 bg-white px-8")}>
        <Spinner className="h-8 w-8 border-[#C77800]/25 border-t-[#C77800]" />
        <p className="text-[15px] font-semibold text-[#C77800]">Initializing...</p>
      </div>
    );
  }
  if (masterError) {
    return (
      <div className={cn(inter.className, "flex min-h-dvh flex-col items-center justify-center gap-4 bg-white px-8 text-center")}>
        <MdErrorOutline size={48} color="#FF3B30" />
        <p className="text-xl font-bold text-[#1A1A1A]">Something went wrong</p>
        <p className="text-sm text-[#666]">We couldn&apos;t load the options. Check your connection and try again.</p>
        <button type="button" onClick={retryMaster} className="rounded-[10px] bg-[#ffdd00] px-7 py-3 text-[15px] font-bold text-[#1A1A1A]">
          Try Again
        </button>
      </div>
    );
  }

  // ── Screen content ──────────────────────────────────────────────────────
  const busy = checking || building !== null;
  const ctaLabel = isLast ? "Complete" : screen.id === "welcome" ? "Let's go →" : screen.id === "sign_up_method" ? "Continue with Email →" : "Continue";

  const cta = (
    <button
      type="button"
      onClick={next}
      disabled={busy}
      className="flex w-full items-center justify-center rounded-2xl bg-[#ffdd00] py-[17px] text-base font-bold text-[#1A1A1A] shadow-[0_6px_10px_rgba(255,221,0,0.35)] transition hover:brightness-95 disabled:opacity-70"
    >
      {busy ? <Spinner /> : ctaLabel}
    </button>
  );

  const content = () => {
    switch (screen.id) {
      case "welcome":
        return (
          <div className="flex flex-col gap-3">
            <div className="mb-1 flex items-center gap-3 rounded-2xl border border-[#FEF08A] bg-[#ddfade] p-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] bg-[#ddfade]">
                <MdShield size={35} color="#279b37" />
              </span>
              <span className="flex-1">
                <span className="mb-[3px] block text-sm font-bold text-[#1A1A1A]">100% Data Security</span>
                <span className="block text-xs leading-[17px] text-[#92400E]">
                  Your answers shape your plan — nothing more. We never share or sell your data.
                </span>
              </span>
            </div>
            {[
              { icon: MdFitnessCenter, label: "Personalised workout plan" },
              { icon: MdTrackChanges, label: "Matched to your fitness level & goals" },
              { icon: MdSchedule, label: "Fits your schedule & equipment" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3.5">
                <span className="grid h-[42px] w-[42px] place-items-center rounded-xl border border-[#FEF08A] bg-[#FFFBEB]">
                  <Icon size={18} color="#1A1A1A" />
                </span>
                <span className="flex-1 text-[15px] font-semibold text-[#1A1A1A]">{label}</span>
              </div>
            ))}
          </div>
        );

      case "gender":
        return (
          <div className="flex gap-3">
            {genders.map((g) => {
              const n = g.name.toLowerCase();
              const icon = n.includes("female") || n.includes("woman") ? MdWoman : n.includes("male") || n.includes("man") ? MdMan : MdPerson;
              return <BigCard key={g.id} active={data.genderId === g.id} onClick={() => set({ genderId: g.id })} icon={icon} iconSize={52} label={g.name} />;
            })}
          </div>
        );

      case "age_range":
        return (
          <div className="flex flex-col gap-3">
            {ageRanges.map((r) => (
              <ListRow key={r.id} active={data.ageRangeId === r.id} onClick={() => set({ ageRangeId: r.id })} title={r.name} />
            ))}
          </div>
        );

      case "measurement":
        return (
          <div className="flex gap-3">
            {[
              { id: 1, label: "Metric", sub: "kg · cm", icon: MdStraighten },
              { id: 2, label: "Imperial", sub: "lb · in", icon: MdSquareFoot },
            ].map((u) => (
              <BigCard
                key={u.id}
                active={data.measurementUnitId === u.id}
                onClick={() => set({
                  measurementUnitId: u.id,
                  heightInCm: (u.id === 2 ? HEIGHT_IMPERIAL : HEIGHT_METRIC).default,
                  weightInKg: (u.id === 2 ? WEIGHT_IMPERIAL : WEIGHT_METRIC).default,
                })}
                icon={u.icon}
                iconSize={40}
                label={u.label}
                sub={u.sub}
              />
            ))}
          </div>
        );

      case "height":
      case "weight": {
        const isHeight = screen.id === "height";
        const cfg: RulerConfig = isHeight ? (isImperial ? HEIGHT_IMPERIAL : HEIGHT_METRIC) : (isImperial ? WEIGHT_IMPERIAL : WEIGHT_METRIC);
        return (
          <div>
            <UnitToggle
              unitId={data.measurementUnitId}
              labels={isHeight ? ["cm", "ft / in"] : ["kg", "lb"]}
              onSelect={(id) => {
                if (id === data.measurementUnitId) return;
                set({
                  measurementUnitId: id,
                  heightInCm: (id === 2 ? HEIGHT_IMPERIAL : HEIGHT_METRIC).default,
                  weightInKg: (id === 2 ? WEIGHT_IMPERIAL : WEIGHT_METRIC).default,
                });
              }}
            />
            <div className="-mx-6">
              <RulerPicker
                key={`${screen.id}-${data.measurementUnitId}`}
                value={isHeight ? data.heightInCm : data.weightInKg}
                min={cfg.min}
                max={cfg.max}
                unit={cfg.unit}
                majorEvery={cfg.majorEvery}
                labelEvery={cfg.labelEvery}
                format={cfg.format}
                onChange={(v) => set(isHeight ? { heightInCm: v } : { weightInKg: v })}
              />
            </div>
          </div>
        );
      }

      case "fitness_level":
        return (
          <div className="flex flex-col gap-3">
            <InlineError text={errors.fitnessLevel} />
            {fitnessLevels.map((l) => (
              <ListRow key={l.id} active={data.fitnessLevelId === l.id} icon={levelIcon(l.name.toLowerCase())} title={l.name} sub={l.description}
                onClick={() => { set({ fitnessLevelId: l.id }); clearError("fitnessLevel"); }} />
            ))}
          </div>
        );

      case "training_experience":
        return (
          <div className="flex flex-col gap-3">
            <InlineError text={errors.trainingExperience} />
            {trainingExperiences.map((x) => (
              <ListRow key={x.id} active={data.trainingExperienceId === x.id} icon={experienceIcon(x.name.toLowerCase())} title={x.name} sub={x.description}
                onClick={() => { set({ trainingExperienceId: x.id }); clearError("trainingExperience"); }} />
            ))}
          </div>
        );

      case "fitness_goal":
        return (
          <div className="flex flex-col gap-3">
            <InlineError text={errors.fitnessGoal} />
            {fitnessGoals.map((g) => (
              <ListRow key={g.id} active={data.fitnessGoalId === g.id} icon={goalIcon(g.name.toLowerCase())} title={g.name} sub={g.description}
                onClick={() => { set({ fitnessGoalId: g.id }); clearError("fitnessGoal"); }} />
            ))}
          </div>
        );

      case "training_style":
        return (
          <div className="flex flex-col gap-3">
            <InlineError text={errors.trainingStyle} />
            {trainingStyles.map((s) => (
              <ListRow key={s.id} active={data.trainingStyleId === s.id} icon={styleIcon(s.name.toLowerCase())} title={s.name} sub={s.description}
                onClick={() => { set({ trainingStyleId: s.id }); clearError("trainingStyle"); }} />
            ))}
          </div>
        );

      case "duration":
        return (
          <div className="flex flex-col gap-3">
            <div className="grid grid-cols-3 gap-3">
              {DURATION_OPTIONS.map((d) => {
                const active = data.sessionDuration === d;
                return (
                  <button key={d} type="button" onClick={() => set({ sessionDuration: d })}
                    className={cn("flex aspect-[1.15] flex-col items-center justify-center gap-0.5 rounded-[18px]", SELECTABLE, active ? ON : OFF)}>
                    <span className={cn("text-[28px] font-black leading-none", active ? "text-[#1A1A1A]" : "text-[#CCCCCC]")}>{d}</span>
                    <span className={cn("text-xs", active ? "text-[#888]" : "text-[#CCCCCC]")}>min</span>
                  </button>
                );
              })}
            </div>
            <div className="mt-0.5 flex items-start gap-1.5">
              <MdLightbulbOutline size={14} color="#92400E" className="mt-0.5 shrink-0" />
              <p className="flex-1 text-xs leading-[17px] text-[#92400E]">30–45 min suits most beginners. Advanced athletes often go 60–120 min.</p>
            </div>
          </div>
        );

      case "workout_days":
        return (
          <div className="flex flex-col gap-3">
            <InlineError text={errors.workoutDays} />
            <div className="flex flex-wrap justify-center gap-2.5">
              {workoutDays.map((day) => {
                const active = data.dayIds.includes(day.id);
                return (
                  <button key={day.id} type="button"
                    onClick={() => {
                      set({ dayIds: active ? data.dayIds.filter((d) => d !== day.id) : [...data.dayIds, day.id] });
                      clearError("workoutDays");
                    }}
                    className={cn("rounded-3xl px-[18px] py-3 text-sm font-semibold", SELECTABLE, active ? cn(ON, "text-[#1A1A1A]") : cn(OFF, "text-[#BBBBBB]"))}>
                    {capitalize(day.name)}
                  </button>
                );
              })}
            </div>
            <p className="mt-0.5 text-xs leading-[17px] text-[#92400E]">💡 5 days a week is ideal for most workout plans</p>
          </div>
        );

      case "workout_time":
        return (
          <div className="flex flex-col gap-3">
            <button type="button" onClick={() => timeInput.current?.showPicker?.() ?? timeInput.current?.focus()}
              className="relative flex items-center rounded-[18px] border-2 border-[#EBEBEB] bg-[#FAFAFA] px-5 py-[22px] text-left">
              <span className="flex-1 text-[42px] font-bold leading-none text-[#1A1A1A]">{fmtTime(data.workoutTime.hour, data.workoutTime.minute)}</span>
              <MdAccessTime size={24} color="#C77800" />
              <input
                ref={timeInput}
                type="time"
                aria-label="Workout time"
                value={`${String(data.workoutTime.hour).padStart(2, "0")}:${String(data.workoutTime.minute).padStart(2, "0")}`}
                onChange={(e) => {
                  const [h, m] = e.target.value.split(":").map(Number);
                  if (!Number.isNaN(h) && !Number.isNaN(m)) set({ workoutTime: { hour: h, minute: m } });
                }}
                className="pointer-events-none absolute inset-0 opacity-0"
                tabIndex={-1}
              />
            </button>
            <div className="-mx-6 flex gap-2 overflow-x-auto px-6 py-1 [scrollbar-width:none]">
              {TIME_PRESETS.map((p) => {
                const sel = data.workoutTime.hour === p.hour && data.workoutTime.minute === p.minute;
                return (
                  <button key={p.label} type="button" onClick={() => set({ workoutTime: { hour: p.hour, minute: p.minute } })}
                    className={cn("shrink-0 rounded-[20px] px-4 py-[9px] text-[13px] font-semibold",
                      sel ? "border-2 border-[#ffdd00] bg-[#FFFBEB] text-[#1A1A1A]" : "border-[1.5px] border-[#E5E5E5] bg-[#FAFAFA] text-[#888]")}>
                    {p.label}
                  </button>
                );
              })}
            </div>
          </div>
        );

      case "equipment":
        return (
          <div className="flex flex-wrap gap-2.5">
            {equipment.map((item) => {
              const sel = data.equipmentIds.includes(item.id);
              return (
                <button key={item.id} type="button"
                  onClick={() => {
                    const without = data.equipmentIds.filter((x) => x !== NONE_ID);
                    set({ equipmentIds: without.includes(item.id) ? without.filter((x) => x !== item.id) : [...without, item.id] });
                  }}
                  className={cn("rounded-3xl px-[18px] py-3 text-sm font-semibold", SELECTABLE, sel ? cn(ON, "text-[#1A1A1A]") : cn(OFF, "text-[#777]"))}>
                  {item.name}
                </button>
              );
            })}
          </div>
        );

      case "injuries":
        return (
          <div className="grid grid-cols-2 gap-2.5">
            {[{ id: NONE_ID, name: "None" }, ...injuries].map((item) => {
              const sel = data.contraindicationIds.includes(item.id);
              return (
                <button key={item.id} type="button"
                  onClick={() => {
                    if (item.id === NONE_ID) {
                      set({ contraindicationIds: sel ? [] : [NONE_ID] });
                      return;
                    }
                    const without = data.contraindicationIds.filter((x) => x !== NONE_ID);
                    set({ contraindicationIds: without.includes(item.id) ? without.filter((x) => x !== item.id) : [...without, item.id] });
                  }}
                  className={cn("flex items-center justify-center rounded-2xl p-3.5 text-center text-sm font-semibold", SELECTABLE, sel ? cn(ON, "text-[#1A1A1A]") : cn(OFF, "text-[#777]"))}>
                  {item.name}
                </button>
              );
            })}
          </div>
        );

      case "review": {
        const hCfg = isImperial ? HEIGHT_IMPERIAL : HEIGHT_METRIC;
        const wCfg = isImperial ? WEIGHT_IMPERIAL : WEIGHT_METRIC;
        const fmt = (c: RulerConfig, v: number) => (c.format ? c.format(v) : `${v} ${c.unit}`.trim());
        const groups = [
          {
            title: "About You",
            rows: [
              ["Gender", genders.find((g) => g.id === data.genderId)?.name || "—"],
              ["Age Range", ageRanges.find((r) => r.id === data.ageRangeId)?.name || "—"],
              ["Height", fmt(hCfg, data.heightInCm)],
              ["Weight", fmt(wCfg, data.weightInKg)],
            ],
          },
          {
            title: "Training Choices",
            rows: [
              ["Current Level", fitnessLevels.find((l) => l.id === data.fitnessLevelId)?.name || "—"],
              ["Experience", trainingExperiences.find((x) => x.id === data.trainingExperienceId)?.name || "—"],
              ["Fitness Goal", fitnessGoals.find((g) => g.id === data.fitnessGoalId)?.name || "—"],
              ["Training Style", trainingStyles.find((s) => s.id === data.trainingStyleId)?.name || "—"],
              ["Session Duration", `${data.sessionDuration} min`],
              ["Workout Days", `${data.dayIds.length} days / week`],
              ["Workout Time", fmtTime(data.workoutTime.hour, data.workoutTime.minute)],
            ],
          },
          {
            title: "Equipment, Health & Preferences",
            rows: [
              ["Equipment", equipment.filter((e) => data.equipmentIds.includes(e.id)).map((e) => e.name).join(", ") || "None"],
              ["Limitations", injuries.filter((i) => data.contraindicationIds.includes(i.id)).map((i) => i.name).join(", ") || "None"],
              ["Measurement Unit", isImperial ? "Imperial" : "Metric"],
              ["Language", /nepali/i.test(languages.find((l) => l.id === data.languageId)?.name ?? "") ? "Nepali 🇳🇵" : "English 🇬🇧"],
            ],
          },
        ];
        return (
          <div className="flex flex-col gap-3">
            {groups.map((g) => (
              <div key={g.title} className="mb-1 overflow-hidden rounded-2xl border border-[#EBEBEB] bg-[#FAFAFA]">
                <p className="px-4 pb-2 pt-3.5 text-[11px] font-bold uppercase tracking-[1px] text-[#BBBBBB]">{g.title}</p>
                {g.rows.map(([label, value], i) => (
                  <div key={label}>
                    {i > 0 && <div className="mx-4 h-px bg-[#F0F0F0]" />}
                    <div className="flex items-center justify-between px-4 py-3">
                      <span className="text-sm text-[#999]">{label}</span>
                      <span className="ml-4 flex-1 truncate text-right text-sm font-semibold text-[#1A1A1A]">{value}</span>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        );
      }

      case "sign_up_method":
        return (
          <div className="flex flex-col gap-3">
            <p className="mb-3 px-6 text-center text-xs leading-[18px] text-[#AAA]">
              By continuing, you agree to our{" "}
              <Link href="/terms-conditions" target="_blank" className="font-semibold text-[#C77800]">Terms &amp; Conditions</Link>
              {" "}and{" "}
              <Link href="/privacy-policy" target="_blank" className="font-semibold text-[#C77800]">Privacy Policy</Link>.
            </p>
            <button type="button" onClick={googleSignUp} disabled={googleBusy || building !== null}
              className="flex items-center gap-3.5 rounded-[18px] border-2 border-[#ffdd00] bg-[#FFFBEB] p-[18px] text-left transition hover:brightness-[0.98] disabled:opacity-70">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[#E5E5E5] bg-white"><GoogleIcon /></span>
              <span className="flex-1">
                <span className="block text-base font-bold text-[#1A1A1A]">SignUp with Google</span>
                <span className="mt-[3px] block text-xs text-[#888]">Instant sign-up, no password needed</span>
              </span>
              {googleBusy ? <Spinner className="h-4 w-4 border-[#C77800]/25 border-t-[#C77800]" /> : <MdChevronRight size={14} color="#888" />}
            </button>
            {errors.signUpMethod ? <p className="text-center text-xs text-[#FF3B30]">{errors.signUpMethod}</p> : null}
            <div className="flex items-center gap-2.5">
              <span className="h-px flex-1 bg-[#E5E5E5]" />
              <span className="text-[11px] font-semibold tracking-[1px] text-[#BBBBBB]">OR</span>
              <span className="h-px flex-1 bg-[#E5E5E5]" />
            </div>
            {cta}
          </div>
        );

      case "create_account":
        return (
          <form className="flex flex-col gap-3" onSubmit={(e) => { e.preventDefault(); next(); }}>
            {([
              { k: "email", label: "Email", type: "email", placeholder: "e.g: makeme-strong@gmail.com", show: true, toggle: null as null | (() => void), autoComplete: "email" },
              { k: "password", label: "Password", type: "password", placeholder: "••••••••••", show: showPassword, toggle: () => setShowPassword((v) => !v), autoComplete: "new-password" },
              { k: "confirmPassword", label: "Confirm Password", type: "password", placeholder: "••••••••••", show: showConfirm, toggle: () => setShowConfirm((v) => !v), autoComplete: "new-password" },
            ] as const).map((f) => {
              const err = errors[f.k];
              return (
                <div key={f.k} className="flex flex-col gap-1.5">
                  <label htmlFor={`ob-${f.k}`} className="text-[11px] font-bold uppercase tracking-[1px] text-[#C77800]">{f.label}</label>
                  <div className={cn("flex h-[50px] items-center gap-2.5 rounded-xl border-[1.5px] px-3.5",
                    err ? "border-[#FF3B30] bg-[#FFF5F5]" : "border-[#E5E5E5] bg-[#FAFAFA]")}>
                    <input
                      id={`ob-${f.k}`}
                      type={f.type === "password" && f.show ? "text" : f.type}
                      autoComplete={f.autoComplete}
                      placeholder={f.placeholder}
                      value={data[f.k]}
                      onChange={(e) => { set({ [f.k]: e.target.value } as Partial<StepData>); clearError(f.k); }}
                      className="flex-1 bg-transparent text-sm text-[#1A1A1A] outline-none placeholder:text-[#dbd8d8]"
                    />
                    {f.toggle ? (
                      <button type="button" onClick={f.toggle} aria-label={f.show ? "Hide password" : "Show password"}>
                        {f.show ? <FiEye size={16} color={err ? "#FF3B30" : "#CCCCCC"} /> : <FiEyeOff size={16} color={err ? "#FF3B30" : "#CCCCCC"} />}
                      </button>
                    ) : null}
                  </div>
                  {err ? <p className="text-xs text-[#FF3B30]">{err}</p> : null}
                </div>
              );
            })}
            <button type="submit" className="hidden" aria-hidden tabIndex={-1} />
          </form>
        );
    }
  };

  const progress = ((index + 1) / screens.length) * 100;

  return (
    <div className={cn(inter.className, "flex min-h-dvh flex-col bg-white text-[#1A1A1A]")}>
      {building !== null && <BuildingOverlay step={building} />}

      {/* Header */}
      <header className="sticky top-0 z-20 bg-white">
        <div className="mx-auto flex max-w-[520px] items-center justify-between px-4 py-3">
          {!isFirst ? (
            <button type="button" onClick={back} aria-label="Back" className="grid h-9 w-9 place-items-center rounded-full bg-[#F5F5F5]">
              <MdChevronLeft size={20} color="#1A1A1A" />
            </button>
          ) : (
            <span className="h-9 w-9" />
          )}
          <Link href="/" aria-label="Flat&Strong home" className="flex items-center gap-2">
            <BrandLogo size={32} />
          </Link>
          <Link href="/" aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full bg-[#F5F5F5]">
            <MdClose size={20} color="#1A1A1A" />
          </Link>
        </div>
        <div className="h-[3px] w-full bg-[#F0F0F0]">
          <div className="h-[3px] bg-[#ffdd00] transition-[width] duration-300 ease-out" style={{ width: `${progress}%` }} />
        </div>
      </header>

      {/* Screen */}
      <main className="mx-auto flex w-full max-w-[520px] flex-1 flex-col justify-center px-6 pb-6 pt-2">
        <div key={screen.id} className={direction === "forward" ? "step-enter-forward" : "step-enter-backward"}>
          <div className="flex flex-col items-center pb-8 pt-2 text-center">
            {screen.emoji ? <p className="mb-2.5 text-[22px] leading-7">{screen.emoji}</p> : null}
            <h1 className="mb-2.5 text-[22px] font-black leading-7 text-[#1A1A1A]">{screen.title}</h1>
            <p className="text-[15px] leading-[22px] text-[#999]">{screen.subtitle}</p>
          </div>
          {content()}
        </div>
      </main>

      {/* Bottom CTA (the sign-up method screen has its own, under the Google option) */}
      <div className={cn("sticky bottom-0 border-t border-[#F5F5F5] bg-white pb-[max(16px,env(safe-area-inset-bottom))] pt-3", screen.id === "sign_up_method" && "hidden")}>
        <div className="mx-auto flex max-w-[520px] flex-col gap-3 px-6">
          {screen.id !== "sign_up_method" && cta}
          {screen.id !== "create_account" && screen.id !== "sign_up_method" && screen.id !== "welcome" && (
            <Link href="/login" className="text-center text-[13px] text-[#AAA]">
              Already have an account? <span className="font-bold text-[#C77800]">Log in</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
