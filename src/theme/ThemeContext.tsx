/**
 * ThemeContext — Miu Controle Mobile
 *
 * Fornece o tema ativo para toda a árvore de componentes.
 * Persiste a escolha do usuário via AsyncStorage.
 *
 * Uso:
 *   const { theme, themeId, setTheme, isDark } = useTheme();
 */

import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  DEFAULT_THEME,
  THEMES,
  type ThemeId,
  type ThemeTokens,
} from "./tokens";

// ─── Tipos ────────────────────────────────────────────────────────────────────

interface ThemeContextValue {
  /** Tokens completos do tema ativo. */
  theme: ThemeTokens;
  /** ID do tema ativo (ex.: "original-dark"). */
  themeId: ThemeId;
  /** Altera o tema e persiste a escolha. */
  setTheme: (id: ThemeId) => void;
  /** Atalho: true quando o tema é escuro. */
  isDark: boolean;
  /** true enquanto a preferência está sendo carregada do storage. */
  isLoading: boolean;
}

const STORAGE_KEY = "@miu:theme";

// ─── Context ──────────────────────────────────────────────────────────────────

const ThemeContext = createContext<ThemeContextValue>({
  theme: THEMES[DEFAULT_THEME],
  themeId: DEFAULT_THEME,
  setTheme: () => {},
  isDark: true,
  isLoading: true,
});

// ─── Provider ─────────────────────────────────────────────────────────────────

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeId, setThemeId] = useState<ThemeId>(DEFAULT_THEME);
  const [isLoading, setIsLoading] = useState(true);

  // Carrega preferência persistida
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((stored) => {
        if (stored && stored in THEMES) {
          setThemeId(stored as ThemeId);
        }
      })
      .finally(() => setIsLoading(false));
  }, []);

  const setTheme = useCallback((id: ThemeId) => {
    setThemeId(id);
    AsyncStorage.setItem(STORAGE_KEY, id).catch(() => {
      // Silencia erros de storage — o tema ainda muda em memória
    });
  }, []);

  const theme = THEMES[themeId];

  return (
    <ThemeContext.Provider
      value={{ theme, themeId, setTheme, isDark: theme.isDark, isLoading }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

/**
 * Hook principal de tema.
 *
 * @example
 * const { theme, isDark, setTheme } = useTheme();
 * <View style={{ backgroundColor: theme.background }} />
 */
export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme deve ser usado dentro de ThemeProvider");
  }
  return ctx;
}

// ─── Lista de temas para UI de configuração ───────────────────────────────────

export const THEME_OPTIONS: {
  id: ThemeId;
  label: string;
  description: string;
}[] = [
  {
    id: "original-dark",
    label: "Teal Night",
    description: "Verde neon sobre fundo profundo com gradiente",
  },
  {
    id: "original-light",
    label: "Ocean Blue",
    description: "Azul oceano em tema claro com gradiente suave",
  },
  {
    id: "simple-dark",
    label: "Mono Dark",
    description: "Monocromático escuro, alto contraste, sem gradiente",
  },
  {
    id: "simple-light",
    label: "Mono Light",
    description: "Monocromático claro, alto contraste, sem gradiente",
  },
];
