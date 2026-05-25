import Link from "next/link";

const STEPS = [
  {
    n: "01",
    title: "Quick assessment",
    description:
      "Tell us about your body, goals and how active you are. Takes 60 seconds.",
  },
  {
    n: "02",
    title: "Get your plan",
    description:
      "We build a workout program designed for your week, your equipment and your level.",
  },
  {
    n: "03",
    title: "Download the app",
    description:
      "Scan the QR. Your plan is ready the moment you log in on mobile.",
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
              Three steps to your
              <br />
              personal coach.
            </h2>
          </div>
          <Link
            href="/onboarding"
            className="rounded-full bg-fs-yellow px-6 py-3 font-semibold text-fs-black transition hover:bg-fs-yellow-deep"
          >
            Start now →
          </Link>
        </div>

        <div className="mt-12 grid gap-6 sm:mt-14 md:grid-cols-3">
          {STEPS.map((s) => (
            <div
              key={s.n}
              className="rounded-3xl border border-white/10 p-6 sm:p-7"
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
