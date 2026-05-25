import type { AuthResult, AuthUser } from "./types";

const ACCESS_KEY = "alerta_access_token";
const REFRESH_KEY = "alerta_refresh_token";
const USER_KEY = "alerta_user";

function canUseStorage(): boolean {
  return typeof window !== "undefined";
}

export function getAccessToken(): string | null {
  if (!canUseStorage()) return null;
  return localStorage.getItem(ACCESS_KEY);
}

export function getRefreshToken(): string | null {
  if (!canUseStorage()) return null;
  return localStorage.getItem(REFRESH_KEY);
}

export function getStoredUser(): AuthUser | null {
  if (!canUseStorage()) return null;
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export function saveAuth(result: AuthResult): void {
  if (!canUseStorage()) return;
  localStorage.setItem(ACCESS_KEY, result.tokens.accessToken);
  localStorage.setItem(REFRESH_KEY, result.tokens.refreshToken);
  localStorage.setItem(USER_KEY, JSON.stringify(result.user));
}

export function clearAuth(): void {
  if (!canUseStorage()) return;
  localStorage.removeItem(ACCESS_KEY);
  localStorage.removeItem(REFRESH_KEY);
  localStorage.removeItem(USER_KEY);
}
