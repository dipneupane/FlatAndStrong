"use client";

import { useEffect, useState } from "react";
import { Inter } from "next/font/google";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import { MdCheck, MdLogin, MdPhoneIphone } from "react-icons/md";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/landing/brand-logo";
import { StoreBadges } from "@/components/landing/store-badges";
import { ONBOARDING_EMAIL_KEY } from "@/components/onboarding-flow/wizard";

const inter = Inter({ subsets: ["latin"], weight: ["400", "600", "700", "900"] });

// After the web onboarding: the account (and the first plan) exist. Download the app and log in
// with the same email. The QR code opens /download, which sends phones to the right store.
export default function OnboardingSuccessPage() {
  const [email, setEmail] = useState<string | null>(null);
  const [downloadUrl, setDownloadUrl] = useState("/download");

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setEmail(sessionStorage.getItem(ONBOARDING_EMAIL_KEY));
    } catch {
      // no email to show
    }
    setDownloadUrl(`${window.location.origin}/download`);
  }, []);

  return (
    <div className={cn(inter.className, "flex min-h-dvh flex-col bg-white text-[#1A1A1A]")}>
      <header className="border-b border-[#F5F5F5] bg-white">
        <div className="mx-auto flex max-w-[960px] items-center justify-between px-4 py-3">
          <Link href="/" aria-label="Flat&Strong home">
            <BrandLogo size={32} />
          </Link>
          <Link href="/" className="text-sm font-semibold text-[#999] transition hover:text-[#1A1A1A]">
            Back to home
          </Link>
        </div>
        <div className="h-[3px] w-full bg-[#ffdd00]" />
      </header>

      <main className="mx-auto w-full max-w-[960px] flex-1 px-6 py-12">
        <div className="mb-10 flex flex-col items-center text-center">
          <div className="mb-4 grid h-16 w-16 place-items-center rounded-2xl bg-[#ffdd00] shadow-[0_6px_14px_rgba(255,221,0,0.4)]">
            <MdCheck size={36} color="#1A1A1A" />
          </div>
          <h1 className="text-[28px] font-black leading-tight sm:text-[34px]">Your account is ready!</h1>
          <p className="mt-3 max-w-xl text-[15px] leading-[22px] text-[#999]">
            Your personalised plan is waiting in the Flat&amp;Strong app. Download it and log in
            {email ? (
              <>
                {" "}with <span className="font-semibold text-[#1A1A1A]">{email}</span>
              </>
            ) : (
              " with the account you just created"
            )}{" "}
            to start training.
          </p>
        </div>

        <div className="grid items-start gap-6 md:grid-cols-5">
          {/* QR */}
          <div className="md:col-span-2">
            <div className="rounded-3xl border border-[#EBEBEB] bg-[#FAFAFA] p-6 text-center">
              <div className="mx-auto w-fit rounded-2xl border border-[#EBEBEB] bg-white p-4">
                <QRCodeSVG value={downloadUrl} size={200} level="M" marginSize={0} />
              </div>
              <p className="mt-4 text-base font-bold">Scan to download</p>
              <p className="mt-1 text-xs text-[#AAA]">Opens the App Store or Google Play on your phone</p>
            </div>
          </div>

          {/* Stores + steps */}
          <div className="flex flex-col gap-4 md:col-span-3">
            <div className="rounded-3xl border-2 border-[#ffdd00] bg-[#FFFBEB] p-6">
              <p className="text-[11px] font-bold uppercase tracking-[1px] text-[#C77800]">Get the app</p>
              <p className="mt-1 text-lg font-bold">Download Flat&amp;Strong</p>
              <StoreBadges tone="dark" className="mt-4" />
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#EBEBEB] bg-[#FAFAFA]">
              <p className="px-4 pb-2 pt-3.5 text-[11px] font-bold uppercase tracking-[1px] text-[#BBBBBB]">Next steps</p>
              {[
                { icon: MdPhoneIphone, text: "Install Flat&Strong from the App Store or Google Play." },
                { icon: MdLogin, text: email ? `Log in with ${email}.` : "Log in with the email or Google account you used here." },
                { icon: MdCheck, text: "Your first workout plan is already there. Lakshya, your AI trainer, will help you along the way." },
              ].map(({ icon: Icon, text }, i) => (
                <div key={text}>
                  {i > 0 && <div className="mx-4 h-px bg-[#F0F0F0]" />}
                  <div className="flex items-center gap-3 px-4 py-3">
                    <span className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-[10px] bg-[#FEF08A]">
                      <Icon size={20} color="#1A1A1A" />
                    </span>
                    <span className="text-sm font-semibold">{text}</span>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-center text-[13px] text-[#AAA]">
              Prefer the web?{" "}
              <Link href="/login" className="font-bold text-[#C77800]">Log in to your account</Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
