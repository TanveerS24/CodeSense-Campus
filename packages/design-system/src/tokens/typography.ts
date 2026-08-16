/**
 * CodeSense Academy — Design Token: Typography
 *
 * Extracted from Stitch design system.
 * Inter for UI/headings, JetBrains Mono for code/technical labels.
 */
export const fontFamilies = {
  headline: ['Inter', 'system-ui', 'sans-serif'],
  body: ['Inter', 'system-ui', 'sans-serif'],
  code: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
  label: ['JetBrains Mono', 'Fira Code', 'Consolas', 'monospace'],
};

export const fontFamily: Record<string, string[]> = {
  'headline-xl': fontFamilies.headline,
  'headline-lg': fontFamilies.headline,
  'headline-lg-mobile': fontFamilies.headline,
  'headline-md': fontFamilies.headline,
  'body-lg': fontFamilies.body,
  'body-md': fontFamilies.body,
  'code-md': fontFamilies.code,
  'label-sm': fontFamilies.label,
};

export const fontSize: Record<string, [string, { lineHeight: string; letterSpacing?: string; fontWeight?: string }]> = {
  'headline-xl': [
    '48px',
    { lineHeight: '56px', letterSpacing: '-0.02em', fontWeight: '700' },
  ],
  'headline-lg': [
    '32px',
    { lineHeight: '40px', letterSpacing: '-0.01em', fontWeight: '600' },
  ],
  'headline-lg-mobile': [
    '24px',
    { lineHeight: '32px', fontWeight: '600' },
  ],
  'headline-md': [
    '24px',
    { lineHeight: '32px', fontWeight: '600' },
  ],
  'body-lg': [
    '18px',
    { lineHeight: '28px', fontWeight: '400' },
  ],
  'body-md': [
    '16px',
    { lineHeight: '24px', fontWeight: '400' },
  ],
  'code-md': [
    '14px',
    { lineHeight: '20px', fontWeight: '400' },
  ],
  'label-sm': [
    '12px',
    { lineHeight: '16px', letterSpacing: '0.05em', fontWeight: '500' },
  ],
};

export type TypographyToken = keyof typeof fontSize;

/** Google Fonts import URL */
export const googleFontsUrl =
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap';

/** Material Symbols import URL */
export const materialSymbolsUrl =
  'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap';
