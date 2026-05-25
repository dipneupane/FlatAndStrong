/**
 * Scaled-down preview of the Flat & Strong mobile dashboard. Used inside the
 * hero so visitors can see the app they're about to download. All values are
 * presentational only.
 */
export function PhoneMockup() {
  return (
    <div className="relative mx-auto h-[600px] w-[290px] overflow-hidden rounded-[44px] border-[10px] border-fs-ink-700 bg-black shadow-2xl">
      {/* Notch */}
      <div className="pointer-events-none absolute inset-x-0 top-0 flex h-6 justify-center">
        <div className="mt-2 h-1.5 w-20 rounded-full bg-white/15" />
      </div>

      <div className="flex h-full flex-col gap-3 px-5 pt-9 text-white">
        {/* Greeting */}
        <div className="flex items-start justify-between">
          <div>
            <div className="text-[11px] text-white/55">Great to see you</div>
            <div className="mt-0.5 font-display text-[22px] font-bold leading-tight">
              Dneupane
            </div>
            <div className="mt-0.5 text-[11px] text-white/55">
              Today could be your Day 1.
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-full bg-white/5 text-sm text-fs-yellow">
              ☀
            </div>
            <div className="h-8 w-8 rounded-full border border-white/10 bg-gradient-to-br from-amber-300 to-amber-700" />
          </div>
        </div>

        <div className="h-px bg-white/10" />

        {/* Active plan */}
        <div className="rounded-2xl border border-white/5 bg-white/[0.06] p-3.5">
          <div className="text-[9px] font-semibold tracking-[0.2em] text-white/45">
            ACTIVE PLAN
          </div>
          <div className="mt-1 font-display text-lg font-bold">
            Weight loss 101
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-white/70">
            <span className="inline-flex items-center gap-1">
              <span className="text-fs-yellow">↗</span> Intermediate
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="text-fs-yellow">⏱</span> 60 min
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="text-fs-yellow">⇄</span> 5×/wk
            </span>
          </div>
        </div>

        {/* This week */}
        <div className="mt-1 flex items-center justify-between">
          <div className="font-display text-sm font-bold">This week</div>
          <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-white/70">
            <span className="text-fs-yellow">●</span> 3 of 5
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-2xl bg-fs-yellow p-3 text-black">
            <div className="text-base">🔥</div>
            <div className="mt-1.5 font-display text-2xl font-bold leading-none">
              3<span className="text-base font-bold text-black/40">/5</span>
            </div>
            <div className="mt-2 text-[10px] text-black/70">Sessions done</div>
          </div>
          <div className="rounded-2xl border border-white/5 bg-white/[0.06] p-3">
            <div className="text-base text-fs-yellow">⚡</div>
            <div className="mt-1.5 font-display text-2xl font-bold leading-none">
              12K
              <span className="ml-1 text-[10px] font-semibold text-white/55">
                Lbs
              </span>
            </div>
            <div className="mt-2 text-[10px] text-white/55">Total volume</div>
          </div>
        </div>

        {/* Weekly streak */}
        <div className="mt-1 flex items-center justify-between">
          <div className="font-display text-sm font-bold">Weekly streak</div>
          <div className="inline-flex items-center gap-1 text-[11px] font-semibold">
            <span className="text-fs-yellow">🔥</span> 4 days
          </div>
        </div>
        <div className="rounded-2xl border border-white/5 bg-white/[0.05] p-2.5">
          <div className="grid grid-cols-7 gap-1 text-center">
            <StreakDay label="SUN" date="26" status="done" />
            <StreakDay label="MON" date="27" status="done" />
            <StreakDay label="TUE" date="28" status="done" />
            <StreakDay label="WED" date="29" status="rest" />
            <StreakDay label="THU" date="30" status="rest" />
            <StreakDay label="FRI" date="1" status="soon" />
            <StreakDay label="SAT" date="2" status="done" />
          </div>
        </div>

        {/* Today */}
        <div className="mt-1 flex items-center justify-between">
          <div className="font-display text-sm font-bold">
            Today &mdash; Thursday
          </div>
        </div>

        {/* Bottom nav */}
        <div className="mt-auto -mx-5 flex items-center justify-around border-t border-white/10 bg-black px-5 py-2">
          <NavItem icon="home" label="Home" active />
          <NavItem icon="plan" label="Plan" />
          <NavItem icon="stats" label="Stats" />
        </div>
      </div>

      {/* Floating action button */}
      <div className="absolute bottom-14 right-4 grid h-11 w-11 place-items-center rounded-full bg-fs-yellow text-black shadow-fs-glow">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
          <path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z" />
        </svg>
      </div>
    </div>
  );
}

function StreakDay({
  label,
  date,
  status,
}: {
  label: string;
  date: string;
  status: "done" | "rest" | "soon";
}) {
  if (status === "done") {
    return (
      <div>
        <div className="text-[8px] font-semibold text-white/50">{label}</div>
        <div className="mt-1 grid h-7 place-items-center rounded-md bg-fs-yellow text-xs font-bold text-black">
          ✓
        </div>
        <div className="mt-1 text-[10px] font-bold">{date}</div>
        <div className="text-[7px] font-semibold tracking-wider text-fs-yellow">
          DONE
        </div>
      </div>
    );
  }
  if (status === "rest") {
    return (
      <div>
        <div className="text-[8px] font-semibold text-white/40">{label}</div>
        <div className="mt-1 grid h-7 place-items-center rounded-md bg-white/5 text-xs text-white/40">
          ☾
        </div>
        <div className="mt-1 text-[10px] font-bold text-white/60">{date}</div>
        <div className="text-[7px] font-semibold tracking-wider text-white/40">
          REST
        </div>
      </div>
    );
  }
  return (
    <div>
      <div className="text-[8px] font-semibold text-white/50">{label}</div>
      <div className="mt-1 grid h-7 place-items-center rounded-md bg-white/5">
        <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
      </div>
      <div className="mt-1 text-[10px] font-bold">{date}</div>
      <div className="text-[7px] font-semibold tracking-wider text-white/50">
        SOON
      </div>
    </div>
  );
}

function NavItem({
  icon,
  label,
  active,
}: {
  icon: "home" | "plan" | "stats";
  label: string;
  active?: boolean;
}) {
  return (
    <div
      className={`flex flex-col items-center gap-0.5 ${
        active ? "text-fs-yellow" : "text-white/45"
      }`}
    >
      {icon === "home" && (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
          <path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1V11z" />
        </svg>
      )}
      {icon === "plan" && (
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        >
          <rect x="4" y="5" width="16" height="16" rx="2" />
          <path d="M4 9h16M9 3v4M15 3v4" />
        </svg>
      )}
      {icon === "stats" && (
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        >
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
        </svg>
      )}
      <span className="text-[9px] font-semibold">{label}</span>
    </div>
  );
}
