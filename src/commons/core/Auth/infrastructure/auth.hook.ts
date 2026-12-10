"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

import { AuthController } from "@commons/core/Auth/domain/auth.controller";
import type { AuthRequest } from "@commons/core/Auth/domain/auth.type";
import type { User } from "@commons/core/Auth/domain/user.model";
import { getSession, sessionStore } from "./auth.session";

const authController = new AuthController();

export async function signIn(payload: AuthRequest.login) {
  sessionStore.set(await authController.login(payload));
}

export async function signUp(payload: AuthRequest.register) {
  sessionStore.set(await authController.register(payload));
}

export function clearSession() {
  sessionStore.set(null);
}

export function useSession() {
  return useSyncExternalStore(sessionStore.subscribe, getSession, () => null);
}

/** Profile of the signed-in customer, used for the greeting in the header. */
export function useUser() {
  const token = useSession()?.accessToken;
  const [result, setResult] = useState<{ token: string; user: User }>();

  useEffect(() => {
    if (!token) return;
    let active = true;
    authController.getUser(token).then(
      (user) => active && setResult({ token, user }),
      () => {}, // The greeting is optional.
    );
    return () => {
      active = false;
    };
  }, [token]);

  return result && result.token === token ? result.user : null;
}
