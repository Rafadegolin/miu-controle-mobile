/**
 * storage.ts — helpers de persistência com AsyncStorage.
 *
 * Centraliza as chaves de armazenamento e encapsula o acesso ao token
 * de autenticação para ser usado pelo cliente HTTP.
 */

import AsyncStorage from "@react-native-async-storage/async-storage";

const KEYS = {
  accessToken: "@miu:access_token",
  refreshToken: "@miu:refresh_token",
  user: "@miu:user",
} as const;

// ─── Token de acesso ──────────────────────────────────────────────────────────

export async function storeToken(token: string): Promise<void> {
  await AsyncStorage.setItem(KEYS.accessToken, token);
}

export async function getToken(): Promise<string | null> {
  return AsyncStorage.getItem(KEYS.accessToken);
}

export async function removeToken(): Promise<void> {
  await AsyncStorage.removeItem(KEYS.accessToken);
}

// ─── Token de refresh ─────────────────────────────────────────────────────────

export async function storeRefreshToken(token: string): Promise<void> {
  await AsyncStorage.setItem(KEYS.refreshToken, token);
}

export async function getRefreshToken(): Promise<string | null> {
  return AsyncStorage.getItem(KEYS.refreshToken);
}

// ─── Usuário em cache ─────────────────────────────────────────────────────────

export async function storeUser(user: object): Promise<void> {
  await AsyncStorage.setItem(KEYS.user, JSON.stringify(user));
}

export async function getUser<T>(): Promise<T | null> {
  const raw = await AsyncStorage.getItem(KEYS.user);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

// ─── Limpar sessão completa ───────────────────────────────────────────────────

export async function clearSession(): Promise<void> {
  await AsyncStorage.multiRemove([
    KEYS.accessToken,
    KEYS.refreshToken,
    KEYS.user,
  ]);
}
