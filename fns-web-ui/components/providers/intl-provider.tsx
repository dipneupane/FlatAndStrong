"use client";

import { useEffect, useRef } from "react";
import { NextIntlClientProvider } from "next-intl";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setLocale, type Locale } from "@/store/slices/settings";

import enMessages from "@/i18n/en.json";
import cnMessages from "@/i18n/cn.json";
import { SYSTEM_TIMEZONE } from "@/lib/constants/timezones";

const LOCALE_STORAGE_KEY = "ebs-locale";

function isLocale(value: string | null | undefined): value is Locale {
  return value === "en" || value === "cn";
}

export function IntlProvider({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();
  const locale = useAppSelector((state) => state.settings.locale);
  const isInitialized = useRef(false);

  useEffect(() => {
    if (isInitialized.current) return;
    isInitialized.current = true;

    const stored = localStorage.getItem(LOCALE_STORAGE_KEY);
    if (isLocale(stored) && stored !== locale) {
      dispatch(setLocale(stored));
    } else if (!stored) {
      localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    }
  }, [dispatch, locale]);

  useEffect(() => {
    document.documentElement.lang = locale;
    localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  }, [locale]);

  const messages = locale === "cn" ? cnMessages : enMessages;

  return (
    <NextIntlClientProvider
      key={locale}
      locale={locale}
      timeZone={SYSTEM_TIMEZONE}
      messages={messages}
    >
      {children}
    </NextIntlClientProvider>
  );
}
