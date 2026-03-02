/**
 * (tabs)/_layout.tsx — layout do app principal com guard de autenticação.
 *
 * Verifica se há um token salvo antes de renderizar qualquer tela.
 * Redireciona para login caso o usuário não esteja autenticado.
 */

import { Stack, router } from "expo-router";
import { useEffect, useState } from "react";
import { View, ActivityIndicator } from "react-native";
import { getToken } from "../../lib/storage";
import { useTheme } from "../../theme";

export default function TabsLayout() {
  const { theme } = useTheme();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    async function checkAuth() {
      const token = await getToken();
      if (!token) {
        // Sem token — redireciona para login sem deixar voltar
        router.replace("/(auth)/login");
      }
      setChecking(false);
    }
    checkAuth();
  }, []);

  // Enquanto verifica, mostra tela em branco com spinner
  if (checking) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: theme.background,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    );
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: "fade",
        contentStyle: { backgroundColor: "transparent" },
      }}
    />
  );
}
