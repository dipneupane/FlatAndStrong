import { Suspense } from "react";
import { ResetPasswordClient } from "./reset-password-client";

export const dynamic = "force-dynamic";

export default function ResetPasswordPage() {
  return (
    <div className="flex min-h-dvh items-center justify-center p-4">
      <Suspense
        fallback={
          <div className="text-sm text-muted-foreground">Loading…</div>
        }
      >
        <ResetPasswordClient />
      </Suspense>
    </div>
  );
}
