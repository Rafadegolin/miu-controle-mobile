import { Stack } from "expo-router";

/**
 * Layout do grupo de autenticação.
 * Cada tela define sua própria animação via <Stack.Screen options={...}>.
 */
export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: "transparent" },
      }}
    />
  );
}
