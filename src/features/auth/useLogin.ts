/**
 * useLogin — lógica de autenticação da tela de login.
 *
 * Separa a lógica de negócio da camada de apresentação (login.tsx).
 * Quando a integração com o backend estiver pronta, apenas este hook
 * precisa ser atualizado.
 */

import { router } from "expo-router";
import type { Href } from "expo-router";
import { useState } from "react";
import { ApiError } from "../../lib/api";
import { loginApi } from "./authService";

interface LoginForm {
  email: string;
  password: string;
}

interface LoginErrors {
  email?: string;
  password?: string;
  general?: string;
}

export function useLogin() {
  const [form, setForm] = useState<LoginForm>({ email: "", password: "" });
  const [errors, setErrors] = useState<LoginErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  function setField<K extends keyof LoginForm>(key: K, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
    // Limpa o erro do campo ao digitar
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  }

  function validate(): boolean {
    const next: LoginErrors = {};

    if (!form.email.trim()) {
      next.email = "E-mail obrigatório";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "E-mail inválido";
    }

    if (!form.password) {
      next.password = "Senha obrigatória";
    } else if (form.password.length < 6) {
      next.password = "Mínimo de 6 caracteres";
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleLogin() {
    if (!validate()) return;

    setIsLoading(true);
    setErrors({});

    try {
      await loginApi({ email: form.email.trim(), password: form.password });
      router.replace("/(tabs)" as Href);
    } catch (err) {
      if (err instanceof ApiError) {
        if (err.status === 401 || err.status === 400) {
          setErrors({ general: "E-mail ou senha incorretos" });
        } else if (err.status === 429) {
          setErrors({
            general: "Muitas tentativas. Aguarde e tente novamente.",
          });
        } else {
          setErrors({
            general: err.message || "Erro ao entrar. Tente novamente.",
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

  function handleForgotPassword() {
    router.push("/(auth)/forgot-password" as Href);
  }

  function handleRegister() {
    router.push("/(auth)/register" as Href);
  }

  return {
    form,
    errors,
    isLoading,
    showPassword,
    setField,
    togglePassword: () => setShowPassword((v) => !v),
    handleLogin,
    handleForgotPassword,
    handleRegister,
  };
}
