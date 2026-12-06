/**
 * Форматирует сумму с разделителем тысяч и валютой из конфига.
 * Округляем перед форматированием — breakdown может содержать десятичные
 * значения после умножения на множитель состояния (например, 1.3).
 */
export function formatPrice(value: number, currency: string): string {
  return `${Math.round(value).toLocaleString('ru-RU')} ${currency}`
}
