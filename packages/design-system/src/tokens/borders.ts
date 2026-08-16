/**
 * CodeSense Academy — Design Token: Borders, Radii, Shadows
 *
 * "Soft Professional" shape language from Stitch.
 * Avoids sharp 90° corners and bubbly large radii.
 */

export const borderRadius = {
  none: '0px',
  sm: '0.125rem',   // 2px
  DEFAULT: '0.25rem', // 4px — standard buttons, inputs, small cards
  md: '0.375rem',    // 6px
  lg: '0.5rem',      // 8px — large containers, modals
  xl: '0.75rem',     // 12px — large cards, panels
  full: '9999px',    // Circles, pills
} as const;

export const shadows = {
  /** No shadow */
  none: 'none',
  /** Subtle shadow for slight elevation */
  sm: '0 1px 3px rgba(0, 0, 0, 0.2)',
  /** "Soft Tech" shadow for floating elements (tooltips, popovers, modals) */
  DEFAULT: '0 4px 12px rgba(0, 0, 0, 0.3)',
  /** Elevated panels */
  lg: '0 8px 24px rgba(0, 0, 0, 0.35)',
} as const;

export const borders = {
  /** Standard container border (dark mode) */
  container: '1px solid rgba(255, 255, 255, 0.1)',
  /** Subtle inner border */
  subtle: '1px solid rgba(255, 255, 255, 0.05)',
  /** Hover state border */
  hover: '1px solid rgba(255, 255, 255, 0.2)',
  /** Focus ring for inputs */
  focus: '2px solid #ffb690',
  /** Active nav indicator */
  activeNav: '2px solid #b5c7ea',
} as const;

export type BorderRadiusToken = keyof typeof borderRadius;
export type ShadowToken = keyof typeof shadows;
