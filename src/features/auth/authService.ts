/**
 * authService.ts — chamadas de API relacionadas à autenticação.
 *
 * Cada função representa um endpoint do backend. A camada de
 * apresentação (hooks) não deve conhecer URLs ou estruturas de payload.
 */

import { apiFetch } from "../../lib/api";
import { storeToken, storeRefreshToken, storeUser } from "../../lib/storage";

// ─── Tipos de resposta do backend ─────────────────────────────────────────────

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  avatarUrl?: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken?: string;
  user: AuthUser;
}

// ─── Login ────────────────────────────────────────────────────────────────────

export interface LoginPayload {
  email: string;
  password: string;
}

export async function loginApi(payload: LoginPayload): Promise<AuthResponse> {
  const response = await apiFetch<AuthResponse>("/auth/login", {
    method: "POST",
    body: payload,
    public: true,
  });

  // Persiste tokens e dados do usuário localmente
  await storeToken(response.accessToken);
  if (response.refreshToken) {
    await storeRefreshToken(response.refreshToken);
  }
  await storeUser(response.user);

  return response;
}

// ─── Registro ─────────────────────────────────────────────────────────────────

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export async function registerApi(
  payload: RegisterPayload,
): Promise<AuthResponse> {
  const response = await apiFetch<AuthResponse>("/auth/register", {
    method: "POST",
    body: payload,
    public: true,
  });

  await storeToken(response.accessToken);
  if (response.refreshToken) {
    await storeRefreshToken(response.refreshToken);
  }
  await storeUser(response.user);

  return response;
}
