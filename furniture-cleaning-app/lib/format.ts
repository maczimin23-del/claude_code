/**
 * Намеренно не использует Intl/toLocaleString: у ru-RU и kk-KZ разные
 * разделители разрядов, из-за чего цена визуально "прыгала" бы при
 * переключении языка. Формат чисел должен быть одинаковым на любом языке.
 */
function formatNumber(value: number): string {
  return Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

export function formatPrice(value: number, currency: string): string {
  return `${formatNumber(value)} ${currency}`;
}

export { formatNumber };
