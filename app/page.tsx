import type { Metadata } from "next";
import { SiteHeader } from "@/components/landing/site-header";
import { Hero } from "@/components/landing/hero";
import { Features } from "@/components/landing/features";
import { HowItWorks } from "@/components/landing/how-it-works";
import { CallToAction } from "@/components/landing/cta";
import { SiteFooter } from "@/components/landing/site-footer";

export const metadata: Metadata = {
  title: "Flat & Strong — Train smarter. Feel stronger.",
  description:
    "Personalized workout plans built around your body, your goals and your schedule — with smart reminders so you never miss a session.",
};

/**
 * Public landing page. Renders the marketing experience and links into the
 * onboarding wizard at /onboarding. Anonymous visitors land here directly.
 */
export default function LandingPage() {
  return (
    <main className="min-h-dvh bg-neutral-50 text-fs-black">
      <SiteHeader />
      <Hero />
      <Features />
      <HowItWorks />
      <CallToAction />
      <SiteFooter />
    </main>
  );
}
