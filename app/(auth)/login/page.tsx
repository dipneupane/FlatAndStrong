"use client";

import { Suspense, useEffect, useState, useTransition } from "react";
import { getSession, signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { LoginForm } from "./components/login-form";
import type { LoginFormData } from "./components/schema";

function LoginErrorToast() {
  const searchParams = useSearchParams();

  useEffect(() => {
    if (searchParams.get("error") === "SessionExpired") {
      toast.info("Your session has expired. Please sign in again.");
    }
  }, [searchParams]);

  return null;
}

export default function LoginPage() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleSubmit = async (data: LoginFormData) => {
    try {
      const result = await signIn("credentials", {
        email: data.email,
        password: data.password,
        redirect: false,
      });

      const session = await getSession();
      if (session?.accessToken) {
        startTransition(() => {
          router.push("/dashboard");
          router.refresh();
        });
        return;
      }
      if (result && typeof result === "object" && result.error) {
        toast.error("Invalid email or password");
        return;
      }

      toast.error("Something went wrong. Please try again.");
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="flex min-h-dvh items-center justify-center p-4">
      <Suspense>
        <LoginErrorToast />
      </Suspense>
      <LoginForm onSubmit={handleSubmit} isPending={isPending} />
    </div>
  );
}
