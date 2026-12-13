/**
 * Отправляет текст заявки в Telegram-чат владельца через Bot API.
 * Это основной бесплатный канал мгновенного уведомления — не требует
 * ничего, кроме бота от @BotFather и его chat_id (см. .env.example).
 *
 * Намеренно best-effort: отсутствие токена или сбой сети не должны
 * ломать отправку заявки клиентом — у него есть WhatsApp-кнопка как
 * гарантированный запасной канал.
 */
export async function sendTelegramNotification(text: string): Promise<{ ok: boolean; reason?: string }> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    return { ok: false, reason: "not_configured" };
  }

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "Markdown",
      }),
    });
    if (!response.ok) {
      return { ok: false, reason: `telegram_${response.status}` };
    }
    return { ok: true };
  } catch {
    return { ok: false, reason: "network_error" };
  }
}
