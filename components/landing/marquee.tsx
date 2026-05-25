const MARQUEE_ITEMS = ["STRENGTH ★", "MOBILITY ★", "CARDIO ★", "MINDSET ★"];

/**
 * Infinite horizontal scroll under the hero. The items list is duplicated
 * so the translate(-50%) animation loops seamlessly.
 */
export function Marquee() {
  return (
    <div className="fs-marquee-mask overflow-hidden border-t border-white/10 py-6">
      <div className="fs-marquee-track flex gap-12 whitespace-nowrap font-display text-xl font-bold text-white/40">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
          <span key={i}>{item}</span>
        ))}
      </div>
    </div>
  );
}
