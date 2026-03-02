/**
 * Miu Controle — Theme System
 *
 * Ponto único de importação para tokens, context e helpers de tema.
 *
 * @example
 * import { useTheme, ThemeProvider, withOpacity } from "@/theme";
 */

// Tokens e helpers
export {
  alertTokens,
  budgetStatusTokens,
  CATEGORY_TOKENS,
  DEFAULT_THEME,
  getTheme,
  glassSurface,
  inlineAlertTokens,
  originalDark,
  originalLight,
  simpleDark,
  simpleLight,
  THEMES,
  transactionColor,
  withOpacity,
  type CategoryKey,
  type ThemeId,
  type ThemeTokens,
} from "./tokens";

// Context, hook e utilitários de UI
export { THEME_OPTIONS, ThemeProvider, useTheme } from "./ThemeContext";
