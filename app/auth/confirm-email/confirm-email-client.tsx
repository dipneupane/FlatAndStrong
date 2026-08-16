"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const APP_SCHEME = "fnsmobile";

function isMobileUserAgent(): boolean {
  if (typeof navigator === "undefined") return false;
  return /android|iphone|ipad|ipod/i.test(navigator.userAgent);
}

type Status = "loading" | "success" | "failed" | "invalid";

export function ConfirmEmailClient() {
  const params = useSearchParams();
  const email = params.get("email") ?? "";
  const token = params.get("token") ?? "";
  const linkValid = !!email && !!token;

  const [status, setStatus] = useState<Status>(linkValid ? "loading" : "invalid");
  const [triedDeepLink, setTriedDeepLink] = useState(false);
  const ran = useRef(false);

  const appDeepLink = useMemo(() => {
    if (!linkValid) return "";
    const qs = new URLSearchParams({ email, token }).toString();
    return `${APP_SCHEME}://auth/confirm-email?${qs}`;
  }, [email, token, linkValid]);

  // On mobile, hand off to the app immediately (belt-and-braces if the App Link
  // didn't intercept the original https click).
  useEffect(() => {
    if (!linkValid || triedDeepLink || !isMobileUserAgent()) return;
    setTriedDeepLink(true);
    window.location.href = appDeepLink;
  }, [linkValid, triedDeepLink, appDeepLink]);

  // Confirm via API (browser fallback for users without the app).
  useEffect(() => {
    if (!linkValid || ran.current) return;
    ran.current = true;
    (async () => {
      try {
        const apiBase = process.env.NEXT_PUBLIC_FNS_API_URL;
        const res = await fetch(`${apiBase}/Account/ConfirmEmail`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, token }),
        });
        const body = await res.json().catch(() => ({}));
        const succeeded = body?.succeeded ?? body?.Succeeded ?? res.ok;
        setStatus(succeeded ? "success" : "failed");
      } catch {
        setStatus("failed");
      }
    })();
  }, [linkValid, email, token]);

  if (status === "loading") {
    return (
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Confirming your email…</CardTitle>
          <CardDescription>Just a moment.</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  const ok = status === "success";
  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>{ok ? "Email confirmed" : "Confirmation failed"}</CardTitle>
        <CardDescription>
          {ok
            ? "Your email address has been verified. You're all set."
            : status === "invalid"
              ? "This confirmation link is missing required information."
              : "This confirmation link is invalid or has expired. Please request a new one from the app."}
        </CardDescription>
      </CardHeader>
      <CardFooter className="flex justify-end">
        <Button render={<a href="/login" />}>Go to sign in</Button>
      </CardFooter>
    </Card>
  );
}
