import { z } from "zod";

export const LoginFormSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .pipe(z.email({ message: "Invalid email" })),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type LoginFormData = z.infer<typeof LoginFormSchema>;

export const loginFormDefaults: LoginFormData = {
  email: "",
  password: "",
};
