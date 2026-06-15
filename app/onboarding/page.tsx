import type { Metadata } from "next";
import { OnboardingFlowWizard } from "@/components/onboarding-flow/wizard";

export const metadata: Metadata = {
  title: "Set up your plan — Flat & Strong",
  description: "Tell us about your goals, schedule and equipment — we'll build a personalised workout plan just for you.",
};

export default function OnboardingPage() {
  return <OnboardingFlowWizard />;
}
