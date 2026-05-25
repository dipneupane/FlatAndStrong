import type { Metadata } from "next";
import { OnboardingWizard } from "@/components/onboarding/wizard";

export const metadata: Metadata = {
  title: "Get started — Flat & Strong",
  description:
    "Build your personalized workout plan in 5 quick steps. Tell us your goals, schedule and equipment — we'll handle the rest.",
};

export default function OnboardingPage() {
  return <OnboardingWizard />;
}
