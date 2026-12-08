"use client";

const REQUEST_ID_KEY = "furniture-cleaning-app:pending-request-id";
const LAST_ORDER_KEY = "furniture-cleaning-app:last-order-token";

function randomId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `req_${Date.now()}_${Math.random().toString(36).slice(2)}`;
}

/**
 * Один и тот же clientRequestId переиспользуется, пока оформление заявки
 * не завершится успешно (см. clearPendingClientRequestId) — так повторная
 * отправка формы (двойной клик, обрыв сети и повтор) не создаёт дубль
 * заказа: сервер ищет существующий заказ по этому id, прежде чем создать
 * новый.
 */
export function getOrCreatePendingClientRequestId(): string {
  try {
    const existing = localStorage.getItem(REQUEST_ID_KEY);
    if (existing) return existing;
    const id = randomId();
    localStorage.setItem(REQUEST_ID_KEY, id);
    return id;
  } catch {
    return randomId();
  }
}

export function clearPendingClientRequestId() {
  try {
    localStorage.removeItem(REQUEST_ID_KEY);
  } catch {
    // не критично
  }
}

export function rememberLastOrderToken(token: string) {
  try {
    localStorage.setItem(LAST_ORDER_KEY, token);
  } catch {
    // не критично
  }
}

export function readLastOrderToken(): string | null {
  try {
    return localStorage.getItem(LAST_ORDER_KEY);
  } catch {
    return null;
  }
}

export function forgetLastOrderToken() {
  try {
    localStorage.removeItem(LAST_ORDER_KEY);
  } catch {
    // не критично
  }
}
