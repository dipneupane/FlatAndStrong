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
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (data: LoginFormData) => {
    setIsSubmitting(true);
    try {
      const result = await signIn("credentials", {
        email: data.email,
        password: data.password,
        redirect: false,
      });

      // Auth.js v5 returns { url } on both success and failure.
      // A failed sign-in url contains ?error= in the search params.
      if (result?.url) {
        const errorParam = new URL(result.url).searchParams.get("error");
        if (errorParam) {
          toast.error("Invalid email or password");
          return;
        }
      }

      const session = await getSession();
      if (session?.accessToken) {
        startTransition(() => {
          router.push("/dashboard");
          router.refresh();
        });
        return;
      }

      toast.error("Something went wrong. Please try again.");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-dvh items-center justify-center p-4">
      <Suspense>
        <LoginErrorToast />
      </Suspense>
      <LoginForm onSubmit={handleSubmit} isPending={isSubmitting || isPending} />
    </div>
  );
}
