/**
 * Type augmentation for next-intl (https://next-intl.dev/docs/workflows/typescript).
 * Ensures useTranslations(namespace) and t(key) are type-safe against messages.
 */
import type defaultMessages from "@/i18n/en.json";

declare module "next-intl" {
  interface AppConfig {
    Locale: "en" | "cn";
    Messages: typeof defaultMessages;
  }
}
