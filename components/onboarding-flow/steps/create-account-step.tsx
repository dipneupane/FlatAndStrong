"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { toast } from "sonner";
import { auth } from "@/lib/firebase";
import type { StepData } from "../types";
import { NONE_ID, toCm, toKg } from "../types";
import {
  useSignUpByEmailMutation,
  useSignUpByGoogleMutation,
} from "@/store/services/account";
import type { SignUpByEmailRequest, SignUpPreferences } from "@/store/services/account/types";

interface NamedItem { id: number; name: string; }

interface MasterData {
  fitnessLevels:  NamedItem[];
  fitnessGoals:   NamedItem[];
  trainingStyles: NamedItem[];
  workoutDays:    NamedItem[];
  equipment:      NamedItem[];
  injuries:       NamedItem[];
}

interface Props {
  data:       StepData;
  onChange:   (updates: Partial<StepData>) => void;
  onComplete: () => void;
  masterData: MasterData;
}

function buildPreferences(data: StepData, md: MasterData): SignUpPreferences {
  const { hour, minute } = data.workoutTime;
  return {
    genderId:                 data.genderId ?? 0,
    ageRangeId:               data.ageRangeId ?? 0,
    heightInCm:               toCm(data.heightInCm, data.measurementUnitId),
    weightInKg:               toKg(data.weightInKg, data.measurementUnitId),
    languageId:               data.languageId ?? 0,
    measurementUnitId:        data.measurementUnitId || 1,
    trainingExperienceId:     data.trainingExperienceId,
    fitnessLevel:             md.fitnessLevels.find((l) => l.id === data.fitnessLevelId)?.name ?? "",
    fitnessGoal:              md.fitnessGoals.find((g) => g.id === data.fitnessGoalId)?.name ?? "",
    trainingStyle:            md.trainingStyles.find((s) => s.id === data.trainingStyleId)?.name ?? "",
    sessionDurationInMinutes: data.sessionDuration,
    userTimeZone:             typeof window !== "undefined" ? Intl.DateTimeFormat().resolvedOptions().timeZone : "UTC",
    workoutTime:              `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}:00`,
    days:                     md.workoutDays.filter((d) => data.dayIds.includes(d.id)).map((d) => d.name),
    equipments:               md.equipment.filter((e) => data.equipmentIds.includes(e.id) && e.id !== NONE_ID).map((e) => e.name),
    injuries:                 md.injuries.filter((i) => data.contraindicationIds.includes(i.id)).map((i) => i.name),
  };
}

function buildEmailPayload(data: StepData, md: MasterData): SignUpByEmailRequest {
  return {
    email:       data.email,
    password:    data.password,
    preferences: buildPreferences(data, md),
  };
}

