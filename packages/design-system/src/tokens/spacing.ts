/**
 * CodeSense Academy — Design Token: Spacing
 *
 * Strict 8px linear grid from Stitch design system.
 * All dimensions, padding, and margins are multiples of 8 (or 4 for micro).
 */
export const spacing = {
  xs: '4px',
  base: '8px',
  sm: '12px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  '2xl': '40px',
  '3xl': '48px',
  '4xl': '64px',
  gutter: '24px',
  'margin-mobile': '16px',
  'margin-desktop': '48px',
} as const;

export type SpacingToken = keyof typeof spacing;
