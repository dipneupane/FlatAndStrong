import type { Metadata } from "next";
import { GymProposal } from "./gym-proposal";

export const metadata: Metadata = {
  title: { absolute: "Founding Gyms — Flat&Strong" },
  description:
    "Gym partnership for the Kathmandu Valley: new paying members through Flat&Strong, 10% on memberships and 15% on personal training, only when paid through the app, no monthly fee, your in-house trainers first.",
};

export default async function GymsProposalPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const { lang } = await searchParams;
  return <GymProposal initialLang={lang === "ne" ? "ne" : "en"} />;
}
