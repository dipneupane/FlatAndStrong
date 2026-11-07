import { Noto_Sans_Devanagari } from "next/font/google";

const deva = Noto_Sans_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "600", "700"],
  variable: "--font-deva",
  display: "swap",
});

/** Shared wrapper for the partner briefing pages: loads the Devanagari font. */
export default function PartnersLayout({ children }: { children: React.ReactNode }) {
  return <div className={deva.variable}>{children}</div>;
}
