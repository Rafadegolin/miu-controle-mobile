import { Stack } from "expo-router";
import { useRegister } from "../../features/auth/useRegister";
import { useTheme } from "../../theme";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function RegisterScreen() {
  const { theme, isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const {
    form,
    errors,
    isLoading,
    showPassword,
    passwordRules,
    setField,
    togglePassword,
    handleRegister,
    handleLogin,
  } = useRegister();

  return (
    <View
      className="flex-1"
      style={{ backgroundColor: theme.background, paddingTop: insets.top }}
    >
      <Stack.Screen
        options={{
          animation: "slide_from_right",
          animationDuration: 380,
          gestureEnabled: true,
          gestureDirection: "horizontal",
          fullScreenGestureEnabled: true,
        }}
      />
      <StatusBar
        barStyle={isDark ? "light-content" : "dark-content"}
        backgroundColor="transparent"
        translucent
      />

      {/* Gradiente diagonal de fundo */}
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

      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          className="flex-1"
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: "center",
            alignItems: "center",
            paddingHorizontal: 24,
            paddingVertical: 32,
            paddingBottom: insets.bottom + 24,
          }}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Card */}
          <View
            className="w-full rounded-[20px] px-7 py-8"
            style={{
              maxWidth: 400,
              backgroundColor: isDark ? theme.glassSurface : theme.card,
              borderWidth: 1,
              borderColor: theme.border,
            }}
          >
            {/* Logo */}
            <View className="flex-row items-center justify-center mb-5">
              <Text
                className="text-xl font-bold"
                style={{ color: theme.primary }}
              >
                ✦
              </Text>
              <Text
                className="text-lg font-bold tracking-wide"
                style={{ color: theme.foreground }}
              >
                {" "}
                Miu Controle
              </Text>
            </View>

            {/* Heading */}
            <Text
              className="text-2xl font-bold text-center mb-1.5 tracking-tight"
              style={{ color: theme.foreground }}
            >
              Crie sua conta
            </Text>
            <Text
              className="text-sm text-center leading-5 mb-7"
              style={{ color: theme.mutedForeground }}
            >
              Comece a controlar sua vida financeira.
            </Text>

            {/* Erro geral */}
            {errors.general && (
              <View
                className="flex-row items-center gap-2 rounded-xl px-3 py-2.5 mb-4 border"
                style={{
                  backgroundColor: "rgba(239,68,68,0.10)",
                  borderColor: "rgba(239,68,68,0.30)",
                }}
              >
                <Ionicons
                  name="alert-circle-outline"
                  size={16}
                  color="#f87171"
                />
                <Text
                  className="text-[13px] flex-1"
                  style={{ color: "#f87171" }}
                >
                  {errors.general}
                </Text>
              </View>
            )}

            {/* Campo NOME */}
            <View className="mb-4">
              <Text
                className="text-[11px] font-semibold tracking-widest uppercase mb-1.5"
                style={{ color: theme.mutedForeground }}
              >
                Nome
              </Text>
              <TextInput
                className="h-12 rounded-xl px-3.5 text-[15px]"
                style={{
                  backgroundColor: isDark
                    ? "rgba(255,255,255,0.06)"
                    : theme.input,
                  borderWidth: 1,
                  borderColor: errors.name ? theme.destructive : theme.border,
                  color: theme.foreground,
                }}
                placeholder="Seu nome"
                placeholderTextColor={theme.mutedForeground}
                value={form.name}
                onChangeText={(v) => setField("name", v)}
                autoCapitalize="words"
                autoCorrect={false}
                returnKeyType="next"
              />
              {errors.name && (
                <Text
                  className="text-xs mt-1 ml-0.5"
                  style={{ color: theme.destructive }}
                >
                  {errors.name}
                </Text>
              )}
            </View>

            {/* Campo EMAIL */}
            <View className="mb-4">
              <Text
                className="text-[11px] font-semibold tracking-widest uppercase mb-1.5"
                style={{ color: theme.mutedForeground }}
              >
                Email
              </Text>
              <TextInput
                className="h-12 rounded-xl px-3.5 text-[15px]"
                style={{
                  backgroundColor: isDark
                    ? "rgba(255,255,255,0.06)"
                    : theme.input,
                  borderWidth: 1,
                  borderColor: errors.email ? theme.destructive : theme.border,
                  color: theme.foreground,
                }}
                placeholder="seu@email.com"
                placeholderTextColor={theme.mutedForeground}
                value={form.email}
                onChangeText={(v) => setField("email", v)}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="next"
              />
              {errors.email && (
                <Text
                  className="text-xs mt-1 ml-0.5"
                  style={{ color: theme.destructive }}
                >
                  {errors.email}
                </Text>
              )}
            </View>

            {/* Campo SENHA */}
            <View className="mb-4">
              <Text
                className="text-[11px] font-semibold tracking-widest uppercase mb-1.5"
                style={{ color: theme.mutedForeground }}
              >
                Senha
              </Text>
              <View className="justify-center">
                <TextInput
                  className="h-12 rounded-xl pl-3.5 pr-11 text-[15px]"
                  style={{
                    backgroundColor: isDark
                      ? "rgba(255,255,255,0.06)"
                      : theme.input,
                    borderWidth: 1,
                    borderColor: errors.password
                      ? theme.destructive
                      : theme.border,
                    color: theme.foreground,
                  }}
                  placeholder="••••••••"
                  placeholderTextColor={theme.mutedForeground}
                  value={form.password}
                  onChangeText={(v) => setField("password", v)}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
                  returnKeyType="done"
                  onSubmitEditing={handleRegister}
                />
                <TouchableOpacity
                  className="absolute right-3.5"
                  onPress={togglePassword}
                  hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                >
                  <Ionicons
                    name={showPassword ? "eye-off-outline" : "eye-outline"}
                    size={20}
                    color={theme.mutedForeground}
                  />
                </TouchableOpacity>
              </View>
              {errors.password && (
                <Text
                  className="text-xs mt-1 ml-0.5"
                  style={{ color: theme.destructive }}
                >
                  {errors.password}
                </Text>
              )}
            </View>

            {/* Requisitos da senha */}
            {form.password.length > 0 && (
              <View
                className="rounded-xl px-4 py-3 mb-5"
                style={{
                  backgroundColor: isDark
                    ? "rgba(255,255,255,0.04)"
                    : theme.muted,
                  borderWidth: 1,
                  borderColor: theme.border,
                }}
              >
                <Text
                  className="text-[12px] font-semibold mb-2"
                  style={{ color: theme.foreground }}
                >
                  Sua senha deve ter:
                </Text>
                {passwordRules.map((rule) => (
                  <View
                    key={rule.label}
                    className="flex-row items-center gap-2 mb-1"
                  >
                    <Ionicons
                      name={rule.met ? "checkmark-circle" : "ellipse-outline"}
                      size={14}
                      color={rule.met ? theme.primary : theme.mutedForeground}
                    />
                    <Text
                      className="text-[12px]"
                      style={{
                        color: rule.met
                          ? theme.foreground
                          : theme.mutedForeground,
                      }}
                    >
                      {rule.label}
                    </Text>
                  </View>
                ))}
              </View>
            )}

            {/* Botão Começar Agora */}
            <Pressable
              className="h-[52px] rounded-full items-center justify-center mb-5"
              style={({ pressed }) => ({
                backgroundColor: theme.primary,
                opacity: pressed || isLoading ? 0.85 : 1,
              })}
              onPress={handleRegister}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator
                  size="small"
                  color={theme.primaryForeground}
                />
              ) : (
                <Text
                  className="text-base font-bold tracking-wide"
                  style={{ color: theme.primaryForeground }}
                >
                  Começar Agora
                </Text>
              )}
            </Pressable>

            {/* Já tem conta */}
            <View className="flex-row justify-center items-center">
              <Text
                className="text-[13px]"
                style={{ color: theme.mutedForeground }}
              >
                Já tem conta?{" "}
              </Text>
              <TouchableOpacity onPress={handleLogin} activeOpacity={0.7}>
                <Text
                  className="text-[13px] font-semibold"
                  style={{ color: theme.primary }}
                >
                  Fazer login
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
