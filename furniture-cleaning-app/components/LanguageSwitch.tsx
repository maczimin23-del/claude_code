"use client";

import { motion } from "motion/react";
import { locales, localeLabels } from "@/lib/i18n/translations";
import { useLocale } from "@/lib/i18n/LocaleContext";

export function LanguageSwitch() {
  const { locale, setLocale } = useLocale();

  return (
    <div className="relative flex items-center gap-0.5 rounded-full bg-white/15 p-0.5 text-xs font-semibold">
      {locales.map((option) => {
        const active = option === locale;
        return (
          <button
            key={option}
            type="button"
            onClick={() => setLocale(option)}
            className="relative px-3 py-1.5 text-white/80 transition-colors"
            aria-pressed={active}
          >
            {active && (
              <motion.span
                layoutId="locale-pill"
                className="absolute inset-0 rounded-full bg-white"
                transition={{ type: "spring", stiffness: 500, damping: 35 }}
              />
            )}
            <span className={`relative ${active ? "text-[var(--color-accent)]" : ""}`}>{localeLabels[option]}</span>
          </button>
        );
      })}
    </div>
  );
}
