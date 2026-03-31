import type { AuthTranslator } from "@/types/i18n";
import { z } from "zod";

const BaseLoginFormSchema = z.object({
  email: z.string().min(1).pipe(z.email()),
  password: z.string().min(6),
});

export type LoginFormData = z.infer<typeof BaseLoginFormSchema>;

export const loginFormDefaults: LoginFormData = {
  email: "",
  password: "",
};

export function getLoginFormSchema(tAuth: AuthTranslator) {
  return BaseLoginFormSchema.extend({
    email: z
      .string()
      .min(1, tAuth("validation.emailRequired"))
      .pipe(z.email({ message: tAuth("validation.invalidEmail") })),
    password: z.string().min(6, tAuth("validation.passwordMin")),
  });
}
