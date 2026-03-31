"use client";

import { Suspense, useEffect, useTransition } from "react";
import { getSession, signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { useTranslations } from "next-intl";
import { LoginForm } from "./components/login-form";
import type { LoginFormData } from "./components/schema";

function LoginErrorToast() {
  const searchParams = useSearchParams();
  const tErrors = useTranslations("Errors");

  useEffect(() => {
    if (searchParams.get("error") === "SessionExpired") {
      toast.info(tErrors("sessionExpired"));
    }
  }, [searchParams, tErrors]);

  return null;
}

export default function LoginPage() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const tErrors = useTranslations("Errors");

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
          router.push("/");
          router.refresh();
        });
        return;
      }
      if (result && typeof result === "object" && result.error) {
        toast.error(tErrors("invalidCredentials"));
        return;
      }

      toast.error(tErrors("somethingWentWrong"));
    } catch {
      toast.error(tErrors("somethingWentWrong"));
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
