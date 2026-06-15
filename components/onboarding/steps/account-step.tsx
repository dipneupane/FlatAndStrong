"use client";

import { useState } from "react";
import Link from "next/link";
import { Lock, LockKeyhole, Mail, Star } from "lucide-react";
import { StepShell } from "./step-shell";
import type { WizardData } from "../types";
import { useSignUpByEmailMutation } from "@/store/services/account";

interface Props {
  data: WizardData;
  update<K extends keyof WizardData>(key: K, value: WizardData[K]): void;
  onBack: () => void;
  onComplete: () => void;
}

export function AccountStep({ data, update, onBack, onComplete }: Props) {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);

  const [signUp, { isLoading }] = useSignUpByEmailMutation();

  const canSubmit =
    !isLoading &&
    data.account.email.length > 3 &&
    password.length >= 8 &&
    password === confirm &&
    data.account.acceptTerms;

  async function handleSubmit() {
    setError(null);
    try {
      const userTimeZone = typeof window !== "undefined" ? Intl.DateTimeFormat().resolvedOptions().timeZone : "UTC";
      const result = await signUp({
        email: data.account.email,
        password,
        preferences: {
          genderId: data.genderId ?? 0,
          ageRangeId: 0,
          heightInCm: 0,
          weightInKg: 0,
          languageId: data.languageId ?? 0,
          measurementUnitId: data.measurementUnitId ?? 1,
          fitnessLevel: "",
          fitnessGoal: "",
          sessionDurationInMinutes: data.duration ?? 45,
          userTimeZone,
          workoutTime: `${data.preferredTime ?? "07:00"}:00`,
          days: [],
          equipments: [],
          injuries: [],
        },
      }).unwrap();
      if (result.succeeded) {
        onComplete();
      } else {
        setError(result.messages?.[0] ?? "Sign up failed. Please try again.");
      }
    } catch (err: unknown) {
      const apiErr = err as { data?: { messages?: string[] } };
      setError(
        apiErr?.data?.messages?.[0] ?? "Something went wrong. Please try again.",
      );
    }
  }

  return (
    <StepShell
      eyebrow="Final step"
      title="Almost there!"
      lead="Save your personalised plan by creating a free account."
      actions={
        <button
          onClick={onBack}
          className="text-sm font-semibold text-neutral-600 hover:text-fs-black"
        >
          ← Back to preview
        </button>
      }
    >
      <div className="mx-auto max-w-md">
        <div className="mb-8 text-center">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-fs-yellow text-fs-black">
            <Star className="h-6 w-6 fill-current" />
          </div>
        </div>

        {/* Google */}
        <button
          type="button"
          className="flex w-full items-center justify-center gap-3 rounded-xl border border-neutral-300 bg-white py-3 px-4 font-semibold transition hover:border-fs-black"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
            <path
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              fill="#4285F4"
            />
            <path
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              fill="#34A853"
            />
            <path
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
              fill="#FBBC05"
            />
            <path
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              fill="#EA4335"
            />
          </svg>
          Register with Google
        </button>

        <div className="my-6 flex items-center gap-4 text-xs font-semibold uppercase tracking-widest text-neutral-400">
          <div className="h-px flex-1 bg-neutral-200" />
          or register with email
          <div className="h-px flex-1 bg-neutral-200" />
        </div>

        <div className="grid gap-4">
          <LabeledInput
            label="Email address"
            icon={<Mail className="h-4 w-4 text-neutral-400" />}
            type="email"
            placeholder="sam@gmail.com"
            value={data.account.email}
            onChange={(v) =>
              update("account", { ...data.account, email: v })
            }
          />
          <LabeledInput
            label="Password"
            icon={<Lock className="h-4 w-4 text-neutral-400" />}
            type="password"
            placeholder="At least 8 characters"
            value={password}
            onChange={setPassword}
          />
          <LabeledInput
            label="Confirm password"
            icon={
              <LockKeyhole className="h-4 w-4 text-fs-yellow-deep" />
            }
            type="password"
            placeholder="Repeat password"
            value={confirm}
            onChange={setConfirm}
            highlighted
          />
          <label className="mt-2 flex items-start gap-3 text-sm text-neutral-600">
            <input
              type="checkbox"
              className="mt-1 h-4 w-4 rounded border-neutral-400"
              checked={data.account.acceptTerms}
              onChange={(e) =>
                update("account", {
                  ...data.account,
                  acceptTerms: e.target.checked,
                })
              }
            />
            <span>
              I agree to the{" "}
              <a className="underline" href="#">
                Terms
              </a>{" "}
              and{" "}
              <a className="underline" href="#">
                Privacy Policy
              </a>
              .
            </span>
          </label>
        </div>

        {error && (
          <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <button
          onClick={handleSubmit}
          disabled={!canSubmit}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-fs-yellow py-3.5 font-bold text-fs-black shadow-fs-glow transition hover:bg-fs-yellow-deep disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
        >
          {isLoading ? "Creating account…" : "Complete setup ✓"}
        </button>

        <p className="mt-4 text-center text-xs text-neutral-500">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-bold text-fs-yellow-deep"
          >
            Sign in
          </Link>
        </p>
      </div>
    </StepShell>
  );
}

function LabeledInput({
  label,
  icon,
  type,
  placeholder,
  value,
  onChange,
  highlighted,
}: {
  label: string;
  icon: React.ReactNode;
  type: string;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
  highlighted?: boolean;
}) {
  return (
    <div>
      <label className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
        {label}
      </label>
      <div
        className={`mt-2 flex items-center rounded-xl border bg-white px-4 ${
          highlighted ? "border-fs-yellow" : "border-neutral-300"
        }`}
      >
        <span className="mr-3">{icon}</span>
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent py-3 outline-none"
        />
      </div>
    </div>
  );
}
