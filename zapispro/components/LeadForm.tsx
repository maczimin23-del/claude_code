"use client";

import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { siteConfig } from "@/config/site.config";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function LeadForm() {
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [phone, setPhone] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const lines = [
      "Здравствуйте! Хочу сайт с расчётом цены и онлайн-записью.",
      name.trim() && `Имя: ${name.trim()}`,
      business.trim() && `Сфера бизнеса: ${business.trim()}`,
      phone.trim() && `Телефон для связи: ${phone.trim()}`,
    ].filter(Boolean);
    const link = buildWhatsAppLink(siteConfig.whatsappNumber, lines.join("\n"));
    window.open(link, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 rounded-3xl bg-[var(--color-surface)] p-5 ring-1 ring-[var(--color-border)]">
      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold">Ваше имя</span>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Как к вам обращаться"
          className="w-full rounded-xl bg-[var(--color-surface-muted)] p-3 text-sm outline-none ring-1 ring-[var(--color-border)] focus:ring-2 focus:ring-[var(--color-accent)]"
        />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold">Сфера бизнеса</span>
        <input
          type="text"
          value={business}
          onChange={(e) => setBusiness(e.target.value)}
          placeholder="Стоматология, салон, автосервис…"
          className="w-full rounded-xl bg-[var(--color-surface-muted)] p-3 text-sm outline-none ring-1 ring-[var(--color-border)] focus:ring-2 focus:ring-[var(--color-accent)]"
        />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold">Телефон для связи</span>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+7 7__ ___ __ __"
          className="w-full rounded-xl bg-[var(--color-surface-muted)] p-3 text-sm outline-none ring-1 ring-[var(--color-border)] focus:ring-2 focus:ring-[var(--color-accent)]"
        />
      </label>
      <button
        type="submit"
        className="mt-1 flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--color-accent)] px-5 py-3.5 font-semibold text-[var(--color-accent-fg)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
      >
        <Send size={16} />
        Написать в WhatsApp
      </button>
      <p className="text-center text-xs text-[var(--color-fg-muted)]">
        Откроется WhatsApp с готовым сообщением — просто нажмите «Отправить».
      </p>
    </form>
  );
}
