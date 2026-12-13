/**
 * Отправка уведомления о новой заявке владельцу напрямую в WhatsApp через
 * официальный Meta Cloud API (WhatsApp Business Platform).
 *
 * ВАЖНО: это НЕ работает "из коробки" — в отличие от клиентской ссылки
 * wa.me (lib/whatsapp.ts), здесь сообщение отправляет сама система, без
 * участия человека. Для этого Meta требует:
 *   1. Верифицированный Meta Business аккаунт.
 *   2. Номер WhatsApp Business, подключённый к Cloud API (WHATSAPP_PHONE_NUMBER_ID).
 *   3. Системный токен доступа (WHATSAPP_API_TOKEN).
 *   4. Если с момента последнего сообщения владельца боту прошло больше 24
 *      часов — сообщение должно идти как одобренный Meta шаблон
 *      (WHATSAPP_TEMPLATE_NAME), а не произвольный текст: вне 24-часового
 *      окна Cloud API отклоняет свободный текст.
 *
 * Пока эти переменные не заданы — функция просто не делает сетевой запрос и
 * возвращает { ok: false, reason: "not_configured" }, не ломая заявку.
 * Код уже готов — остаётся только пройти верификацию в Meta Business Manager
 * и прописать переменные окружения (см. README).
 */
export async function sendWhatsAppBusinessNotification(
  text: string,
): Promise<{ ok: boolean; reason?: string }> {
  const token = process.env.WHATSAPP_API_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const ownerNumber = process.env.WHATSAPP_OWNER_NUMBER;
  if (!token || !phoneNumberId || !ownerNumber) {
    return { ok: false, reason: "not_configured" };
  }

  const templateName = process.env.WHATSAPP_TEMPLATE_NAME;
  const apiVersion = process.env.WHATSAPP_API_VERSION || "v21.0";
  const url = `https://graph.facebook.com/${apiVersion}/${phoneNumberId}/messages`;

  // Если задан одобренный шаблон — отправляем его (нужно для сообщений вне
  // 24-часового окна последнего входящего от владельца). Параметр шаблона —
  // весь текст заявки одной строкой в первом {{1}}; сам шаблон должен быть
  // заранее создан и одобрен в Meta Business Manager с одной текстовой
  // переменной в теле.
  const body = templateName
    ? {
        messaging_product: "whatsapp",
        to: ownerNumber,
        type: "template",
        template: {
          name: templateName,
          language: { code: process.env.WHATSAPP_TEMPLATE_LANG || "ru" },
          components: [{ type: "body", parameters: [{ type: "text", text }] }],
        },
      }
    : {
        messaging_product: "whatsapp",
        to: ownerNumber,
        type: "text",
        text: { body: text },
      };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
    if (!response.ok) {
      return { ok: false, reason: `whatsapp_api_${response.status}` };
    }
    return { ok: true };
  } catch {
    return { ok: false, reason: "network_error" };
  }
}
