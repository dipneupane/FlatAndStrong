import { Suspense } from "react";
import { ResetPasswordClient } from "../../(auth)/reset-password/reset-password-client";

export const dynamic = "force-dynamic";

// Canonical landing for the reset-password email link
// (https://flatandstrong.com/auth/reset-password?email=&token=) — matches the
// backend link, the mobile App Link intent filter, and the AASA paths.
export default function AuthResetPasswordPage() {
  return (
    <div className="flex min-h-dvh items-center justify-center p-4">
      <Suspense
        fallback={<div className="text-sm text-muted-foreground">Loading…</div>}
      >
        <ResetPasswordClient />
      </Suspense>
    </div>
  );
}
