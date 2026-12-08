"use client";

import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { useLocale } from "@/lib/i18n/LocaleContext";
import { pricingConfig } from "@/config/pricing";

export function Header() {
  const { t } = useLocale();

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="relative overflow-hidden rounded-b-[2rem] bg-[var(--color-accent)] px-4 pt-[max(2rem,calc(env(safe-area-inset-top,0px)+1.25rem))] pb-7 text-[var(--color-accent-fg)]"
      style={{ marginTop: "calc(-1 * env(safe-area-inset-top, 0px))" }}
    >
      <div aria-hidden className="pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
      <div className="relative mx-auto flex max-w-md items-start justify-between">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15">
          <Sparkles size={20} />
        </span>
        <LanguageSwitch />
      </div>
      <h1 className="relative mx-auto mt-3 max-w-md font-display text-xl font-bold tracking-tight">{pricingConfig.businessName}</h1>
      <p className="relative mx-auto mt-1 max-w-md text-sm opacity-85">{t.header.subtitle}</p>
    </motion.header>
  );
}
