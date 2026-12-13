export function formatPrice(amount: number, currency: string): string {
  return `${new Intl.NumberFormat("ru-RU").format(amount)} ${currency}`;
}

export function formatPriceRange(min: number, max: number, currency: string): string {
  if (min === max) return formatPrice(min, currency);
  return `${new Intl.NumberFormat("ru-RU").format(min)}–${formatPrice(max, currency)}`;
}
