"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { AuthResponse, AuthUser } from "@/features/identity/types/auth.types";
import { setUnauthorizedHandler } from "@/shared/api/api-client";
import {
  clearStoredAuth,
  getStoredToken,
  getStoredUserJson,
  saveStoredAuth,
} from "@/shared/api/token-store";

interface AuthSnapshot {
  token: string | null;
  user: AuthUser | null;
  isHydrated: boolean;
}

export interface AuthContextValue extends AuthSnapshot {
  isAuthenticated: boolean;
  setSession: (auth: AuthResponse) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

const SERVER_SNAPSHOT: AuthSnapshot = {
  token: null,
  user: null,
  isHydrated: false,
};

const listeners = new Set<() => void>();
let cachedToken: string | null | undefined;
let cachedUserSerialized: string | null | undefined;
let cachedSnapshot: AuthSnapshot = { token: null, user: null, isHydrated: true };

function emitAuthChange(): void {
  cachedToken = undefined;
  cachedUserSerialized = undefined;
  listeners.forEach((listener) => listener());
}

function subscribeAuth(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = () => emitAuthChange();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getClientSnapshot(): AuthSnapshot {
  const token = getStoredToken();
  const userRaw = window.localStorage.getItem("sakani_auth_user");
  if (token === cachedToken && userRaw === cachedUserSerialized) {
    return cachedSnapshot;
  }
  const user = token ? getStoredUserJson<AuthUser>() : null;
  cachedToken = token;
  cachedUserSerialized = userRaw;
  cachedSnapshot = {
    token: user ? token : null,
    user,
    isHydrated: true,
  };
  return cachedSnapshot;
}

function getServerSnapshot(): AuthSnapshot {
  return SERVER_SNAPSHOT;
}

/**
 * Provides SSR-safe authentication state hydrated from localStorage without hydration mismatches.
 * @param props Root children elements.
 * @returns AuthContext provider element.
 * @example <AuthProvider>{children}</AuthProvider>
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const snapshot = useSyncExternalStore(
    subscribeAuth,
    getClientSnapshot,
    getServerSnapshot
  );

  const setSession = useCallback((auth: AuthResponse) => {
    const { token, ...user } = auth;
    saveStoredAuth(token, user);
    emitAuthChange();
  }, []);

  const logout = useCallback(() => {
    clearStoredAuth();
    emitAuthChange();
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(logout);
    return () => setUnauthorizedHandler(null);
  }, [logout]);

  const value = useMemo<AuthContextValue>(
    () => ({
      ...snapshot,
      isAuthenticated: Boolean(snapshot.token && snapshot.user),
      setSession,
      logout,
    }),
    [snapshot, setSession, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
