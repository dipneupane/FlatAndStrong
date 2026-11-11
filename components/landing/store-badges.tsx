import { FaApple, FaGooglePlay } from "react-icons/fa";
import { cn } from "@/lib/utils";

export const STORE_LINKS = {
  googlePlay: "https://play.google.com/store/apps/details?id=com.absolvis.flatandstrong",
  appStore: "https://apps.apple.com/np/app/flatandstrong/id6829221958",
} as const;

type Tone = "dark" | "light";

const BADGES = [
  { key: "googlePlay", href: STORE_LINKS.googlePlay, icon: FaGooglePlay, small: "GET IT ON", big: "Google Play" },
  { key: "appStore", href: STORE_LINKS.appStore, icon: FaApple, small: "Download on the", big: "App Store" },
] as const;

/**
 * "Get it on Google Play" / "Download on the App Store" buttons.
 * `dark` = black badges (for light backgrounds), `light` = white badges (for dark backgrounds).
 */
export function StoreBadges({ tone = "dark", className }: { tone?: Tone; className?: string }) {
  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      {BADGES.map(({ key, href, icon: Icon, small, big }) => (
        <a
          key={key}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${small} ${big}`}
          className={cn(
            "inline-flex h-14 min-w-[180px] items-center gap-3 rounded-xl border px-4 transition",
            tone === "dark"
              ? "border-fs-black bg-fs-black text-white hover:bg-fs-ink-800"
              : "border-white bg-white text-fs-black hover:bg-neutral-100",
          )}
        >
          <Icon className={cn("shrink-0", key === "appStore" ? "h-7 w-7" : "h-6 w-6")} aria-hidden />
          <span className="flex flex-col text-left leading-none">
            <span className="text-[10px] font-medium tracking-wide opacity-80">{small}</span>
            <span className="mt-1 text-lg font-semibold">{big}</span>
          </span>
        </a>
      ))}
    </div>
  );
}
