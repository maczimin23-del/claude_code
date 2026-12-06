import { AnimatePresence, motion } from 'framer-motion'
import { Check, Copy, MessageCircle } from 'lucide-react'
import { useState } from 'react'
import { useLocale } from '../i18n/LocaleContext'
import { copyToClipboard } from '../lib/clipboard'
import { buildOrderMessage, buildWhatsAppLink } from '../lib/whatsapp'
import type { OrderBreakdown, PricingConfig } from '../types'

interface RequestActionsProps {
  breakdown: OrderBreakdown
  config: PricingConfig
}

/**
 * Основной сценарий — реальная ссылка на WhatsApp (<a href="wa.me/...">,
 * а не JS-попап: так deep link надёжно подхватывается мобильным браузером).
 * Копирование в буфер — запасной путь на случай, если у клиента нет
 * WhatsApp или ссылка не открылась.
 */
export function RequestActions({ breakdown, config }: RequestActionsProps) {
  const { t } = useLocale()
  const [copied, setCopied] = useState(false)

  const message = buildOrderMessage(breakdown, config, t)
  const whatsappLink = buildWhatsAppLink(config.whatsappNumber, message)

  async function handleCopy() {
    const ok = await copyToClipboard(message)
    if (ok) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="flex items-center gap-2 px-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
      {whatsappLink ? (
        <motion.a
          whileTap={{ scale: 0.97 }}
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-emerald-600 py-3 text-sm font-semibold text-white shadow-sm shadow-emerald-900/10 transition-colors hover:bg-emerald-500 active:bg-emerald-700"
        >
          <MessageCircle size={18} />
          {t.cta.sendWhatsApp}
        </motion.a>
      ) : (
        <p className="flex-1 rounded-2xl border border-dashed border-amber-300 bg-amber-50 px-3 py-3 text-center text-xs text-amber-700">
          {t.cta.missingNumber}
        </p>
      )}

      <motion.button
        type="button"
        whileTap={{ scale: 0.9 }}
        onClick={handleCopy}
        aria-label={t.cta.copyText}
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200 active:bg-slate-300"
      >
        <AnimatePresence mode="wait" initial={false}>
          {copied ? (
            <motion.span
              key="check"
              initial={{ scale: 0, rotate: -45 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0 }}
              transition={{ type: 'spring', stiffness: 500, damping: 25 }}
            >
              <Check size={18} className="text-emerald-600" />
            </motion.span>
          ) : (
            <motion.span
              key="copy"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              transition={{ type: 'spring', stiffness: 500, damping: 25 }}
            >
              <Copy size={18} />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      <span className="sr-only" role="status" aria-live="polite">
        {copied ? t.cta.copied : ''}
      </span>
    </div>
  )
}
