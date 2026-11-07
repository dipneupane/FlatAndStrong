import type { Metadata } from "next";
import { PartnerBriefing } from "../partner-briefing";

export const metadata: Metadata = {
  title: { absolute: "Founding Trainers — Flat&Strong" },
  description:
    "Briefing for independent personal trainers in the Kathmandu Valley: get assigned online, home and partner-gym clients as one of 5 founding trainers.",
};

export default async function TrainersBriefingPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const { lang } = await searchParams;
  return <PartnerBriefing audience="trainer" initialLang={lang === "ne" ? "ne" : "en"} />;
}
