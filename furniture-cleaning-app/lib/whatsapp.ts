import { formatPrice } from "./format";
import type { Dictionary } from "./i18n/translations";
import { getAddOnLabels, getConditionLabel, getFurnitureLabel } from "./orderText";
import type { CartBreakdown, PricingConfig } from "./types";

/**
 * Собирает текст заявки на текущем языке интерфейса — используется и для
 * ссылки на WhatsApp (резервный способ связаться с мастером), и для
 * копирования в буфер на странице статуса заявки.
 */
export function buildOrderMessage(
  breakdown: CartBreakdown,
  config: PricingConfig,
  t: Dictionary,
  orderUrl?: string,
): string {
  const lines = [`${t.status.pageTitle} — ${config.businessName}`, ""];

  for (const item of breakdown.items) {
    const addOnLabels = getAddOnLabels(item, t);
    lines.push(`• ${getFurnitureLabel(item, t)} — ${getConditionLabel(item, t)}`);
    if (addOnLabels.length > 0) {
      lines.push(`  + ${addOnLabels.join(", ")}`);
    }
  }

  lines.push("", `${t.status.estimateLabel}: ${formatPrice(breakdown.total, config.currency)} (${t.status.estimateNote})`);

  if (orderUrl) {
    lines.push("", orderUrl);
  }

  return lines.join("\n");
}

/** Цифры номера телефона (минимум — код страны + сам номер). */
export function extractPhoneDigits(phoneNumber: string): string {
  return phoneNumber.replace(/\D/g, "");
}

/**
 * Ссылка на чат в WhatsApp с предзаполненным текстом. Возвращает null,
 * если номер в конфиге явно не заменён на реальный (например, остался
 * пустым или слишком коротким) — чтобы не отправлять заявку в никуда.
 */
export function buildWhatsAppLink(phoneNumber: string, message: string): string | null {
  const digits = extractPhoneDigits(phoneNumber);
  if (digits.length < 8) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
