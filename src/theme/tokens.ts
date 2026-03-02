/**
 * Miu Controle — Design Tokens
 *
 * Fonte canônica dos 4 temas da aplicação, convertida do globals.css do frontend
 * web para valores compatíveis com React Native / NativeWind.
 *
 * Temas disponíveis:
 *  - original-dark  → Teal / Verde Neon (padrão)
 *  - original-light → Ocean Blue claro
 *  - simple-dark    → Monocromático escuro
 *  - simple-light   → Monocromático claro
 *
 * Regra de isDark:
 *  isDark = theme === "original-dark" || theme === "simple-dark"
 *
 * oklch → hex conversões foram aproximadas para manter fidelidade visual.
 * Todos os valores rgba são mantidos como strings para uso no StyleSheet.
 */

// ─── Tipo base ────────────────────────────────────────────────────────────────

export type ThemeId =
  | "original-dark"
  | "original-light"
  | "simple-dark"
  | "simple-light";

export interface ThemeTokens {
  // Identificação
  id: ThemeId;
  isDark: boolean;
  hasGradient: boolean; // apenas original-dark e original-light

  // Cores base
  background: string;
  foreground: string;

  // Card
  card: string;
  cardForeground: string;

  // Popover / Dropdown
  popover: string;
  popoverForeground: string;

  // Primária
  primary: string;
  primaryForeground: string;

  // Secundária
  secondary: string;
  secondaryForeground: string;

  // Muted (silenciado)
  muted: string;
  mutedForeground: string;

  // Accent
  accent: string;
  accentForeground: string;

  // Destrutivo
  destructive: string;
  destructiveForeground: string;

  // Estrutura
  border: string;
  input: string;
  ring: string;

  // Gráficos
  chart1: string;
  chart2: string;
  chart3: string;
  chart4: string;
  chart5: string;

  // Sidebar / Drawer
  sidebar: string;
  sidebarForeground: string;
  sidebarPrimary: string;
  sidebarPrimaryForeground: string;
  sidebarAccent: string;
  sidebarAccentForeground: string;
  sidebarBorder: string;

  // Gradiente radial de fundo (apenas original-dark / original-light)
  gradientStart: string; // canto sup-esq
  gradientEnd: string; // canto inf-dir

  // Glass (tema escuro sobre gradiente)
  glassSurface: string;
  glassBorder: string;
  glassHighlight: string;
  glassBorderHover: string;

  // Gamificação — constantes de marca (não variam por tema)
  gamificationPrimary: string;
  gamificationSecondary: string;
  streakBackground: string;
  streakBorder: string;
  streakText: string;
  xpBarStart: string;
  xpBarEnd: string;
  levelBadgeText: string;
}

// ─── Constantes de marca (imutáveis entre temas) ──────────────────────────────

const BRAND = {
  gamificationPrimary: "#32d6a5",
  gamificationSecondary: "#1f8566",
  streakBackground: "rgba(249,115,22,0.10)",
  streakBorder: "rgba(249,115,22,0.20)",
  streakText: "#fb923c",
  xpBarStart: "#32d6a5",
  xpBarEnd: "#2bc293",
  levelBadgeText: "#020809",
} as const;

// ─── Tema: original-dark ──────────────────────────────────────────────────────

export const originalDark: ThemeTokens = {
  id: "original-dark",
  isDark: true,
  hasGradient: true,

  background: "#020809",
  foreground: "#ffffff",

  card: "#06181b",
  cardForeground: "#ffffff",

  popover: "#06181b",
  popoverForeground: "#ffffff",

  primary: "#32d6a5",
  primaryForeground: "#ffffff",

  secondary: "#0c4a55",
  secondaryForeground: "#ffffff",

  muted: "#0c4a55",
  mutedForeground: "#94a3b8",

  accent: "#2dd4bf",
  accentForeground: "#ffffff",

  destructive: "#e8593a", // oklch(0.704 0.191 22.216)
  destructiveForeground: "#ffffff",

  border: "rgba(255,255,255,0.08)",
  input: "rgba(0,0,0,0.30)",
  ring: "#32d6a5",

  // oklch aproximados
  chart1: "#534de0", // oklch(0.488 0.243 264.376) — azul-índigo
  chart2: "#20c97a", // oklch(0.696 0.17 162.48)   — verde-esmeralda
  chart3: "#e8b93a", // oklch(0.769 0.188 70.08)   — âmbar
  chart4: "#b34fd4", // oklch(0.627 0.265 303.9)   — roxo
  chart5: "#e85a3a", // oklch(0.645 0.246 16.439)  — vermelho-laranja

  sidebar: "#020809",
  sidebarForeground: "#ffffff",
  sidebarPrimary: "#32d6a5",
  sidebarPrimaryForeground: "#ffffff",
  sidebarAccent: "#0c4a55",
  sidebarAccentForeground: "#ffffff",
  sidebarBorder: "rgba(255,255,255,0.08)",

  gradientStart: "#0c4a55", // canto sup-esq
  gradientEnd: "#1f8566", // canto inf-dir

  glassSurface: "rgba(255,255,255,0.03)",
  glassBorder: "rgba(255,255,255,0.08)",
  glassHighlight: "rgba(255,255,255,0.10)",
  glassBorderHover: "rgba(255,255,255,0.15)",

  ...BRAND,
};

