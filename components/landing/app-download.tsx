import { Bell, Building2, Dumbbell, Sparkles } from "lucide-react";
import { StoreBadges } from "./store-badges";

const HIGHLIGHTS = [
  { icon: Sparkles, label: "Personal workout plan" },
  { icon: Building2, label: "Gyms near you" },
  { icon: Dumbbell, label: "Book a trainer" },
  { icon: Bell, label: "Smart reminders" },
];

/** "Get the app" section shown on every public page, just above the footer. */
export function AppDownload() {
  return (
    <section id="get-the-app" aria-labelledby="get-the-app-title" className="scroll-mt-4 px-4 pb-16 pt-4 sm:px-6 sm:pb-20">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-fs-black px-6 py-10 text-white sm:px-10 sm:py-12 md:px-14 md:py-14">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-fs-yellow/25 blur-3xl" aria-hidden />
        <div className="absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-fs-yellow/10 blur-3xl" aria-hidden />

        <div className="relative grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/80">
              <span className="h-1.5 w-1.5 rounded-full bg-fs-yellow" />
              Free on Android and iPhone
            </span>
            <h2 id="get-the-app-title" className="mt-5 font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
              Take Flat&Strong <span className="text-fs-yellow">everywhere you train.</span>
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70">
              Your plan, your gym and your trainer in one app. Log sessions on the go and pick up right where you left off.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {HIGHLIGHTS.map(({ icon: Icon, label }) => (
                <li key={label} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-white/85">
                  <Icon className="h-4 w-4 text-fs-yellow" />
                  {label}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 lg:justify-self-end">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/50">Download now</p>
            <StoreBadges tone="light" className="mt-3 lg:flex-col" />
          </div>
        </div>
      </div>
    </section>
  );
}
