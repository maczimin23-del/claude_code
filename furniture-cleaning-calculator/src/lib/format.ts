/**
 * Разделяет тысячи пробелом — это формат, в котором в Казахстане пишут
 * суммы в обоих языках интерфейса, поэтому он не зависит от locale:
 * цена не должна визуально "прыгать" (например, с пробела на запятую)
 * только из-за переключения языка в UI.
 */
function formatNumber(value: number): string {
  return Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
}

/** Форматирует сумму с разделителем тысяч и валютой из конфига. */
export function formatPrice(value: number, currency: string): string {
  return `${formatNumber(value)} ${currency}`
}

export { formatNumber }
