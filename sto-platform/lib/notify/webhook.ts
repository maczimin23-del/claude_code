/**
 * Дополнительный канал: если задан STO_WEBHOOK_URL, каждая заявка
 * отправляется туда как JSON — можно подключить Zapier/Make, свою таблицу
 * или любой другой сервис без изменений в коде платформы.
 */
export async function sendWebhookNotification(payload: Record<string, unknown>): Promise<{ ok: boolean; reason?: string }> {
  const url = process.env.STO_WEBHOOK_URL;
  if (!url) {
    return { ok: false, reason: "not_configured" };
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!response.ok) {
      return { ok: false, reason: `webhook_${response.status}` };
    }
    return { ok: true };
  } catch {
    return { ok: false, reason: "network_error" };
  }
}
