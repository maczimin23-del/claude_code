"use server";

import { createAdminSession, destroyAdminSession } from "@/lib/session";

export async function loginAdmin(password: string): Promise<{ ok: boolean }> {
  const expected = process.env.OWNER_PASSWORD;
  if (!expected || password !== expected) {
    return { ok: false };
  }
  await createAdminSession();
  return { ok: true };
}

export async function logoutAdmin(): Promise<void> {
  await destroyAdminSession();
}
