import type { Metadata } from "next";
import { ApplyForm } from "./apply-form";

export const metadata: Metadata = {
  title: { absolute: "Become a Founding Partner — Flat&Strong" },
  description: "Request to join Flat&Strong as a founding independent trainer or partner gym in the Kathmandu Valley.",
};

/** Founding-partner request form. ?type=gym for gyms (default trainer), ?lang=ne for Nepali. */
export default async function ApplyPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string; lang?: string }>;
}) {
  const { type, lang } = await searchParams;
  return <ApplyForm type={type === "gym" ? "gym" : "trainer"} initialLang={lang === "ne" ? "ne" : "en"} />;
}
