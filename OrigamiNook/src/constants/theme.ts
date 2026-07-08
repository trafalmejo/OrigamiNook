/**
 * OrigamiNook — Zen Theme
 *
 * A dark, calm color palette inspired by Japanese paper art.
 * Deep charcoal backgrounds, warm paper-white text, and
 * muted accent colors that evoke natural materials.
 */

import { Platform } from 'react-native';

// ─── Color Palette ───────────────────────────────────────────────
export const Colors = {
  // Primary dark palette (always used — the app is dark-only)
  dark: {
    // Backgrounds
    background: '#0F1114',          // deep ink black
    backgroundElevated: '#181B20',  // slightly lifted surfaces
    backgroundCard: '#1E2228',      // card / container surfaces
    backgroundElement: '#262B33',   // interactive elements bg
    backgroundSelected: '#2E3640',  // pressed / active state

    // Text
    text: '#F0EDE8',               // warm paper white
    textSecondary: '#9BA3AE',      // soft grey for subtitles
    textMuted: '#5C6370',          // hints, placeholders

    // Accents
    accent: '#D4A574',             // warm craft-paper gold
    accentSoft: '#B8937A',         // muted tan
    accentSubtle: 'rgba(212, 165, 116, 0.12)', // tinted surface

    // Semantic
    success: '#7EC9A0',            // sage green
    warning: '#E8C574',            // aged gold
    error: '#D98B8B',              // dusty rose
    info: '#82B4D4',               // soft sky blue

    // Borders & dividers
    border: '#2A2F37',             // subtle separation
    borderLight: 'rgba(255, 255, 255, 0.06)',

    // Overlay
    overlay: 'rgba(0, 0, 0, 0.6)',
    overlayLight: 'rgba(255, 255, 255, 0.04)',
  },
} as const;

export type ThemeColor = keyof typeof Colors.dark;

// ─── Typography ──────────────────────────────────────────────────
export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: '"Inter", system-ui, sans-serif',
    serif: '"Noto Serif", serif',
    rounded: '"Nunito", system-ui, sans-serif',
    mono: '"JetBrains Mono", monospace',
  },
});

export const FontSize = {
  xs: 11,
  sm: 13,
  base: 15,
  md: 17,
  lg: 20,
  xl: 24,
  xxl: 32,
  hero: 40,
} as const;

export const FontWeight = {
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
};

// ─── Spacing ─────────────────────────────────────────────────────
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  xxxl: 48,
  half: 2,   // kept for backward compat with template components
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

// ─── Border Radius ───────────────────────────────────────────────
export const Radius = {
  sm: 6,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

// ─── Shadows (iOS / Android elevation) ──────────────────────────
export const Shadow = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.18,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 6,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 12,
  },
} as const;

// ─── Layout ──────────────────────────────────────────────────────
export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
