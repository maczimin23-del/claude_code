"use client";

import { motion } from "motion/react";
import { Clock, ShieldCheck, Sparkles, Star, Wrench } from "lucide-react";
import { stoConfig } from "@/config/sto.config";

export function Hero() {
  const { business, trust } = stoConfig;

  return (
    <section className="relative overflow-hidden bg-[var(--color-ink)] px-4 pt-12 pb-14 text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[var(--color-accent)]/25 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -left-16 h-72 w-72 rounded-full bg-[var(--color-accent)]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex w-fit items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/90 ring-1 ring-white/10"
        >
          <Sparkles size={13} className="text-[var(--color-accent)]" />
          Онлайн-расчёт за минуту · ИИ-помощник отвечает мгновенно
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl"
        >
          Узнайте стоимость ремонта за минуту —{" "}
          <span className="bg-gradient-to-r from-[var(--color-accent)] to-amber-300 bg-clip-text text-transparent">
            без звонков и ожидания
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.16 }}
          className="mt-3 max-w-xl text-white/70"
        >
          Выберите услуги для своего авто, увидьте честную вилку цены и запишитесь на удобное время. Заявка сразу
          попадает администратору {business.name}.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.24 }}
          className="mt-6 flex flex-wrap gap-3"
        >
          <a
            href="#booking"
            className="rounded-full bg-[var(--color-accent)] px-6 py-3 font-semibold text-[var(--color-accent-fg)] transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            Рассчитать и записаться
          </a>
          <a
            href={`tel:${business.phone.replace(/[^\d+]/g, "")}`}
            className="rounded-full bg-white/10 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/15"
          >
            Позвонить: {business.phone}
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.32 }}
          className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/70"
        >
          {trust.mapsRating && (
            <span className="flex items-center gap-1.5 font-semibold text-white">
              <Star size={15} className="fill-[var(--color-accent)] text-[var(--color-accent)]" />
              {trust.mapsRating} рейтинг на 2ГИС
            </span>
          )}
          <span>{trust.yearsExperience} лет на рынке</span>
          <span>{trust.mastersCount} мастеров в штате</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.4 }}
          className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3"
        >
          <HeroStat icon={<ShieldCheck size={18} />} text="Гарантия на работы" />
          <HeroStat icon={<Wrench size={18} />} text="Диагностика перед ремонтом" />
          <HeroStat icon={<Clock size={18} />} text="Точное время записи" />
        </motion.div>
      </div>
    </section>
  );
}

function HeroStat({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-center gap-2.5 rounded-2xl bg-white/5 px-4 py-3 text-sm text-white/90 ring-1 ring-white/5">
      <span className="text-[var(--color-accent)]">{icon}</span>
      {text}
    </div>
  );
}
