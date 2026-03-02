import { Redirect } from "expo-router";

/**
 * Ponto de entrada do app.
 * Por enquanto redireciona sempre para o login.
 * Quando a auth estiver integrada, testar token aqui antes de redirecionar.
 */
export default function Index() {
  return <Redirect href="/(auth)/login" />;
}