// ─── Tema: original-light ─────────────────────────────────────────────────────

export const originalLight: ThemeTokens = {
  id: "original-light",
  isDark: false,
  hasGradient: true,

  background: "#fafafa", // oklch(0.985 0 0)
  foreground: "#1a1a1a", // oklch(0.145 0 0)

  card: "#ffffff", // oklch(1 0 0)
  cardForeground: "#1a1a1a",

  popover: "#ffffff",
  popoverForeground: "#1a1a1a",

  primary: "#2563eb", // oklch(0.55 0.15 240) — Ocean Blue
  primaryForeground: "#fafafa",

  secondary: "#f5f5f5", // oklch(0.97 0 0)
  secondaryForeground: "#2a2a2a",

  muted: "#f5f5f5",
  mutedForeground: "#737373", // oklch(0.556 0 0)

  accent: "#f5f5f5",
  accentForeground: "#2a2a2a",

  destructive: "#dc2626", // oklch(0.577 0.245 27.325)
  destructiveForeground: "#fafafa",

  border: "#e5e5e5", // oklch(0.922 0 0)
  input: "#e5e5e5",
  ring: "#2563eb",

  // oklch aproximados
  chart1: "#f97316", // oklch(0.646 0.222 41.116) — laranja
  chart2: "#0891b2", // oklch(0.6 0.118 184.704)  — ciano
  chart3: "#475569", // oklch(0.398 0.07 227.392)  — azul-cinza
  chart4: "#84cc16", // oklch(0.828 0.189 84.429)  — verde-lima
  chart5: "#e8b93a", // oklch(0.769 0.188 70.08)   — âmbar

  sidebar: "#fafafa",
  sidebarForeground: "#1a1a1a",
  sidebarPrimary: "#2563eb",
  sidebarPrimaryForeground: "#fafafa",
  sidebarAccent: "#f5f5f5",
  sidebarAccentForeground: "#2a2a2a",
  sidebarBorder: "#e5e5e5",

  gradientStart: "#bfdbfe", // canto sup-esq — azul claro
  gradientEnd: "#bbf7d0", // canto inf-dir — verde menta

  glassSurface: "rgba(255,255,255,0.70)",
  glassBorder: "#e5e5e5",
  glassHighlight: "rgba(255,255,255,0.90)",
  glassBorderHover: "#d4d4d4",

  ...BRAND,
};

// ─── Tema: simple-dark ────────────────────────────────────────────────────────

