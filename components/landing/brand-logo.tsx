import { cn } from "@/lib/utils";

type Tone = "light" | "dark";

interface BrandLogoProps {
  /** "light" = yellow glyph on black tile (for light backgrounds). "dark" = black glyph on yellow tile (for dark backgrounds). */
  tone?: Tone;
  /** Glyph (badge) size in px. Wordmark scales relative to this. */
  size?: number;
  /** Hide the wordmark and show only the glyph. */
  glyphOnly?: boolean;
  className?: string;
}

/**
 * Flat & Strong wordmark + glyph. Used in the landing site header,
 * onboarding wizard header and the landing footer.
 */
export function BrandLogo({
  tone = "light",
  size = 32,
  glyphOnly = false,
  className,
}: BrandLogoProps) {
  const glyphClasses =
    tone === "light"
      ? "bg-fs-black text-fs-yellow"
      : "bg-fs-yellow text-fs-black";

  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span
        className={cn(
          "grid place-items-center rounded-lg font-display font-bold",
          glyphClasses,
        )}
        style={{
          width: size,
          height: size,
          fontSize: Math.round(size * 0.55),
          lineHeight: 1,
        }}
        aria-hidden
      >
        F
      </span>
      {!glyphOnly && (
        <span className="font-display font-bold tracking-tight">
          Flat &amp; Strong
        </span>
      )}
    </span>
  );
}
