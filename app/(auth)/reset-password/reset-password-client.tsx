"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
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

export function ResetPasswordClient() {
  const params = useSearchParams();
  const email = params.get("email") ?? "";
  const token = params.get("token") ?? "";

  const linkValid = !!email && !!token;

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [triedDeepLink, setTriedDeepLink] = useState(false);

  const appDeepLink = useMemo(() => {
    if (!linkValid) return "";
    const qs = new URLSearchParams({ email, token }).toString();
    return `${APP_SCHEME}://auth/reset-password?${qs}`;
  }, [email, token, linkValid]);

  // On mobile, attempt to hand off to the app immediately. App Links should
  // normally intercept the original https click — this is the belt-and-braces
  // path for cases where the user landed in a browser (e.g. in-app browsers
  // that didn't honour the App Link).
  useEffect(() => {
    if (!linkValid || triedDeepLink) return;
    if (!isMobileUserAgent()) return;
    setTriedDeepLink(true);
    window.location.href = appDeepLink;
  }, [linkValid, triedDeepLink, appDeepLink]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 8) {
      toast.error("Password must be at least 8 characters.");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    setSubmitting(true);
    try {
      const apiBase = process.env.NEXT_PUBLIC_FNS_API_URL;
      const res = await fetch(`${apiBase}/Account/resetPassword`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, token, password, confirmPassword }),
      });
      const body = await res.json().catch(() => ({}));
      const succeeded = body?.succeeded ?? body?.Succeeded;
      if (!res.ok || !succeeded) {
        const messages = body?.messages ?? body?.Messages;
        const msg =
          (Array.isArray(messages) ? messages[0] : messages) ||
          "Could not reset password";
        toast.error(msg);
        return;
      }
      toast.success("Password reset successful.");
      setDone(true);
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (!linkValid) {
    return (
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Invalid reset link</CardTitle>
          <CardDescription>
            This link is missing required information or has expired. Request a
            new reset email from the app or the sign-in page.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  if (done) {
    return (
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Password updated</CardTitle>
          <CardDescription>
            You can now sign in with your new password.
          </CardDescription>
        </CardHeader>
        <CardFooter className="flex justify-end">
          <Button render={<a href="/login" />}>
            Go to sign in
          </Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl">Reset your password</CardTitle>
        <CardDescription>
          Resetting password for <strong>{email}</strong>.
          {isMobileUserAgent() && (
            <>
              {" "}If you have the app installed,{" "}
              <a className="underline" href={appDeepLink}>
                open it here
              </a>
              .
            </>
          )}
        </CardDescription>
      </CardHeader>
      <form onSubmit={onSubmit}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="password">New password</Label>
            <Input
              id="password"
              type="password"
              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              disabled={submitting}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirm password</Label>
            <Input
              id="confirmPassword"
              type="password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              minLength={8}
              disabled={submitting}
            />
          </div>
        </CardContent>
        <CardFooter className="flex justify-end">
          <Button type="submit" disabled={submitting}>
            {submitting ? "Resetting…" : "Reset password"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
