import { designTokens } from "./design-tokens";

export const dashboardDesignTokens = {
  layout: {
    sidebarCollapsedWidth: "4rem",
    sidebarExpandedWidth: designTokens.layout.sidebarWidth,
    topbarHeight: designTokens.layout.topbarHeight,
    pageGap: designTokens.layout.gridGap,
    pagePadding: designTokens.layout.gridGap,
    gridGap: designTokens.layout.gridGap,
    cardRadius: designTokens.layout.cardRadius,
    cardBorderWidth: "1px",
  },
  colors: {
    background: designTokens.colors.bgCanvas,
    surface: designTokens.colors.surface,
    surfaceMuted: designTokens.colors.surfaceMuted,
    surfaceStrong: designTokens.colors.surfaceMuted,
    border: designTokens.colors.border,
    accent: designTokens.colors.accent,
    accentSoft: designTokens.colors.accentSoft,
    accentChart: designTokens.colors.signalImpedance,
    textPrimary: designTokens.colors.textPrimary,
    textSecondary: designTokens.colors.textSecondary,
    textMuted: designTokens.colors.textMuted,
    statusActive: designTokens.colors.accent,
    statusStandby: designTokens.colors.textMuted,
    statusDanger: designTokens.colors.danger,
    statusSuccess: designTokens.colors.success,
  },
  typography: designTokens.typography,
  spacing: {
    xs: "0.25rem",
    sm: "0.5rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2rem",
  },
  cards: {
    headerPadding: "1.25rem 1.5rem",
    contentPadding: "1.5rem",
    footerPadding: "1.25rem 1.5rem",
  },
} as const;

export type DashboardColSpan = 3 | 4 | 5 | 6 | 7 | 8 | 12;

export const dashboardColSpanClass: Record<DashboardColSpan, string> = {
  3: "lg:col-span-3",
  4: "lg:col-span-4",
  5: "lg:col-span-5",
  6: "lg:col-span-6",
  7: "lg:col-span-7",
  8: "lg:col-span-8",
  12: "lg:col-span-12",
};
