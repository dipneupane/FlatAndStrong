/**
 * Centralized i18n types. Message keys and translator types are derived from
 * the same messages used in types/next-intl.d.ts so they stay in sync.
 */
import type { useTranslations } from "next-intl";
import type en from "@/i18n/en.json";

export type AuthTranslator = ReturnType<typeof useTranslations<"Auth">>;
export type NavigationTranslator = ReturnType<typeof useTranslations<"Navigation">>;
export type RoutesTranslator = ReturnType<typeof useTranslations<"Routes">>;
export type PagesContainersTranslator = ReturnType<typeof useTranslations<"Pages.containers">>;
export type PagesContainersTableTranslator = ReturnType<typeof useTranslations<"Pages.containersTable">>;

export type NavigationLabelKey = keyof typeof en.Navigation;
export type RoutesKey = keyof typeof en.Routes;
