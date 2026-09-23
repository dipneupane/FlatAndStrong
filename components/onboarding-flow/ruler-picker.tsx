"use client";

import { useRef, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";

const TICK_PX = 10;

interface RulerPickerProps {
  min:          number;
  max:          number;
  value:        number;
  unit:         string;
  majorEvery?:  number;
  labelEvery?:  number;
  onChange:     (v: number) => void;
  displayValue?: string;
  /** Optional formatter applied to the big readout and the tick labels (e.g. ft/in). */
  format?:      (v: number) => string;
}

export function RulerPicker({
  min, max, value, unit,
  majorEvery = 10, labelEvery = 10,
  onChange, displayValue, format,
}: RulerPickerProps) {
  const trackRef    = useRef<HTMLDivElement>(null);
  const snapTimer   = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const isSnapping  = useRef(false);
  const isDragging  = useRef(false);
  const dragStartX  = useRef(0);
  const dragStartSL = useRef(0);

  // Set initial scroll position on mount
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    isSnapping.current = true;
    el.scrollLeft = (value - min) * TICK_PX;
    requestAnimationFrame(() => { isSnapping.current = false; });
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const scheduleSnap = useCallback((el: HTMLDivElement) => {
    clearTimeout(snapTimer.current);
    snapTimer.current = setTimeout(() => {
      const raw     = Math.round(el.scrollLeft / TICK_PX) + min;
      const clamped = Math.max(min, Math.min(max, raw));
      isSnapping.current = true;
      el.scrollTo({ left: (clamped - min) * TICK_PX, behavior: "smooth" });
      setTimeout(() => { isSnapping.current = false; }, 400);
    }, 150);
  }, [min, max]);

  const handleScroll = useCallback(() => {
    if (isSnapping.current) return;
    const el = trackRef.current;
    if (!el) return;
    const raw     = Math.round(el.scrollLeft / TICK_PX) + min;
    const clamped = Math.max(min, Math.min(max, raw));
    onChange(clamped);
    scheduleSnap(el);
  }, [min, max, onChange, scheduleSnap]);

  // ── Mouse drag handlers ──────────────────────────────────────────────────────

  const onMouseDown = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;
    isDragging.current  = true;
    dragStartX.current  = e.clientX;
    dragStartSL.current = el.scrollLeft;
    clearTimeout(snapTimer.current);
    e.preventDefault();
  }, []);

  const onMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    const el = trackRef.current;
    if (!el) return;
    const dx = dragStartX.current - e.clientX;
    el.scrollLeft = dragStartSL.current + dx;
  }, []);

  const onMouseUp = useCallback(() => {
    if (!isDragging.current) return;
    isDragging.current = false;
    const el = trackRef.current;
    if (!el) return;
    const raw     = Math.round(el.scrollLeft / TICK_PX) + min;
    const clamped = Math.max(min, Math.min(max, raw));
    onChange(clamped);
    scheduleSnap(el);
  }, [min, max, onChange, scheduleSnap]);

  return (
    <div className="select-none">
      {/* Value readout */}
      <div className="mb-8 text-center">
        <span className="font-display text-7xl font-bold tabular-nums">
          {displayValue ?? (format ? format(value) : value)}
        </span>
        <span className="ml-2 text-xl font-semibold text-neutral-500">{unit}</span>
      </div>

      {/* Ruler track */}
      <div className="relative">
        {/* Fixed center indicator */}
        <div
          className="pointer-events-none absolute inset-y-0 left-1/2 z-10 w-0.5 -translate-x-px bg-fs-yellow"
          aria-hidden
        />

        <div
          ref={trackRef}
          onScroll={handleScroll}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onMouseLeave={onMouseUp}
          className="overflow-x-auto overflow-y-hidden [&::-webkit-scrollbar]:hidden cursor-grab active:cursor-grabbing"
          style={{ scrollbarWidth: "none", touchAction: "pan-x" }}
        >
          <div className="flex items-end pb-5 pt-2" style={{ paddingLeft: "50%", paddingRight: "50%" }}>
            {Array.from({ length: max - min + 1 }, (_, i) => min + i).map((v) => {
              const isMajor   = v % majorEvery === 0;
              const showLabel = v % labelEvery === 0;
              return (
                <div
                  key={v}
                  style={{ width: TICK_PX, flexShrink: 0 }}
                  className="flex flex-col items-center"
                >
                  <div className={cn("w-px", isMajor ? "h-8 bg-neutral-700" : "h-4 bg-neutral-300")} />
                  <span className="mt-1 text-[9px] text-neutral-400">
                    {showLabel ? (format ? format(v) : v) : " "}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
