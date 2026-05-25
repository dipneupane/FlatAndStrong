import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PhoneMockup } from "./phone-mockup";
import { Marquee } from "./marquee";

const TRUST_STATS = [
  { value: "60s", label: "To your first plan" },
  { value: "100%", label: "Personalized to you", highlight: true },
  { value: "Free", label: "To get started" },
];

/**
 * Hero section — dark background, headline + CTAs + small trust stats,
 * phone preview to the right, marquee strip at the bottom.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden bg-fs-black text-white">
      {/* Decorative blurs */}
      <div className="absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-fs-yellow/20 blur-3xl" />
      <div className="absolute -bottom-40 -left-20 h-[420px] w-[420px] rounded-full bg-fs-yellow/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-28 sm:px-6 md:grid-cols-12 md:pb-32 md:pt-40">
        {/* Copy */}
        <div className="md:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/80">
            <span className="h-1.5 w-1.5 rounded-full bg-fs-yellow" />
            New • Smart adaptive workouts
          </span>
          <h1 className="mt-6 font-display text-4xl font-bold leading-[0.95] sm:text-5xl md:text-7xl">
            Train smarter. <br />
            <span className="text-fs-yellow">Feel stronger.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
            Personalized workout plans built around your body, your goals and
            your schedule — with smart reminders so you never miss a session.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/onboarding"
              className="group flex items-center justify-center gap-2 rounded-full bg-fs-yellow px-7 py-4 font-semibold text-fs-black shadow-fs-glow transition hover:bg-fs-yellow-deep"
            >
              Start free assessment
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-12 grid max-w-md grid-cols-3 gap-6">
            {TRUST_STATS.map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-2xl font-bold sm:text-3xl">
                  {stat.highlight ? (
                    <>
                      {stat.value.replace(/[%★]/, "")}
                      <span className="text-fs-yellow">
                        {stat.value.match(/[%★]/)?.[0]}
                      </span>
                    </>
                  ) : (
                    stat.value
                  )}
                </div>
                <div className="mt-1 text-xs text-white/60">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Phone */}
        <div className="relative md:col-span-5">
          <PhoneMockup />

          {/* Floating off-phone chips (desktop only) */}
          <div className="absolute -left-8 top-16 hidden items-center gap-3 rounded-2xl bg-white px-4 py-3 text-fs-black shadow-fs-card md:flex">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-fs-yellow">
              🔥
            </div>
            <div>
              <div className="text-xs text-neutral-500">Current streak</div>
              <div className="font-display font-bold">4 days</div>
            </div>
          </div>
          <div className="absolute -right-8 bottom-20 hidden items-center gap-3 rounded-2xl bg-white px-4 py-3 text-fs-black shadow-fs-card md:flex">
            <div className="grid h-9 w-9 place-items-center rounded-full bg-fs-yellow-soft">
              🎯
            </div>
            <div>
              <div className="text-xs text-neutral-500">Active plan</div>
              <div className="font-display font-bold">Weight loss 101</div>
            </div>
          </div>
        </div>
      </div>

      <Marquee />
    </section>
  );
}
