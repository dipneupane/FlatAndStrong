"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, BadgeCheck, Building2, Check, CheckCircle2, Dumbbell, Loader2 } from "lucide-react";
import { BrandLogo } from "@/components/landing/brand-logo";
import { cn } from "@/lib/utils";
import { COPY, type Lang } from "../content";
import { APPLY, type PartnerType } from "./apply-content";

const BRIEFING_PATH: Record<PartnerType, string> = { trainer: "/partners/trainers", gym: "/partners/gyms" };
const MODES = ["online", "home", "gym"] as const;

const withLang = (path: string, lang: Lang) =>
  lang === "ne" ? `${path}${path.includes("?") ? "&" : "?"}lang=ne` : path;

const inputCls =
  "mt-1.5 w-full rounded-xl border border-neutral-300 bg-white px-4 py-3 text-base outline-none transition placeholder:text-neutral-400 focus:border-fs-black focus:ring-2 focus:ring-fs-yellow";

type ApplyT = (typeof APPLY)[Lang];

function FieldLabel({ t, field, required }: { t: ApplyT; field: keyof ApplyT["fields"]; required?: boolean }) {
  return (
    <span className="text-sm font-semibold">
      {t.fields[field].label}
      {required && (
        <span className="ml-1 text-red-600" aria-label={t.required}>
          *
        </span>
      )}
    </span>
  );
}

