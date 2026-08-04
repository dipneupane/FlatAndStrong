"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";

export default function OnboardingSuccessPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-neutral-50 text-fs-black">
      {/* Header */}
      <header className="border-b border-neutral-200 bg-white px-4 py-4">
        <div className="mx-auto flex max-w-3xl items-center justify-between">
          <Image src="/logo.png" alt="Flat & Strong" width={120} height={32} className="h-8 w-auto object-contain" />
          <Link href="/" className="text-sm text-neutral-500 transition hover:text-fs-black">
            Back to home
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6">
        {/* Title */}
        <div className="mb-10 text-center">
          <div className="mb-3 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-fs-yellow text-2xl font-bold text-fs-black">
            ✓
          </div>
          <h1 className="font-display text-3xl font-bold sm:text-4xl">You&apos;re all set!</h1>
          <p className="mt-2 text-neutral-500">
            Your account is created. Download the Flat &amp; Strong app to start your programme.
          </p>
        </div>

        <div className="grid items-start gap-6 md:grid-cols-5">
          {/* QR card */}
          <div className="md:col-span-2">
            <div className="rounded-3xl border border-neutral-200 bg-white p-6 shadow-sm">
              <div className="aspect-square w-full overflow-hidden rounded-2xl border border-neutral-100 bg-white p-4">
                <DecorativeQR />
              </div>
              <div className="mt-4 text-center">
                <p className="font-display font-bold">Scan to download</p>
                <p className="mt-1 text-xs text-neutral-500">Auto-detects iOS or Android</p>
              </div>
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-4 md:col-span-3">
            {/* App store buttons */}
            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href="#"
                className="flex items-center gap-3 rounded-2xl bg-fs-black p-4 text-white transition hover:bg-neutral-800"
              >
                <svg className="h-8 w-8 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M17.05 12.04c-.02-2.13 1.74-3.15 1.82-3.2-1-1.45-2.55-1.65-3.1-1.67-1.31-.13-2.57.78-3.24.78-.68 0-1.71-.76-2.81-.74-1.44.02-2.78.84-3.52 2.13-1.5 2.6-.38 6.45 1.08 8.56.72 1.04 1.57 2.2 2.69 2.16 1.08-.04 1.49-.7 2.79-.7s1.67.7 2.81.68c1.16-.02 1.9-1.05 2.61-2.09.82-1.2 1.16-2.36 1.18-2.42-.03-.01-2.27-.87-2.29-3.49zM14.93 5.5c.59-.72.99-1.71.88-2.7-.85.04-1.88.57-2.5 1.28-.55.63-1.03 1.64-.9 2.6.95.07 1.92-.48 2.52-1.18z" />
                </svg>
                <div>
                  <div className="text-[10px] text-white/70">Download on the</div>
                  <div className="font-display font-bold leading-tight">App Store</div>
                </div>
              </a>
              <a
                href="#"
                className="flex items-center gap-3 rounded-2xl bg-fs-black p-4 text-white transition hover:bg-neutral-800"
              >
                <svg className="h-8 w-8 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M3.6 2.2c-.36.38-.57.97-.57 1.74v16.12c0 .77.21 1.36.57 1.74l.09.08L13 12.1v-.21L3.69 2.12l-.09.08zM16.81 15.21l-3.1-3.11v-.21l3.1-3.1.07.04 3.67 2.08c1.05.6 1.05 1.57 0 2.17l-3.67 2.08-.07.05zm-1.13 1.18L12.18 12.9 3.6 21.62c.35.37.92.42 1.57.05l10.51-5.28zM12.18 11.1l3.5-3.49L5.17 2.33c-.65-.37-1.22-.32-1.57.05L12.18 11.1z" />
                </svg>
                <div>
                  <div className="text-[10px] text-white/70">Get it on</div>
                  <div className="font-display font-bold leading-tight">Google Play</div>
                </div>
              </a>
            </div>

            {/* Tip */}
            <div className="rounded-2xl border border-neutral-200 bg-white p-5 text-sm text-neutral-700">
              <p className="font-semibold text-fs-black">Tip</p>
              <p className="mt-1">
                Log in to the app with the same email you used here — your assessment is already saved to your account.
              </p>
            </div>

            {/* Sign in link */}
            <div className="rounded-2xl border border-neutral-200 bg-white p-5">
              <p className="text-sm text-neutral-600">
                Want to access the web version?{" "}
                <Link href="/login" className="font-semibold text-fs-yellow-deep hover:underline">
                  Sign in to your account →
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function DecorativeQR() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = ref.current;
    if (!grid) return;
    const N = 21;
    grid.style.gridTemplateColumns = `repeat(${N}, 1fr)`;
    grid.innerHTML = "";

    let s = 1337;
    const rand = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    const cells: boolean[] = [];
    for (let i = 0; i < N * N; i++) cells.push(rand() > 0.5);

    function finder(r: number, c: number) {
      for (let dr = 0; dr < 7; dr++) {
        for (let dc = 0; dc < 7; dc++) {
          const on = !(dr > 0 && dr < 6 && dc > 0 && dc < 6) || (dr > 1 && dr < 5 && dc > 1 && dc < 5);
          cells[(r + dr) * N + (c + dc)] = on;
        }
      }
    }
    finder(0, 0);
    finder(0, N - 7);
    finder(N - 7, 0);

    for (let i = 0; i < cells.length; i++) {
      const cell = document.createElement("div");
      cell.className = cells[i] ? "rounded-[1px] bg-fs-black" : "";
      grid.appendChild(cell);
    }
  }, []);

  return <div ref={ref} className="grid h-full w-full gap-0.5" aria-hidden />;
}
