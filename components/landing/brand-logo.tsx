import Image from "next/image";
import { cn } from "@/lib/utils";

type Tone = "light" | "dark";

interface BrandLogoProps {
  /** Wordmark colour: "light" = white text (for dark backgrounds), "dark" = black text (for light backgrounds). */
  tone?: Tone;
  /** Badge size in px. Wordmark scales relative to this. */
  size?: number;
  /** Hide the wordmark and show only the badge. */
  glyphOnly?: boolean;
  className?: string;
}

/**
 * Flat&Strong logo — the real F&S mark on a brand-yellow tile (mirrors the
 * mobile app's yellow logo badge), plus the wordmark. Used in the landing site
 * header, onboarding wizard header and the landing footer. The yellow tile keeps
 * the black mark legible on both dark and light backgrounds.
 */
export function BrandLogo({
  tone = "dark",
  size = 32,
  glyphOnly = false,
  className,
}: BrandLogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span
        className="grid shrink-0 place-items-center overflow-hidden rounded-lg bg-fs-yellow"
        style={{ width: size, height: size }}
        aria-hidden
      >
        <Image
          src="/logo.png"
          alt=""
          width={size}
          height={size}
          className="h-full w-full object-contain"
          priority
        />
      </span>
      {!glyphOnly && (
        <span
          className={cn(
            "font-display font-bold tracking-tight",
            tone === "light" ? "text-white" : "text-fs-black",
          )}
        >
          Flat&Strong
        </span>
      )}
    </span>
  );
}
