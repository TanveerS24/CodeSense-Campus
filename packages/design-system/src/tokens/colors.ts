/**
 * CodeSense Academy — Design Token: Colors
 *
 * Extracted from Stitch design system.
 * Dark-first palette anchored by Deep Navy (#071426).
 *
 * Color roles follow Material Design 3 tonal system:
 * - Surface: Background layers with tonal depth
 * - Primary: Deep Navy accents for navigation/structure
 * - Secondary: Growth Green for progress/success
 * - Tertiary: Orange for CTAs and interactive focus
 * - Error: Red tones for error states
 */
export const colors = {
  // ── Surface layers (tonal depth) ──────────────────────────
  surface: '#071426',
  'surface-dim': '#071426',
  'surface-bright': '#2e3a4d',
  'surface-container-lowest': '#030e20',
  'surface-container-low': '#0f1c2e',
  'surface-container': '#142032',
  'surface-container-high': '#1e2a3d',
  'surface-container-highest': '#293549',
  'surface-variant': '#293549',
  'surface-tint': '#b5c7ea',

  // ── On-surface (text on dark backgrounds) ─────────────────
  'on-surface': '#d7e3fc',
  'on-surface-variant': '#c4c6ce',
  'on-background': '#d7e3fc',
  background: '#071426',

  // ── Primary (Deep Navy structure) ─────────────────────────
  primary: '#b5c7ea',
  'on-primary': '#1f314d',
  'primary-container': '#0b1f3a',
  'on-primary-container': '#7587a7',
  'primary-fixed': '#d6e3ff',
  'primary-fixed-dim': '#b5c7ea',
  'on-primary-fixed': '#071c36',
  'on-primary-fixed-variant': '#364764',

  // ── Secondary (Growth Green) ──────────────────────────────
  secondary: '#4ae176',
  'on-secondary': '#003915',
  'secondary-container': '#00b954',
  'on-secondary-container': '#004119',
  'secondary-fixed': '#6bff8f',
  'secondary-fixed-dim': '#4ae176',
  'on-secondary-fixed': '#002109',
  'on-secondary-fixed-variant': '#005321',

  // ── Tertiary (Orange Accent / CTA) ────────────────────────
  tertiary: '#ffb690',
  'on-tertiary': '#552100',
  'tertiary-container': '#391400',
  'on-tertiary-container': '#dd6100',
  'tertiary-fixed': '#ffdbca',
  'tertiary-fixed-dim': '#ffb690',
  'on-tertiary-fixed': '#341100',
  'on-tertiary-fixed-variant': '#783200',

  // ── Error ─────────────────────────────────────────────────
  error: '#ffb4ab',
  'on-error': '#690005',
  'error-container': '#93000a',
  'on-error-container': '#ffdad6',

  // ── Inverse ───────────────────────────────────────────────
  'inverse-surface': '#d7e3fc',
  'inverse-on-surface': '#253144',
  'inverse-primary': '#4d5f7d',

  // ── Outline ───────────────────────────────────────────────
  outline: '#8e9098',
  'outline-variant': '#44474d',
} as const;

export type ColorToken = keyof typeof colors;
