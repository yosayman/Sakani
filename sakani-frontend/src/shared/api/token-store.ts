const TOKEN_KEY = "sakani_auth_token";
const USER_KEY = "sakani_auth_user";

/**
 * Reads the persisted JWT bearer token from browser storage safely.
 * @returns The stored JWT string or null when unavailable.
 * @example const token = getStoredToken();
 */
export function getStoredToken(): string | null {
  if (typeof window === "undefined") {
    return null;
  }
  return window.localStorage.getItem(TOKEN_KEY);
}

/**
 * Reads a serialized JSON user object from browser storage safely.
 * @returns Parsed value of type T or null if missing or malformed.
 * @example const user = getStoredUserJson<AuthUser>();
 */
export function getStoredUserJson<T>(): T | null {
  if (typeof window === "undefined") {
    return null;
  }
  const raw = window.localStorage.getItem(USER_KEY);
  if (!raw) {
    return null;
  }
  try {
    return JSON.parse(raw) as T;
  } catch {
    clearStoredAuth();
    return null;
  }
}

/**
 * Persists the JWT token and user payload into localStorage.
 * @param token JWT token string returned by /api/v1/auth/*.
 * @param user User metadata object excluding token.
 * @example saveStoredAuth(response.token, userProfile);
 */
export function saveStoredAuth<T>(token: string, user: T): void {
  if (typeof window === "undefined") {
    return;
  }
  window.localStorage.setItem(TOKEN_KEY, token);
  window.localStorage.setItem(USER_KEY, JSON.stringify(user));
}

/**
 * Removes all persisted authentication entries from localStorage.
 * @example clearStoredAuth();
 */
export function clearStoredAuth(): void {
  if (typeof window === "undefined") {
    return;
  }
  window.localStorage.removeItem(TOKEN_KEY);
  window.localStorage.removeItem(USER_KEY);
}
