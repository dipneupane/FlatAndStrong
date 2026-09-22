import Link from "next/link";

const STEPS = [
  {
    n: "01",
    title: "Tell us about you",
    description:
      "Answer a few quick questions about your goal, fitness level, training experience, weekly schedule, available equipment and any injuries. It takes about a minute — no fitness knowledge needed.",
  },
  {
    n: "02",
    title: "Get your tailored plan",
    description:
      "We build a complete weekly programme matched to your level and goals — using only the equipment you have and fitting the days and session length you choose. Every exercise, set and rep is picked for you.",
  },
  {
    n: "03",
    title: "Train anywhere",
    description:
      "Follow your plan step by step with clear instructions and a demo for every move. Log each session as you go and pick up right where you left off — your plan syncs across web and the mobile app.",
  },
  {
    n: "04",
    title: "Track progress & adapt",
    description:
      "Watch your streaks, completed sessions and strength build over time. As you progress your plan adjusts to keep you challenged — and you can regenerate it anytime your goals or schedule change.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="bg-fs-black py-20 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-fs-yellow">
              How it works
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl md:text-5xl">
              Your personal coach,
              <br />
              in four steps.
            </h2>
            <p className="mt-4 text-white/60">
              From a one-minute assessment to a plan that adapts as you get
              stronger — here&apos;s exactly what to expect.
            </p>
          </div>
          <Link
            href="/onboarding"
            className="rounded-full bg-fs-yellow px-6 py-3 font-semibold text-fs-black transition hover:bg-fs-yellow-deep"
          >
            Start now →
          </Link>
        </div>

        <div className="mt-12 grid gap-6 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <div
              key={s.n}
              className="flex flex-col rounded-3xl border border-white/10 p-6 sm:p-7"
            >
              <div className="font-display text-4xl font-bold text-fs-yellow sm:text-5xl">
                {s.n}
              </div>
              <h3 className="mt-3 font-display text-xl font-bold">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-white/60">
                {s.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
