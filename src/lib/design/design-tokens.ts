/**
 * Design tokens v0.7 — modo día, hueso/blanco, acento ámbar (estilo Apple).
 */

export const designTokens = {
  colors: {
    bgDeep: "#f5f2eb",
    bgCanvas: "#faf8f5",
    surface: "#ffffff",
    surfaceMuted: "#f0ebe3",
    surfaceInset: "#ebe6de",
    border: "rgba(28, 25, 23, 0.08)",
    borderStrong: "rgba(28, 25, 23, 0.12)",
    textPrimary: "#1c1917",
    textOnSurface: "#1c1917",
    textSecondary: "#44403c",
    textMuted: "#57534e",
    accent: "#d97706",
    accentSoft: "#f59e0b",
    accentMuted: "#fef3c7",
    accentGlow: "rgba(217, 119, 6, 0.18)",
    resonant: "#ca8a04",
    danger: "#dc2626",
    success: "#65a30d",
    signalCurrent: "#d97706",
    signalVoltage: "#44403c",
    signalImpedance: "#ea580c",
  },
  typography: {
    xs: "0.8125rem",
    sm: "0.9375rem",
    base: "1.0625rem",
    lg: "1.25rem",
    lineHeight: 1.55,
  },
  layout: {
    sidebarWidth: "16.5rem",
    topbarHeight: "3.5rem",
    gridGap: "1.25rem",
    cardRadius: "1.25rem",
  },
  shadow: {
    card: "0 1px 2px rgba(28, 25, 23, 0.04), 0 8px 24px rgba(28, 25, 23, 0.06)",
    cardHover: "0 2px 8px rgba(28, 25, 23, 0.06), 0 12px 32px rgba(28, 25, 23, 0.08)",
    inset: "inset 0 1px 0 rgba(255, 255, 255, 0.9)",
  },
} as const;

export const landingGradientColors = [
  "hsl(42, 90%, 88%)",
  "hsl(38, 85%, 82%)",
  "hsl(32, 70%, 78%)",
];

export const landingColorBack = "hsl(40, 33%, 96%)";
