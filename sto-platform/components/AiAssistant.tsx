"use client";

import { AnimatePresence, motion } from "motion/react";
import { Sparkles, X, Send, Plus } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { stoConfig } from "@/config/sto.config";
import { getAssistantReply, type AssistantMatch } from "@/lib/assistant";
import { trackEvent } from "@/lib/actions/analytics";
import { formatPriceRange } from "@/lib/format";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  matches?: AssistantMatch[];
}

const QUICK_PROMPTS = ["Скрипят тормоза", "Машина не заводится", "Стучит подвеска", "Пора на плановое ТО"];

let messageSeq = 0;
function nextId() {
  messageSeq += 1;
  return `m${messageSeq}`;
}

export function AiAssistant() {
  const [open, setOpen] = useState(false);
  const [usedOnce, setUsedOnce] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: nextId(),
      role: "assistant",
      text: "Здравствуйте! Опишите, что беспокоит в машине — подберу услуги и примерную цену. Или выберите один из вариантов ниже.",
    },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  function scrollToBottom() {
    requestAnimationFrame(() => {
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
    });
  }

  function ask(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;
    if (!usedOnce) {
      setUsedOnce(true);
      void trackEvent("ai_assistant_used");
    }
    setMessages((prev) => [...prev, { id: nextId(), role: "user", text: trimmed }]);
    setInput("");
    setThinking(true);
    scrollToBottom();

    window.setTimeout(() => {
      const reply = getAssistantReply(trimmed, stoConfig);
      setMessages((prev) => [
        ...prev,
        { id: nextId(), role: "assistant", text: reply.text, matches: reply.matches },
      ]);
      setThinking(false);
      scrollToBottom();
    }, 450);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    ask(input);
  }

  function addToCalculator(matches: AssistantMatch[]) {
    const serviceIds = matches.map((m) => m.service.id);
    window.dispatchEvent(new CustomEvent("sto:add-services", { detail: { serviceIds } }));
    setOpen(false);
    window.setTimeout(() => {
      document.getElementById("booking")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
  }

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 340, damping: 30 }}
            className="fixed bottom-20 right-3 left-3 z-50 flex max-h-[70vh] flex-col overflow-hidden rounded-3xl bg-[var(--color-surface)] shadow-2xl ring-1 ring-[var(--color-border)] sm:left-auto sm:right-5 sm:w-96"
          >
            <div className="flex items-center justify-between gap-2 border-b border-[var(--color-border)] bg-[var(--color-ink)] px-4 py-3 text-white">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-accent)]/20 text-[var(--color-accent)]">
                  <Sparkles size={16} />
                </span>
                <div>
                  <p className="font-display text-sm font-bold">ИИ-помощник</p>
                  <p className="text-[11px] text-white/60">Подскажет услугу и цену</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-7 w-7 items-center justify-center rounded-full text-white/70 hover:bg-white/10"
                aria-label="Закрыть"
              >
                <X size={16} />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((m) => (
                <div key={m.id} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm ${
                      m.role === "user"
                        ? "bg-[var(--color-accent)] text-[var(--color-accent-fg)]"
                        : "bg-[var(--color-surface-muted)] text-[var(--color-fg)]"
                    }`}
                  >
                    <p>{m.text}</p>
                    {m.matches && m.matches.length > 0 && (
                      <div className="mt-2.5 space-y-1.5">
                        {m.matches.map((match) => (
                          <div
                            key={match.service.id}
                            className="rounded-xl bg-[var(--color-surface)] p-2.5 text-xs ring-1 ring-[var(--color-border)]"
                          >
                            <p className="font-semibold text-[var(--color-fg)]">{match.service.label}</p>
                            <p className="mt-0.5 text-[var(--color-fg-muted)]">
                              {formatPriceRange(match.service.priceMin, match.service.priceMax, stoConfig.business.currency)}
                            </p>
                          </div>
                        ))}
                        <button
                          type="button"
                          onClick={() => addToCalculator(m.matches!)}
                          className="mt-1 flex w-full items-center justify-center gap-1.5 rounded-xl bg-[var(--color-accent)] px-3 py-2 text-xs font-semibold text-[var(--color-accent-fg)]"
                        >
                          <Plus size={13} />
                          Добавить в расчёт и перейти к записи
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {thinking && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-1 rounded-2xl bg-[var(--color-surface-muted)] px-3.5 py-2.5">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--color-fg-muted)] [animation-delay:-0.2s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--color-fg-muted)]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--color-fg-muted)] [animation-delay:0.2s]" />
                  </div>
                </div>
              )}

              {messages.length === 1 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => ask(prompt)}
                      className="rounded-full bg-[var(--color-accent-soft)] px-3 py-1.5 text-xs font-semibold text-[var(--color-accent)]"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-[var(--color-border)] p-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Опишите, что беспокоит в машине…"
                className="min-w-0 flex-1 rounded-full bg-[var(--color-surface-muted)] px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[var(--color-accent)]"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)] text-[var(--color-accent-fg)] disabled:opacity-50"
                aria-label="Отправить"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.3 }}
        whileTap={{ scale: 0.92 }}
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-accent)] text-[var(--color-accent-fg)] shadow-lg"
        aria-label="Открыть ИИ-помощника"
      >
        {!open && (
          <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[var(--color-accent)] opacity-40" />
        )}
        {open ? <X size={22} /> : <Sparkles size={22} />}
      </motion.button>
    </>
  );
}
