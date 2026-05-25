const FEATURES = [
  {
    icon: "🎯",
    title: "Smart workout plans",
    description:
      "Built around your fitness level, goal and any contraindications — so every session fits you, not the other way around.",
    iconStyle: "bg-fs-yellow text-fs-black",
  },
  {
    icon: "⏰",
    title: "Workout reminders",
    description:
      "Friendly nudges before every session so you show up on time — set the schedule once, we'll handle the rest.",
    iconStyle: "bg-fs-yellow-soft text-fs-black",
  },
  {
    icon: "⚡",
    title: "Auto-adaptive sessions",
    description:
      "Your workouts evolve with your settings — change your goal, level or schedule and the plan updates automatically.",
    iconStyle: "bg-fs-black text-fs-yellow",
  },
] as const;

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24">
      <div className="max-w-2xl">
        <span className="text-xs font-semibold uppercase tracking-widest text-fs-yellow-deep">
          Why Flat &amp; Strong
        </span>
        <h2 className="mt-3 font-display text-3xl font-bold sm:text-4xl md:text-5xl">
          Everything you need.
          <br />
          Nothing you don&apos;t.
        </h2>
      </div>

      <div className="mt-12 grid gap-6 sm:mt-14 md:grid-cols-3">
        {FEATURES.map((f) => (
          <div
            key={f.title}
            className="rounded-3xl border border-neutral-200 bg-white p-7 transition hover:shadow-fs-card"
          >
            <div
              className={`grid h-12 w-12 place-items-center rounded-2xl text-2xl ${f.iconStyle}`}
            >
              {f.icon}
            </div>
            <h3 className="mt-5 font-display text-xl font-bold">{f.title}</h3>
            <p className="mt-2 leading-relaxed text-neutral-600">
              {f.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