export function ApplyForm({ type, initialLang }: { type: PartnerType; initialLang: Lang }) {
  const [lang, setLang] = useState<Lang>(initialLang);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);
  const t = APPLY[lang];
  const ne = lang === "ne";
  const isGym = type === "gym";
  const other: PartnerType = isGym ? "trainer" : "gym";

  const switchLang = (next: Lang) => {
    setLang(next);
    const url = new URL(window.location.href);
    if (next === "ne") url.searchParams.set("lang", "ne");
    else url.searchParams.delete("lang");
    window.history.replaceState(null, "", url);
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    const fd = new FormData(e.currentTarget);
    const str = (k: string) => (fd.get(k) as string | null)?.trim() || null;
    const num = (k: string) => (str(k) === null ? null : Number(str(k)));

    const payload = {
      partnerType: isGym ? "Gym" : "Trainer",
      fullName: str("fullName"),
      email: str("email"),
      phoneNumber: str("phone"),
      location: str("location"),
      ptCertification: isGym ? null : str("ptCertification"),
      certificationInstitute: isGym ? null : str("certificationInstitute"),
      yearsOfExperience: isGym ? null : num("yearsOfExperience"),
      trainingModes: isGym ? null : fd.getAll("trainingModes").map((m) => APPLY.en.modes[m as keyof typeof APPLY.en.modes]),
      gymName: isGym ? str("gymName") : null,
      inHouseTrainerCount: isGym ? num("inHouseTrainerCount") : null,
      message: str("message"),
      language: lang,
      website: str("website"),
    };

    setStatus("sending");
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_FNS_API_URL}/PartnerApplication/Submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.status === 429) throw new Error(t.errors.tooMany);
      const body = await res.json().catch(() => ({}));
      const succeeded = body?.succeeded ?? body?.Succeeded;
      if (!res.ok || !succeeded) {
        const messages = body?.messages ?? body?.Messages;
        // Server messages are English; in Nepali show the generic localized error.
        const serverMsg = Array.isArray(messages) ? messages[0] : messages;
        throw new Error(ne || !serverMsg ? t.errors.generic : serverMsg);
      }
      setStatus("done");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setStatus("idle");
      setError(err instanceof TypeError ? t.errors.network : (err as Error).message || t.errors.generic);
    }
  };

  return (
    <div
      lang={lang}
      className={cn(
        "min-h-dvh bg-neutral-50 text-fs-black",
        ne && "[font-family:var(--font-deva),sans-serif] [&_.font-display]:[font-family:var(--font-deva),sans-serif]",
      )}
    >
      <header className="border-b border-white/10 bg-fs-black text-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link href={withLang(BRIEFING_PATH[type], lang)} className="-ml-2 inline-flex items-center gap-2 rounded-lg px-2 py-2 text-sm text-white/80 hover:text-white">
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">{t.back}</span>
            <BrandLogo size={26} tone="light" glyphOnly className="sm:hidden" />
          </Link>
          <div role="group" aria-label="Language" className="flex rounded-full border border-white/15 bg-white/5 p-1 text-xs font-semibold">
            {(["en", "ne"] as Lang[]).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => switchLang(l)}
                aria-pressed={lang === l}
                className={cn("rounded-full px-3.5 py-2.5 transition", lang === l ? "bg-fs-yellow text-fs-black" : "text-white/70 hover:text-white")}
              >
                {COPY[l].langLabel}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        {status === "done" ? (
          <div className="rounded-3xl border border-neutral-200 bg-white p-8 text-center sm:p-12">
            <CheckCircle2 className="mx-auto h-14 w-14 text-green-600" />
            <h1 className="mt-5 font-display text-3xl font-bold">{t.success.title}</h1>
            <p className="mx-auto mt-3 max-w-md text-neutral-600">{t.success.text[type]}</p>
            <Link
              href={withLang(BRIEFING_PATH[type], lang)}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-fs-black px-6 py-3 text-sm font-semibold text-white hover:bg-fs-ink-700"
            >
              <ArrowLeft className="h-4 w-4" /> {t.success.back}
            </Link>
          </div>
        ) : (
          <>
            <span className="inline-flex items-center gap-2 rounded-full bg-fs-yellow-soft px-3 py-1 text-xs font-semibold">
              {isGym ? <Building2 className="h-3.5 w-3.5" /> : <Dumbbell className="h-3.5 w-3.5" />}
              {t.badge}
            </span>
            <h1 className={cn("mt-4 font-display text-4xl font-bold", ne ? "leading-snug" : "leading-tight")}>{t.title[type]}</h1>
            <p className="mt-3 text-neutral-600">{t.sub[type]}</p>
            {/* Gyms don't get a link over to the trainer form. */}
            {!isGym && (
              <Link href={withLang(`/partners/apply?type=${other}`, lang)} className="mt-1 inline-block py-2.5 text-sm font-semibold underline underline-offset-4">
                {t.switchTo[type]}
              </Link>
            )}

            <div className="mt-8 rounded-3xl border-2 border-fs-yellow-deep bg-fs-yellow-tint p-6">
              <h2 className="flex items-center gap-2 font-display text-lg font-bold">
                {isGym ? <Building2 className="h-5 w-5" /> : <BadgeCheck className="h-5 w-5" />}
                {t.requirements.title}
              </h2>
              <ul className="mt-3 space-y-2 text-sm">
                {t.requirements.items[type].map((r) => (
                  <li key={r} className="flex gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-fs-yellow-deep" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>

            <form onSubmit={onSubmit} className="mt-6 space-y-5 rounded-3xl border border-neutral-200 bg-white p-6 sm:p-8">
              {/* Honeypot: hidden from people, filled by bots */}
              <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

              {isGym && (
                <label className="block">
                  <FieldLabel t={t} field="gymName" required />
                  <input name="gymName" required maxLength={150} placeholder={t.fields.gymName.placeholder} className={inputCls} />
                </label>
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <FieldLabel t={t} field={isGym ? "contactPerson" : "fullName"} required />
                  <input
                    name="fullName"
                    required
                    maxLength={120}
                    autoComplete="name"
                    placeholder={t.fields[isGym ? "contactPerson" : "fullName"].placeholder}
                    className={inputCls}
                  />
                </label>
                <label className="block">
                  <FieldLabel t={t} field="phone" required />
                  <input
                    name="phone"
                    type="tel"
                    required
                    pattern="[+0-9\s\-()]{7,20}"
                    autoComplete="tel"
                    placeholder={t.fields.phone.placeholder}
                    className={inputCls}
                  />
                </label>
              </div>

              <label className="block">
                <FieldLabel t={t} field="email" required />
                <input name="email" type="email" required maxLength={200} autoComplete="email" placeholder={t.fields.email.placeholder} className={inputCls} />
              </label>

              <label className="block">
                <FieldLabel t={t} field={isGym ? "gymLocation" : "residesAt"} required />
                <input
                  name="location"
                  required
                  maxLength={200}
                  placeholder={t.fields[isGym ? "gymLocation" : "residesAt"].placeholder}
                  className={inputCls}
                />
              </label>

              {isGym ? (
                <label className="block sm:w-1/2">
                  <FieldLabel t={t} field="inHouseTrainerCount" />
                  <input name="inHouseTrainerCount" type="number" min={0} max={500} inputMode="numeric" placeholder={t.fields.inHouseTrainerCount.placeholder} className={inputCls} />
                  <span className="mt-1.5 block text-xs text-neutral-500">{t.noTrainersHint}</span>
                </label>
              ) : (
                <>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block">
                      <FieldLabel t={t} field="ptCertification" required />
                      <input name="ptCertification" required maxLength={150} placeholder={t.fields.ptCertification.placeholder} className={inputCls} />
                    </label>
                    <label className="block">
                      <FieldLabel t={t} field="certificationInstitute" required />
                      <input name="certificationInstitute" required maxLength={150} placeholder={t.fields.certificationInstitute.placeholder} className={inputCls} />
                    </label>
                  </div>
                  <label className="block sm:w-1/2">
                    <FieldLabel t={t} field="yearsOfExperience" />
                    <input name="yearsOfExperience" type="number" min={0} max={60} inputMode="numeric" placeholder={t.fields.yearsOfExperience.placeholder} className={inputCls} />
                  </label>
                  <fieldset>
                    <legend className="text-sm font-semibold">{t.fields.trainingModes.label}</legend>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {MODES.map((m) => (
                        <label key={m} className="cursor-pointer">
                          <input type="checkbox" name="trainingModes" value={m} defaultChecked className="peer sr-only" />
                          <span className="inline-flex rounded-full border-2 border-neutral-300 px-4 py-2 text-sm font-semibold transition peer-checked:border-fs-black peer-checked:bg-fs-yellow peer-focus-visible:ring-2 peer-focus-visible:ring-fs-yellow">
                            {t.modes[m]}
                          </span>
                        </label>
                      ))}
                    </div>
                  </fieldset>
                </>
              )}

              <label className="block">
                <FieldLabel t={t} field="message" />
                <textarea name="message" rows={3} maxLength={1000} placeholder={t.fields.message.placeholder} className={inputCls} />
              </label>

              {error && (
                <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-fs-yellow px-6 py-4 font-semibold text-fs-black shadow-fs-glow transition hover:bg-fs-yellow-deep disabled:opacity-60 sm:w-auto"
              >
                {status === "sending" && <Loader2 className="h-4 w-4 animate-spin" />}
                {status === "sending" ? t.sending : t.submit}
              </button>
              <p className="text-xs text-neutral-500">{t.privacy}</p>
            </form>
          </>
        )}
      </main>
    </div>
  );
}
