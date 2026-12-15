import { Check, ExternalLink, MessageCircle, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { LeadForm } from "@/components/LeadForm";

function formatTenge(n: number): string {
  return new Intl.NumberFormat("ru-RU").format(n);
}

export default function HomePage() {
  const heroWhatsAppLink = buildWhatsAppLink(
    siteConfig.whatsappNumber,
    "Здравствуйте! Интересует сайт с расчётом цены и онлайн-записью для моего бизнеса.",
  );

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-surface)]/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
          <p className="font-display text-lg font-extrabold">{siteConfig.brand}</p>
          <a
            href={heroWhatsAppLink}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 rounded-full bg-[var(--color-accent)] px-4 py-2 text-sm font-semibold text-[var(--color-accent-fg)]"
          >
            <MessageCircle size={15} />
            Написать в WhatsApp
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-[var(--color-ink)] px-4 pt-14 pb-16 text-white">
          <div aria-hidden className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-[var(--color-accent)]/25 blur-3xl" />
          <div className="relative mx-auto max-w-3xl text-center">
            <div className="mx-auto flex w-fit items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white/90 ring-1 ring-white/10">
              <Sparkles size={13} className="text-[var(--color-accent)]" />
              Для бизнеса в Казахстане
            </div>
            <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight sm:text-4xl">
              Сайт, который считает цену клиенту и сам записывает его — пока вы не взяли трубку
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-white/70">
              {siteConfig.tagline}. Делаю для клиник, салонов, автосервисов и других сервисных бизнесов в Казахстане —
              от брифа до рабочей ссылки за пару дней.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a
                href={heroWhatsAppLink}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[var(--color-accent)] px-6 py-3 font-semibold text-[var(--color-accent-fg)] transition-transform hover:scale-[1.03]"
              >
                Написать в WhatsApp
              </a>
              <a
                href={siteConfig.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 rounded-full bg-white/10 px-6 py-3 font-semibold text-white transition-colors hover:bg-white/15"
              >
                Посмотреть живой пример
                <ExternalLink size={15} />
              </a>
            </div>
          </div>
        </section>

        {/* Pain points */}
        <section className="mx-auto max-w-5xl px-4 py-14">
          <h2 className="font-display text-2xl font-bold">Знакомая ситуация?</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {siteConfig.painPoints.map((p) => (
              <div key={p.title} className="rounded-2xl bg-[var(--color-surface)] p-5 ring-1 ring-[var(--color-border)]">
                <p className="font-display font-semibold">{p.title}</p>
                <p className="mt-2 text-sm text-[var(--color-fg-muted)]">{p.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Live demo */}
        <section className="bg-[var(--color-surface-muted)] px-4 py-14">
          <div className="mx-auto max-w-3xl rounded-3xl bg-[var(--color-surface)] p-6 text-center ring-1 ring-[var(--color-border)] sm:p-10">
            <h2 className="font-display text-2xl font-bold">Это не макет — живой рабочий пример</h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[var(--color-fg-muted)]">
              Так выглядит сайт на примере автосервиса: калькулятор, запись на слоты и личный кабинет владельца. Под
              вашу сферу — услуги, цены и тексты меняются, логика та же.
            </p>
            <a
              href={siteConfig.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[var(--color-accent)] px-6 py-3 font-semibold text-[var(--color-accent-fg)] transition-transform hover:scale-[1.03]"
            >
              Открыть живой пример
              <ExternalLink size={15} />
            </a>
          </div>
        </section>

        {/* Features */}
        <section className="mx-auto max-w-5xl px-4 py-14">
          <h2 className="font-display text-2xl font-bold">Что входит</h2>
          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {siteConfig.features.map((f) => (
              <li key={f.title} className="flex items-start gap-3 rounded-2xl bg-[var(--color-surface)] p-4 ring-1 ring-[var(--color-border)]">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent-soft)] text-[var(--color-accent)]">
                  <Check size={14} />
                </span>
                <span>
                  <span className="block text-sm font-semibold">{f.title}</span>
                  <span className="mt-0.5 block text-xs text-[var(--color-fg-muted)]">{f.description}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Pricing */}
        <section className="bg-[var(--color-ink)] px-4 py-14 text-white">
          <div className="mx-auto max-w-md text-center">
            <h2 className="font-display text-2xl font-bold">Стоимость</h2>
            <div className="mt-6 rounded-3xl bg-white/5 p-8 ring-1 ring-white/10">
              <p className="font-display text-4xl font-extrabold">
                {formatTenge(siteConfig.pricing.setupFee)} {siteConfig.pricing.currency}
              </p>
              <p className="mt-1 text-sm text-white/60">разово за разработку и запуск</p>
              <p className="mt-4 font-display text-xl font-bold text-[var(--color-accent)]">
                + {formatTenge(siteConfig.pricing.monthlyFee)} {siteConfig.pricing.currency}/мес
              </p>
              <p className="mt-1 text-sm text-white/60">хостинг, база данных и поддержка</p>
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="mx-auto max-w-5xl px-4 py-14">
          <h2 className="font-display text-2xl font-bold">Как это происходит</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {siteConfig.process.map((step) => (
              <div key={step.step} className="rounded-2xl bg-[var(--color-surface)] p-5 ring-1 ring-[var(--color-border)]">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-accent)] font-display font-bold text-[var(--color-accent-fg)]">
                  {step.step}
                </span>
                <p className="mt-3 font-display font-semibold">{step.title}</p>
                <p className="mt-1 text-sm text-[var(--color-fg-muted)]">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mx-auto max-w-3xl px-4 py-14">
          <h2 className="font-display text-2xl font-bold">Частые вопросы</h2>
          <div className="mt-6 space-y-3">
            {siteConfig.faq.map((item) => (
              <details key={item.question} className="group rounded-2xl bg-[var(--color-surface)] p-4 ring-1 ring-[var(--color-border)]">
                <summary className="cursor-pointer list-none font-semibold marker:content-none">{item.question}</summary>
                <p className="mt-2 text-sm text-[var(--color-fg-muted)]">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Lead form */}
        <section id="contact" className="bg-[var(--color-surface-muted)] px-4 py-14">
          <div className="mx-auto max-w-md">
            <h2 className="text-center font-display text-2xl font-bold">Оставить заявку</h2>
            <p className="mt-2 text-center text-sm text-[var(--color-fg-muted)]">
              Заполните — откроется WhatsApp с готовым сообщением, напишу в течение дня.
            </p>
            <div className="mt-6">
              <LeadForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[var(--color-ink)] px-4 py-8 text-center text-sm text-white/60">
        <p className="font-display font-bold text-white">{siteConfig.brand}</p>
        <p className="mt-1">Казахстан, удалённо · Сайты с расчётом цены и онлайн-записью для бизнеса</p>
        <a href={heroWhatsAppLink} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1.5 font-semibold text-white">
          <MessageCircle size={15} className="text-[var(--color-accent)]" />
          WhatsApp
        </a>
      </footer>
    </>
  );
}
