/**
 * api.ts — cliente HTTP base do Miu Controle.
 *
 * Centraliza a URL base, headers padrão, injeção de token de autorização
 * e tradução de erros HTTP em exceções tipadas.
 */

import { getToken } from "./storage";

export const API_BASE_URL = "https://api.miucontrole.com.br";

// ─── Tipos ────────────────────────────────────────────────────────────────────

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
    public readonly data?: unknown,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

interface RequestOptions extends Omit<RequestInit, "body"> {
  body?: unknown;
  /** Se true, não injeta o header Authorization (ex: login, registro) */
  public?: boolean;
}

// ─── Função principal ─────────────────────────────────────────────────────────

export async function apiFetch<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const { body, public: isPublic, ...rest } = options;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };

  if (!isPublic) {
    const token = await getToken();
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...rest,
    headers,
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
  });

  // Tenta parsear o corpo da resposta em todos os casos
  let data: unknown;
  const contentType = response.headers.get("content-type") ?? "";
  if (contentType.includes("application/json")) {
    data = await response.json();
  } else {
    data = await response.text();
  }

  if (!response.ok) {
    // Extrai mensagem de erro do corpo quando disponível
    const message =
      typeof data === "object" &&
      data !== null &&
      "message" in data &&
      typeof (data as { message: unknown }).message === "string"
        ? (data as { message: string }).message
        : `Erro ${response.status}`;

    throw new ApiError(response.status, message, data);
  }

  return data as T;
}
