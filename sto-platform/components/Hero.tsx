import { Clock, ShieldCheck, Wrench } from "lucide-react";
import { stoConfig } from "@/config/sto.config";

export function Hero() {
  const { business } = stoConfig;
  return (
    <section className="bg-[var(--color-ink)] px-4 pt-10 pb-12 text-white">
      <div className="mx-auto max-w-5xl">
        <h1 className="font-display text-3xl font-bold leading-tight sm:text-4xl">
          Узнайте стоимость ремонта за минуту — без звонков и ожидания
        </h1>
        <p className="mt-3 max-w-xl text-white/70">
          Выберите услуги для своего авто, увидьте честную вилку цены и запишитесь на удобное время. Заявка сразу
          попадает администратору {business.name}.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="#booking"
            className="rounded-full bg-[var(--color-accent)] px-6 py-3 font-semibold text-[var(--color-accent-fg)]"
          >
            Рассчитать и записаться
          </a>
          <a
            href={`tel:${business.phone.replace(/[^\d+]/g, "")}`}
            className="rounded-full bg-white/10 px-6 py-3 font-semibold text-white"
          >
            Позвонить: {business.phone}
          </a>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <HeroStat icon={<ShieldCheck size={18} />} text="Гарантия на работы" />
          <HeroStat icon={<Wrench size={18} />} text="Диагностика перед ремонтом" />
          <HeroStat icon={<Clock size={18} />} text="Точное время записи" />
        </div>
      </div>
    </section>
  );
}

function HeroStat({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-center gap-2.5 rounded-2xl bg-white/5 px-4 py-3 text-sm text-white/90">
      <span className="text-[var(--color-accent)]">{icon}</span>
      {text}
    </div>
  );
}
