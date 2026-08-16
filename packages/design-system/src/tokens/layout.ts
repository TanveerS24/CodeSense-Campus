/**
 * CodeSense Academy — Design Token: Layout
 *
 * Grid, sidebar, breakpoints from Stitch design specs.
 */

export const breakpoints = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
} as const;

export const layout = {
  /** Sidebar width on desktop */
  sidebarWidth: '280px',
  /** Maximum content width */
  maxContentWidth: '1280px',
  /** Reader view width for long-form content */
  readerWidth: '800px',
  /** Top bar height */
  topBarHeight: '64px',
  /** Bottom nav height (mobile) */
  bottomNavHeight: '64px',
  /** 12-column grid */
  gridColumns: 12,
} as const;

export type BreakpointToken = keyof typeof breakpoints;
