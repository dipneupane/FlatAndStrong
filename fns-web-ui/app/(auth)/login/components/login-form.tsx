"use client";

import { Controller, FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldContent,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import {
  getLoginFormSchema,
  loginFormDefaults,
  type LoginFormData,
} from "./schema";

const EMAIL_FIELD_ID = "login-email";
const PASSWORD_FIELD_ID = "login-password";
const EMAIL_ERROR_ID = "login-email-error";
const PASSWORD_ERROR_ID = "login-password-error";

export function LoginForm({
  onSubmit,
  isPending = false,
}: Readonly<{
  onSubmit: (data: LoginFormData) => Promise<void>;
  isPending?: boolean;
}>) {
  const tAuth = useTranslations("Auth");
  const methods = useForm<LoginFormData>({
    resolver: zodResolver(getLoginFormSchema(tAuth)),
    defaultValues: loginFormDefaults,
    mode: "onSubmit",
  });
  const { control, formState: { errors }, handleSubmit } = methods;

  return (
    <FormProvider {...methods}>
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <CardTitle className="text-2xl text-balance">
            {tAuth("welcomeBack")}
          </CardTitle>
          <CardDescription>
            {tAuth("loginDescription")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)}>
            <FieldGroup>
              <Field data-invalid={!!errors.email}>
                <FieldLabel htmlFor={EMAIL_FIELD_ID}>{tAuth("email")}</FieldLabel>
                <FieldContent>
                  <Controller
                    name="email"
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        id={EMAIL_FIELD_ID}
                        type="email"
                        autoComplete="email"
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? EMAIL_ERROR_ID : undefined}
                      />
                    )}
                  />
                  {errors.email ? (
                    <FieldError id={EMAIL_ERROR_ID} errors={[errors.email]} />
                  ) : null}
                </FieldContent>
              </Field>

              <Field data-invalid={!!errors.password}>
                <FieldLabel htmlFor={PASSWORD_FIELD_ID}>{tAuth("password")}</FieldLabel>
                <FieldContent>
                  <Controller
                    name="password"
                    control={control}
                    render={({ field }) => (
                      <Input
                        {...field}
                        id={PASSWORD_FIELD_ID}
                        type="password"
                        autoComplete="current-password"
                        aria-invalid={!!errors.password}
                        aria-describedby={errors.password ? PASSWORD_ERROR_ID : undefined}
                      />
                    )}
                  />
                  {errors.password ? (
                    <FieldError id={PASSWORD_ERROR_ID} errors={[errors.password]} />
                  ) : null}
                </FieldContent>
              </Field>

              <Button type="submit" disabled={isPending}>
                {isPending ? tAuth("signingIn") : tAuth("signIn")}
              </Button>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </FormProvider>
  );
}
