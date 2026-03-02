/**
 * (tabs)/index.tsx — tela home provisória para verificação de login.
 *
 * Exibe os dados do usuário logado e oferece botão de logout.
 * Só é acessível via auth guard no _layout.tsx.
 */

import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import type { AuthUser } from "../../features/auth/authService";
import { clearSession, getUser } from "../../lib/storage";
import { useTheme } from "../../theme";

export default function HomeScreen() {
  const { theme, isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    getUser<AuthUser>().then(setUser);
  }, []);

  async function handleLogout() {
    setLoggingOut(true);
    await clearSession();
    router.replace("/(auth)/login");
  }

  // Iniciais do avatar
  const initials = user?.fullName
    ? user.fullName
        .split(" ")
        .slice(0, 2)
        .map((w) => w[0].toUpperCase())
        .join("")
    : "?";

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: theme.background,
        paddingTop: insets.top,
      }}
    >
      <StatusBar
        barStyle={isDark ? "light-content" : "dark-content"}
        backgroundColor="transparent"
        translucent
      />

      {/* Gradiente diagonal */}
      {theme.hasGradient && (
        <LinearGradient
          colors={[
            theme.gradientStart,
            theme.background,
            theme.background,
            theme.gradientEnd,
          ]}
          locations={[0, 0.38, 0.62, 1]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFillObject}
          pointerEvents="none"
        />
      )}

      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "center",
          alignItems: "center",
          paddingHorizontal: 24,
          paddingVertical: 32,
          paddingBottom: insets.bottom + 24,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Card principal */}
        <View
          style={{
            width: "100%",
            maxWidth: 400,
            borderRadius: 20,
            paddingHorizontal: 28,
            paddingVertical: 32,
            backgroundColor: isDark ? theme.glassSurface : theme.card,
            borderWidth: 1,
            borderColor: theme.border,
            alignItems: "center",
            gap: 0,
          }}
        >
          {/* Badge de sucesso */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 6,
              backgroundColor: "rgba(50,214,165,0.12)",
              borderWidth: 1,
              borderColor: "rgba(50,214,165,0.25)",
              borderRadius: 999,
              paddingHorizontal: 12,
              paddingVertical: 5,
              marginBottom: 24,
            }}
          >
            <Ionicons name="checkmark-circle" size={14} color={theme.primary} />
            <Text
              style={{
                fontSize: 12,
                fontWeight: "600",
                color: theme.primary,
                letterSpacing: 0.5,
              }}
            >
              Login realizado com sucesso
            </Text>
          </View>

          {/* Avatar */}
          <View
            style={{
              width: 72,
              height: 72,
              borderRadius: 36,
              backgroundColor: `${theme.primary}28`,
              borderWidth: 2,
              borderColor: `${theme.primary}50`,
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 16,
            }}
          >
            <Text
              style={{
                fontSize: 26,
                fontWeight: "700",
                color: theme.primary,
              }}
            >
              {initials}
            </Text>
          </View>

          {/* Nome */}
          <Text
            style={{
              fontSize: 22,
              fontWeight: "700",
              color: theme.foreground,
              textAlign: "center",
              marginBottom: 4,
              letterSpacing: -0.3,
            }}
          >
            {user?.fullName ?? "Carregando..."}
          </Text>

          {/* Email */}
          <Text
            style={{
              fontSize: 14,
              color: theme.mutedForeground,
              textAlign: "center",
              marginBottom: 28,
            }}
          >
            {user?.email ?? "—"}
          </Text>

          {/* Divider */}
          <View
            style={{
              width: "100%",
              height: 1,
              backgroundColor: theme.border,
              marginBottom: 20,
            }}
          />

          {/* ID do usuário */}
          <View style={{ width: "100%", marginBottom: 8 }}>
            <Text
              style={{
                fontSize: 10,
                fontWeight: "600",
                letterSpacing: 1.2,
                textTransform: "uppercase",
                color: theme.mutedForeground,
                marginBottom: 6,
              }}
            >
              ID da conta
            </Text>
            <View
              style={{
                backgroundColor: isDark
                  ? "rgba(255,255,255,0.05)"
                  : theme.muted,
                borderRadius: 10,
                paddingHorizontal: 12,
                paddingVertical: 10,
                borderWidth: 1,
                borderColor: theme.border,
              }}
            >
              <Text
                style={{
                  fontSize: 12,
                  fontFamily: "monospace",
                  color: theme.mutedForeground,
                  letterSpacing: 0.3,
                }}
                numberOfLines={1}
              >
                {user?.id ?? "—"}
              </Text>
            </View>
          </View>

          {/* Nota provisória */}
          <View
            style={{
              width: "100%",
              flexDirection: "row",
              alignItems: "flex-start",
              gap: 8,
              backgroundColor: "rgba(59,130,246,0.08)",
              borderWidth: 1,
              borderColor: "rgba(59,130,246,0.20)",
              borderRadius: 12,
              paddingHorizontal: 12,
              paddingVertical: 10,
              marginTop: 16,
              marginBottom: 28,
            }}
          >
            <Ionicons
              name="information-circle-outline"
              size={16}
              color={isDark ? "#93c5fd" : "#2563eb"}
              style={{ marginTop: 1 }}
            />
            <Text
              style={{
                flex: 1,
                fontSize: 12,
                lineHeight: 18,
                color: isDark ? "#93c5fd" : "#1d4ed8",
              }}
            >
              Tela provisória para verificação do fluxo de autenticação. O
              dashboard completo será implementado em breve.
            </Text>
          </View>

          {/* Botão logout */}
          <Pressable
            onPress={handleLogout}
            disabled={loggingOut}
            style={({ pressed }) => ({
              width: "100%",
              height: 48,
              borderRadius: 999,
              borderWidth: 1,
              borderColor: "rgba(239,68,68,0.35)",
              backgroundColor: pressed
                ? "rgba(239,68,68,0.12)"
                : "rgba(239,68,68,0.07)",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              opacity: loggingOut ? 0.6 : 1,
            })}
          >
            {loggingOut ? (
              <ActivityIndicator size="small" color="#f87171" />
            ) : (
              <>
                <Ionicons name="log-out-outline" size={18} color="#f87171" />
                <Text
                  style={{
                    fontSize: 14,
                    fontWeight: "600",
                    color: "#f87171",
                  }}
                >
                  Sair da conta
                </Text>
              </>
            )}
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}
