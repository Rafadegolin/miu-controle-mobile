/**
 * useRegister — lógica do formulário de criação de conta.
 *
 * Mantém regras de validação de senha com feedback em tempo real
 * (força da senha), separadas da camada de apresentação.
 */

import { router } from "expo-router";
import type { Href } from "expo-router";
import { useState } from "react";
import { ApiError } from "../../lib/api";
import { registerApi } from "./authService";

interface RegisterForm {
  name: string;
  email: string;
  password: string;
}

interface RegisterErrors {
  name?: string;
  email?: string;
  password?: string;
  general?: string;
}

export interface PasswordRule {
  label: string;
  met: boolean;
}

export function useRegister() {
  const [form, setForm] = useState<RegisterForm>({
    name: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // ─── Regras de força da senha ────────────────────────────────────────────────
  const passwordRules: PasswordRule[] = [
    { label: "Mínimo 8 caracteres", met: form.password.length >= 8 },
    { label: "Letra maiúscula", met: /[A-Z]/.test(form.password) },
    { label: "Número", met: /[0-9]/.test(form.password) },
    { label: "Símbolo (@$!%*?&)", met: /[@$!%*?&]/.test(form.password) },
  ];

  const passwordStrength = passwordRules.filter((r) => r.met).length; // 0–4

  function setField<K extends keyof RegisterForm>(key: K, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  }

  function togglePassword() {
    setShowPassword((prev) => !prev);
  }

  function validate(): boolean {
    const next: RegisterErrors = {};

    if (!form.name.trim()) {
      next.name = "Nome obrigatório";
    } else if (form.name.trim().length < 2) {
      next.name = "Nome muito curto";
    }

    if (!form.email.trim()) {
      next.email = "E-mail obrigatório";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "E-mail inválido";
    }

    if (!form.password) {
      next.password = "Senha obrigatória";
    } else if (!passwordRules.every((r) => r.met)) {
      next.password = "A senha não atende todos os requisitos";
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleRegister() {
    if (!validate()) return;

    setIsLoading(true);
    setErrors({});

    try {
      await registerApi({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      });
      router.replace("/(tabs)" as Href);
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.status === 409) {
          setErrors({ email: "Este e-mail já está em uso" });
        } else if (err.status === 400) {
          setErrors({
            general: err.message || "Dados inválidos. Verifique os campos.",
          });
        } else {
          setErrors({
            general: err.message || "Erro ao criar conta. Tente novamente.",
          });
        }
      } else {
        setErrors({
          general: "Sem conexão com a internet. Verifique sua rede.",
        });
      }
    } finally {
      setIsLoading(false);
    }
  }

  function handleLogin() {
    router.back();
  }

  return {
    form,
    errors,
    isLoading,
    showPassword,
    passwordRules,
    passwordStrength,
    setField,
    togglePassword,
    handleRegister,
    handleLogin,
  };
}
