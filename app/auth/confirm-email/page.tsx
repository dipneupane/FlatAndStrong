import { Suspense } from "react";
import { ConfirmEmailClient } from "./confirm-email-client";

export const dynamic = "force-dynamic";

// Canonical landing for the email-confirmation link
// (https://flatandstrong.com/auth/confirm-email?email=&token=) — matches the
// backend link, the mobile App Link intent filter, and the AASA paths.
export default function AuthConfirmEmailPage() {
  return (
    <div className="flex min-h-dvh items-center justify-center p-4">
      <Suspense
        fallback={<div className="text-sm text-muted-foreground">Loading…</div>}
      >
        <ConfirmEmailClient />
      </Suspense>
    </div>
  );
}
