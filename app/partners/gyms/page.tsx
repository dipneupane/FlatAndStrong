import type { Metadata } from "next";
import { PartnerBriefing } from "../partner-briefing";

export const metadata: Metadata = {
  title: { absolute: "Founding Gyms — Flat&Strong" },
  description:
    "Briefing for gym owners in the Kathmandu Valley: new members through Flat&Strong, in-house trainers first, overflow covered by independent trainers.",
};

export default async function GymsBriefingPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const { lang } = await searchParams;
  return <PartnerBriefing audience="gym" initialLang={lang === "ne" ? "ne" : "en"} />;
}