export function CreateAccountStep({ data, onChange, onComplete, masterData }: Props) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm,  setShowConfirm]  = useState(false);
  const [error,        setError]        = useState<string | null>(null);
  const [googleLoading, setGoogleLoading] = useState(false);

  const [signUp,       { isLoading: emailLoading }] = useSignUpByEmailMutation();
  const [signUpGoogle, { isLoading: googleApiLoading }] = useSignUpByGoogleMutation();

  const isLoading = emailLoading || googleLoading || googleApiLoading;

  const canSubmit =
    !isLoading &&
    data.email.includes("@") &&
    data.password.length >= 8 &&
    data.password === data.confirmPassword &&
    data.acceptTerms;

  // ── Google sign-up ──────────────────────────────────────────────────────────
  async function handleGoogleSignUp() {
    setError(null);
    setGoogleLoading(true);
    try {
      const provider = new GoogleAuthProvider();
      const result   = await signInWithPopup(auth, provider);
      const idToken  = await result.user.getIdToken();

      const res = await signUpGoogle({
        idToken,
        preferences: buildPreferences(data, masterData),
      });

      if (!res.data?.succeeded) {
        setError(res.data?.messages?.[0] ?? "Google sign-up failed. Please try again.");
        return;
      }

      toast.success("Account created! Please sign in.");
      onComplete();
    } catch (err: unknown) {
      const firebaseErr = err as { code?: string; message?: string };
      if (firebaseErr.code === "auth/popup-closed-by-user") return;
      setError(firebaseErr.message ?? "Google sign-up failed. Please try again.");
    } finally {
      setGoogleLoading(false);
    }
  }

  // ── Email sign-up ───────────────────────────────────────────────────────────
  async function handleEmailSubmit() {
    setError(null);
    try {
      const res = await signUp(buildEmailPayload(data, masterData));
      if (!res.data?.succeeded) {
        setError(res.data?.messages?.[0] ?? "Sign up failed. Please try again.");
        return;
      }
      toast.success("Account created! Please sign in.");
      onComplete();
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  }

  return (
    <div className="space-y-5">
      {/* Google */}
      <button
        type="button"
        onClick={handleGoogleSignUp}
        disabled={isLoading}
        className="flex w-full items-center justify-center gap-3 rounded-2xl border border-neutral-300 bg-white px-4 py-3.5 font-semibold transition hover:border-fs-black disabled:opacity-50"
      >
        {googleLoading || googleApiLoading ? (
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-neutral-300 border-t-fs-black" />
        ) : (
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
          </svg>
        )}
        {googleLoading || googleApiLoading ? "Connecting…" : "Register with Google"}
      </button>

      <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-widest text-neutral-400">
        <div className="h-px flex-1 bg-neutral-200" />
        or
        <div className="h-px flex-1 bg-neutral-200" />
      </div>

      {/* Email fields */}
      <div className="grid gap-4">
        <Field label="Email">
          <Mail className="h-4 w-4 shrink-0 text-neutral-400" />
          <input
            type="email"
            placeholder="you@example.com"
            value={data.email}
            onChange={(e) => onChange({ email: e.target.value })}
            className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-neutral-400"
          />
        </Field>

        <Field label="Password">
          <Lock className="h-4 w-4 shrink-0 text-neutral-400" />
          <input
            type={showPassword ? "text" : "password"}
            placeholder="At least 8 chars"
            value={data.password}
            onChange={(e) => onChange({ password: e.target.value })}
            className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-neutral-400"
          />
          <button type="button" onClick={() => setShowPassword((v) => !v)} className="shrink-0 text-neutral-400 hover:text-fs-black">
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </Field>

        <Field label="Confirm Password">
          <Lock className="h-4 w-4 shrink-0 text-neutral-400" />
          <input
            type={showConfirm ? "text" : "password"}
            placeholder="Repeat password"
            value={data.confirmPassword}
            onChange={(e) => onChange({ confirmPassword: e.target.value })}
            className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-neutral-400"
          />
          <button type="button" onClick={() => setShowConfirm((v) => !v)} className="shrink-0 text-neutral-400 hover:text-fs-black">
            {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </Field>
      </div>

      {/* Terms */}
      <label className="flex cursor-pointer items-start gap-3">
        <input
          type="checkbox"
          checked={data.acceptTerms}
          onChange={(e) => onChange({ acceptTerms: e.target.checked })}
          className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-fs-yellow"
        />
        <span className="text-sm text-neutral-600">
          I agree to the{" "}
          <Link href="/terms-conditions" className="font-semibold text-fs-yellow-deep hover:underline">Terms</Link>
          {" "}and{" "}
          <Link href="/privacy-policy" className="font-semibold text-fs-yellow-deep hover:underline">Privacy Policy</Link>
        </span>
      </label>

      {error && (
        <p className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={handleEmailSubmit}
        disabled={!canSubmit}
        className="flex w-full items-center justify-center rounded-2xl bg-fs-yellow py-4 font-bold text-fs-black shadow-fs-glow transition hover:bg-fs-yellow-deep disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
      >
        {emailLoading ? "Creating account…" : "Complete"}
      </button>

      <p className="text-center text-xs text-neutral-500">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-fs-yellow-deep">Sign in</Link>
      </p>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-1.5 text-xs font-bold uppercase tracking-widest text-fs-yellow-deep">{label}</p>
      <div className="flex items-center gap-3 rounded-xl border border-neutral-200 bg-neutral-50 px-4">
        {children}
      </div>
    </div>
  );
}
