"use client";

import { useCallback, useEffect, useState } from "react";
import type { CartItem } from "./types";

const STORAGE_KEY = "furniture-cleaning-app:cart";

function readStoredCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CartItem =>
        item && typeof item === "object" && typeof item.cartItemId === "string" && typeof item.furnitureTypeId === "string",
    );
  } catch {
    // Повреждённые данные в localStorage — просто начинаем с пустой корзины.
    return [];
  }
}

function writeStoredCart(items: CartItem[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Сохранить не удалось (приватный режим и т.п.) — не критично для текущей сессии.
  }
}

/** Заменяет сохранённую корзину напрямую — для "повторить заказ" со страницы статуса, вне контекста хука. */
export function replaceStoredCart(items: CartItem[]) {
  writeStoredCart(items);
}

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Корзина читается из localStorage только на клиенте после монтирования,
  // чтобы серверный и первый клиентский рендер совпадали (без гидрационных
  // расхождений). Это намеренная синхронизация с внешним хранилищем при
  // монтировании, а не цепочка рендеров из-за производного состояния.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    setItems(readStoredCart());
    setHydrated(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  useEffect(() => {
    if (hydrated) writeStoredCart(items);
  }, [items, hydrated]);

  const addItem = useCallback((item: CartItem) => {
    setItems((prev) => [...prev, item]);
  }, []);

  const updateItem = useCallback((cartItemId: string, patch: Partial<CartItem>) => {
    setItems((prev) => prev.map((item) => (item.cartItemId === cartItemId ? { ...item, ...patch } : item)));
  }, []);

  const removeItem = useCallback((cartItemId: string) => {
    setItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  return { items, hydrated, addItem, updateItem, removeItem, clearCart };
}