export const simpleDark: ThemeTokens = {
  id: "simple-dark",
  isDark: true,
  hasGradient: false,

  background: "#0d0d0d", // oklch(0.1 0 0)
  foreground: "#e0e0e0", // oklch(0.9 0 0)

  card: "#181818", // oklch(0.15 0 0)
  cardForeground: "#e0e0e0",

  popover: "#181818",
  popoverForeground: "#e0e0e0",

  primary: "#e0e0e0", // oklch(0.9 0 0) — branco quase puro
  primaryForeground: "#0d0d0d",

  secondary: "#222222", // oklch(0.2 0 0)
  secondaryForeground: "#e0e0e0",

  muted: "#222222",
  mutedForeground: "#777777", // oklch(0.6 0 0)

  accent: "#222222",
  accentForeground: "#e0e0e0",

  destructive: "#b83020", // oklch(0.5 0.2 25)
  destructiveForeground: "#e0e0e0",

  border: "#333333", // oklch(0.3 0 0)
  input: "#333333",
  ring: "#c0c0c0", // oklch(0.8 0 0)

  // oklch(0.5 0.2 hue) — luminância fixa, croma fixo, só hue varia
  chart1: "#3b5bdb", // oklch(0.5 0.2 250) — azul
  chart2: "#2f9e44", // oklch(0.5 0.2 150) — verde
  chart3: "#e8590c", // oklch(0.5 0.2  50) — laranja
  chart4: "#9c36b5", // oklch(0.5 0.2 300) — roxo
  chart5: "#5c940d", // oklch(0.5 0.2 100) — verde-lima

  sidebar: "#0d0d0d",
  sidebarForeground: "#e0e0e0",
  sidebarPrimary: "#e0e0e0",
  sidebarPrimaryForeground: "#0d0d0d",
  sidebarAccent: "#222222",
  sidebarAccentForeground: "#e0e0e0",
  sidebarBorder: "#333333",

  gradientStart: "transparent",
  gradientEnd: "transparent",

  glassSurface: "rgba(255,255,255,0.03)",
  glassBorder: "rgba(255,255,255,0.08)",
  glassHighlight: "rgba(255,255,255,0.10)",
  glassBorderHover: "rgba(255,255,255,0.15)",

  ...BRAND,
};

// ─── Tema: simple-light ───────────────────────────────────────────────────────

export const simpleLight: ThemeTokens = {
  id: "simple-light",
  isDark: false,
  hasGradient: false,

  background: "#ffffff", // oklch(1 0 0)
  foreground: "#0d0d0d", // oklch(0.1 0 0)

  card: "#f5f5f5", // oklch(0.96 0 0)
  cardForeground: "#0d0d0d",

  popover: "#ffffff",
  popoverForeground: "#0d0d0d",

  primary: "#0d0d0d", // oklch(0.1 0 0) — preto
  primaryForeground: "#ffffff",

  secondary: "#e0e0e0", // oklch(0.9 0 0)
  secondaryForeground: "#0d0d0d",

  muted: "#e0e0e0",
  mutedForeground: "#666666", // oklch(0.5 0 0)

  accent: "#e0e0e0",
  accentForeground: "#0d0d0d",

  destructive: "#c0392b", // oklch(0.6 0.2 25)
  destructiveForeground: "#ffffff",

  border: "#cccccc", // oklch(0.85 0 0)
  input: "#cccccc",
  ring: "#0d0d0d",

  // oklch(0.5 0.2 hue) — mesmas que simple-dark
  chart1: "#3b5bdb",
  chart2: "#2f9e44",
  chart3: "#e8590c",
  chart4: "#9c36b5",
  chart5: "#5c940d",

  sidebar: "#ffffff",
  sidebarForeground: "#0d0d0d",
  sidebarPrimary: "#0d0d0d",
  sidebarPrimaryForeground: "#ffffff",
  sidebarAccent: "#e0e0e0",
  sidebarAccentForeground: "#0d0d0d",
  sidebarBorder: "#cccccc",

  gradientStart: "transparent",
  gradientEnd: "transparent",

  glassSurface: "rgba(255,255,255,0.70)",
  glassBorder: "#cccccc",
  glassHighlight: "rgba(255,255,255,0.90)",
  glassBorderHover: "#bbbbbb",

  ...BRAND,
};

// ─── Mapa de temas ────────────────────────────────────────────────────────────

export const THEMES: Record<ThemeId, ThemeTokens> = {
  "original-dark": originalDark,
  "original-light": originalLight,
  "simple-dark": simpleDark,
  "simple-light": simpleLight,
};

export const DEFAULT_THEME: ThemeId = "original-dark";

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Retorna os tokens do tema solicitado. */
export function getTheme(id: ThemeId): ThemeTokens {
  return THEMES[id];
}

/**
 * Opacity helper — adiciona opacidade a uma cor hex.
 * Exemplo: withOpacity("#32d6a5", 0.15) → "rgba(50,214,165,0.15)"
 */
export function withOpacity(hex: string, opacity: number): string {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  return `rgba(${r},${g},${b},${opacity})`;
}

/**
 * Retorna a cor de saldo / valor de transação.
 * Receitas → primary, Despesas → destructive
 */
export function transactionColor(
  type: "income" | "expense",
  theme: ThemeTokens,
): string {
  return type === "income" ? theme.primary : theme.destructive;
}

/**
 * Retorna o estilo glass surface adequado ao tema.
 * Em temas claros sem gradiente usa o card sólido.
 */
