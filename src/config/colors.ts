/**
 * Reusable Theme Colors Configuration
 * Matches Tailwind CSS v4 `@theme` tokens in `globals.css`
 */

export const colors = {
  electric: "#00f0ff",
  purpleAccent: "#9d4edf",
  purpleLight: "#e0aaff",
  darkBg: "#020208",
  darkerBg: "#000000",
  darkCard: "#010105",
  glassBg: "rgba(8, 8, 20, 0.65)",
  glassHover: "rgba(12, 12, 32, 0.8)",
  textPrimary: "#f8f9fa",
  textSecondary: "#94a3b8",
  textDim: "#64748b",
  borderGlass: "rgba(0, 240, 255, 0.15)",
  borderGlassHover: "rgba(0, 240, 255, 0.4)",
} as const;

export type ThemeColors = typeof colors;
