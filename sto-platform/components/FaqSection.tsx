"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { stoConfig } from "@/config/sto.config";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      <h2 className="font-display text-2xl font-bold">Частые вопросы</h2>
      <div className="mt-5 space-y-2">
        {stoConfig.faq.map((item, index) => {
          const open = openIndex === index;
          return (
            <div key={item.question} className="rounded-2xl bg-[var(--color-surface)] ring-1 ring-[var(--color-border)]">
              <button
                type="button"
                onClick={() => setOpenIndex(open ? null : index)}
                aria-expanded={open}
                className="flex w-full items-center justify-between gap-3 p-4 text-left"
              >
                <span className="font-semibold">{item.question}</span>
                <ChevronDown size={18} className={`shrink-0 text-[var(--color-fg-muted)] transition-transform ${open ? "rotate-180" : ""}`} />
              </button>
              {open && <p className="px-4 pb-4 text-sm text-[var(--color-fg-muted)]">{item.answer}</p>}
            </div>
          );
        })}
      </div>
    </section>
  );
}
