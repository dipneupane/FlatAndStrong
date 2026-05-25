import Link from "next/link";

export function CallToAction() {
  return (
    <section id="download" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24">
      <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-fs-yellow via-fs-yellow to-amber-400 p-8 text-fs-black sm:p-10 md:p-16">
        <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-white/20 blur-3xl" />
        <div className="relative max-w-2xl">
          <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
            Ready to start? Your first workout is one minute away.
          </h2>
          <p className="mt-4 text-base text-fs-black/70 sm:text-lg">
            Free to begin. Cancel anytime. No credit card required.
          </p>
          <div className="mt-8">
            <Link
              href="/onboarding"
              className="inline-flex rounded-full bg-fs-black px-7 py-4 font-semibold text-white transition hover:bg-fs-ink-800"
            >
              Begin assessment
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