export function glassSurface(theme: ThemeTokens): {
  backgroundColor: string;
  borderColor: string;
  borderWidth: number;
} {
  if (theme.isDark) {
    return {
      backgroundColor: theme.glassSurface,
      borderColor: theme.glassBorder,
      borderWidth: 1,
    };
  }
  return {
    backgroundColor: theme.card,
    borderColor: theme.border,
    borderWidth: 1,
  };
}

// ─── Tokens de categoria (brand constants — não variam por tema) ──────────────

export const CATEGORY_TOKENS = {
  food: {
    icon: "#fca5a5",
    background: "rgba(252,165,165,0.15)",
    label: "Alimentação",
  },
  shopping: {
    icon: "#86efac",
    background: "rgba(134,239,172,0.15)",
    label: "Compras",
  },
  transport: {
    icon: "#93c5fd",
    background: "rgba(147,197,253,0.15)",
    label: "Transporte",
  },
  housing: {
    icon: "#fdba74",
    background: "rgba(253,186,116,0.15)",
    label: "Moradia",
  },
  health: {
    icon: "#f9a8d4",
    background: "rgba(249,168,212,0.15)",
    label: "Saúde",
  },
  education: {
    icon: "#c4b5fd",
    background: "rgba(196,181,253,0.15)",
    label: "Educação",
  },
} as const;

export type CategoryKey = keyof typeof CATEGORY_TOKENS;

// ─── Tokens de alerta proativo ────────────────────────────────────────────────

export function alertTokens(variant: "warning" | "critical", isDark: boolean) {
  if (variant === "warning") {
    return {
      background: isDark ? "rgba(234,179,8,0.10)" : "rgba(234,179,8,0.12)",
      border: isDark ? "rgba(234,179,8,0.20)" : "rgba(180,83,9,0.30)",
      iconBackground: isDark ? "rgba(234,179,8,0.15)" : "rgba(234,179,8,0.20)",
      text: isDark ? "#facc15" : "#92400e",
      icon: isDark ? "#facc15" : "#b45309",
    };
  }
  return {
    background: isDark ? "rgba(239,68,68,0.10)" : "rgba(239,68,68,0.10)",
    border: isDark ? "rgba(239,68,68,0.20)" : "rgba(185,28,28,0.30)",
    iconBackground: isDark ? "rgba(239,68,68,0.15)" : "rgba(239,68,68,0.15)",
    text: isDark ? "#f87171" : "#991b1b",
    icon: isDark ? "#f87171" : "#b91c1c",
  };
}

// ─── Tokens de feedback inline (alertas de tela) ──────────────────────────────

export function inlineAlertTokens(
  variant: "info" | "success" | "warning" | "error",
  isDark: boolean,
) {
  const map = {
    info: {
      background: "rgba(59,130,246,0.10)",
      border: "rgba(59,130,246,0.30)",
      text: isDark ? "#93c5fd" : "#1e40af",
      icon: isDark ? "#60a5fa" : "#2563eb",
    },
    success: {
      background: "rgba(34,197,94,0.10)",
      border: "rgba(34,197,94,0.30)",
      text: isDark ? "#86efac" : "#166534",
      icon: isDark ? "#4ade80" : "#16a34a",
    },
    warning: {
      background: "rgba(234,179,8,0.10)",
      border: "rgba(234,179,8,0.30)",
      text: isDark ? "#fde047" : "#92400e",
      icon: isDark ? "#facc15" : "#d97706",
    },
    error: {
      background: "rgba(239,68,68,0.10)",
      border: "rgba(239,68,68,0.30)",
      text: isDark ? "#fca5a5" : "#991b1b",
      icon: isDark ? "#f87171" : "#b91c1c",
    },
  };
  return map[variant];
}

// ─── Tokens de badge de status (orçamento) ────────────────────────────────────

export function budgetStatusTokens(percentUsed: number) {
  if (percentUsed >= 95) {
    return {
      background: "rgba(239,68,68,0.15)",
      text: "#ef4444",
      border: "rgba(239,68,68,0.30)",
      label: "Crítico",
    };
  }
  if (percentUsed >= 80) {
    return {
      background: "rgba(234,179,8,0.15)",
      text: "#eab308",
      border: "rgba(234,179,8,0.30)",
      label: "Atenção",
    };
  }
  return {
    background: "rgba(34,197,94,0.15)",
    text: "#22c55e",
    border: "rgba(34,197,94,0.30)",
    label: "Normal",
  };
}
