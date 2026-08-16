import type { Config } from 'tailwindcss';
import { colors } from './tokens/colors';
import { fontFamily, fontSize } from './tokens/typography';
import { spacing } from './tokens/spacing';
import { borderRadius } from './tokens/borders';

const preset: Partial<Config> = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: colors as any,
      fontFamily: fontFamily as any,
      fontSize: fontSize as any,
      spacing: spacing as any,
      borderRadius: borderRadius as any,
      boxShadow: {
        'soft-tech': '0 4px 12px rgba(0, 0, 0, 0.3)',
        'elevated': '0 8px 24px rgba(0, 0, 0, 0.35)',
      },
      backgroundImage: {
        'code-pattern':
          'radial-gradient(circle at 2px 2px, rgba(255, 255, 255, 0.05) 1px, transparent 0)',
      },
      backgroundSize: {
        'code-pattern': '32px 32px',
      },
      maxWidth: {
        content: '1280px',
        reader: '800px',
      },
      width: {
        sidebar: '280px',
      },
      height: {
        topbar: '64px',
        bottomnav: '64px',
      },
    },
  },
};

export default preset;
