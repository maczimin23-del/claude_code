/**
 * Ссылка wa.me с предзаполненным текстом — клиент сам открывает WhatsApp
 * и отправляет готовое сообщение владельцу. Не требует платного
 * WhatsApp Business API и работает без каких-либо интеграций.
 */
export function buildWhatsAppLink(phoneNumber: string, message: string): string | null {
  if (!phoneNumber) return null;
  const digits = phoneNumber.replace(/\D/g, "");
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
