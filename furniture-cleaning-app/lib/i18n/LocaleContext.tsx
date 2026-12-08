"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { locales, translations, type Locale } from "./translations";

const STORAGE_KEY = "furniture-cleaning-app:locale";

function readStoredLocale(): Locale | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return locales.includes(stored as Locale) ? (stored as Locale) : null;
  } catch {
    // localStorage недоступен (приватный режим, отключённые куки и т.п.) —
    // просто откатываемся на дефолтный язык, приложение не должно падать.
    return null;
  }
}

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (typeof translations)[Locale];
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => readStoredLocale() ?? "ru");

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Сохранить выбор языка не удалось — не критично, просто не переживёт перезагрузку.
    }
  };

  const value = useMemo<LocaleContextValue>(() => ({ locale, setLocale, t: translations[locale] }), [locale]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale должен использоваться внутри <LocaleProvider>");
  }
  return context;
}
