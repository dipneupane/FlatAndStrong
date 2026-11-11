import Link from "next/link";
import { ArrowRight, ClipboardList, Clock, Sparkles } from "lucide-react";

const POINTS = [
  { icon: Clock, title: "About a minute", text: "A few quick questions about your goal, level and schedule." },
  { icon: Sparkles, title: "A plan built for you", text: "Exercises, sets and reps matched to your body and equipment." },
  { icon: ClipboardList, title: "Free, no card needed", text: "See your plan first. Decide later." },
];

/** "Start free assessment" band, right below the hero. */
export function AssessmentCta() {
  return (
    <section aria-labelledby="assessment-title" className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 sm:pt-20">
      <div className="grid items-center gap-10 rounded-[32px] border border-neutral-200 bg-white p-8 shadow-sm sm:p-10 lg:grid-cols-12 lg:p-12">
        <div className="lg:col-span-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-fs-yellow-soft px-3 py-1 text-xs font-semibold text-fs-black">
            <span className="h-1.5 w-1.5 rounded-full bg-fs-yellow-deep" />
            Free assessment
          </span>
          <h2 id="assessment-title" className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">
            Not sure where to start?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-neutral-600">
            Tell us about yourself and get a workout plan made for you in about a minute.
          </p>
          <Link
            href="/onboarding"
            className="group mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-fs-yellow px-7 py-4 font-semibold text-fs-black shadow-fs-glow transition hover:bg-fs-yellow-deep"
          >
            Start free assessment
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
        </div>

        <ul className="grid gap-3 sm:grid-cols-3 lg:col-span-6 lg:grid-cols-1">
          {POINTS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-4 rounded-2xl bg-neutral-50 p-5 sm:flex-col lg:flex-row">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-fs-black text-fs-yellow">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-neutral-600">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
