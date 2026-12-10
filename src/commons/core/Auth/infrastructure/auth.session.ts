import type { AuthResponse } from "@commons/core/Auth/domain/auth.type";
import { createStore } from "@commons/utils/storage";

export const sessionStore = createStore<AuthResponse.session>(
  "cake-shop.session",
  "local",
);

/** The stored session, or null when there is none or it has expired. */
export function getSession() {
  const session = sessionStore.get();
  if (!session) return null;
  return Date.parse(session.expiresAt) <= Date.now() ? null : session;
}
