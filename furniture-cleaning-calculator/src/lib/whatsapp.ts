import type { Dictionary } from '../i18n/translations'
import type { OrderBreakdown, PricingConfig } from '../types'
import { formatPrice } from './format'
import { getAddOnLabels, getConditionLabel, getFurnitureLabel } from './orderText'

/**
 * Собирает текст заявки на текущем языке интерфейса — используется и для
 * ссылки на WhatsApp, и для копирования в буфер, так что оба способа
 * отправки всегда дают один и тот же текст.
 */
export function buildOrderMessage(
  breakdown: OrderBreakdown,
  config: PricingConfig,
  t: Dictionary,
): string {
  const addOnLabels = getAddOnLabels(breakdown, t)

  const lines = [
    `${t.whatsapp.requestTitle} — ${config.businessName}`,
    '',
    `${t.whatsapp.furnitureLabel}: ${getFurnitureLabel(breakdown, t)}`,
    `${t.whatsapp.conditionLabel}: ${getConditionLabel(breakdown, t)}`,
  ]

  if (addOnLabels.length > 0) {
    lines.push(`${t.whatsapp.addOnsLabel}: ${addOnLabels.join(', ')}`)
  }

  lines.push('', `${t.whatsapp.totalLabel}: ${formatPrice(breakdown.total, config.currency)} ${t.whatsapp.estimateNote}`)

  return lines.join('\n')
}

/** Цифры номера телефона (минимум — код страны + сам номер). */
export function extractPhoneDigits(phoneNumber: string): string {
  return phoneNumber.replace(/\D/g, '')
}

/**
 * Ссылка на чат в WhatsApp с предзаполненным текстом. Возвращает null,
 * если номер в конфиге явно не заменён на реальный (например, остался
 * пустым или слишком коротким) — чтобы не отправлять заявку в никуда.
 */
export function buildWhatsAppLink(phoneNumber: string, message: string): string | null {
  const digits = extractPhoneDigits(phoneNumber)
  if (digits.length < 8) return null
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}
