// Design tokens: the only place UI values are defined. Colours are read through useTheme().
// __tests__/styleTokens.test.ts rejects hard-coded values in screens, components and menus.
export const palette = {
  light: {
    background: '#F7F7FA',
    surface: '#FFFFFF',
    text: '#14141A',
    textMuted: '#5E6070',
    primary: '#4B5BDC',
    onPrimary: '#FFFFFF',
    border: '#DADBE5',
    danger: '#C62D3B',
    overlay: 'rgba(10, 10, 20, 0.55)',
  },
  dark: {
    background: '#0F1016',
    surface: '#1A1B24',
    text: '#F1F1F6',
    textMuted: '#A2A4B5',
    primary: '#8C98FF',
    onPrimary: '#0F1016',
    border: '#2E3040',
    danger: '#FF6B78',
    overlay: 'rgba(0, 0, 0, 0.65)',
  },
} as const;

export type ColorName = keyof (typeof palette)['light'];
export type Scheme = keyof typeof palette;

export const spacing = { xs: 4, sm: 8, ms: 12, md: 16, lg: 24, xl: 32 } as const;
export const radius = { sm: 8, md: 14, lg: 22, pill: 999 } as const;
export const fontSize = { sm: 14, md: 16, lg: 20, xl: 28, xxl: 34 } as const;
export const fontWeight = { regular: '400', semibold: '600', bold: '700' } as const;
export const opacity = { disabled: 0.45, pressed: 0.75 } as const;
/** Minimum heights of tappable things, and maximum widths of content on wide screens. */
export const size = { row: 44, button: 48, menuWidth: 420, contentWidth: 640 } as const;

type TextVariantStyle = { color: ColorName; fontSize: number; fontWeight: (typeof fontWeight)[keyof typeof fontWeight] };

/** Every text style in the app. `label` is the text on buttons. */
export const textVariants = {
  title: { color: 'text', fontSize: fontSize.xxl, fontWeight: fontWeight.bold },
  heading: { color: 'text', fontSize: fontSize.lg, fontWeight: fontWeight.semibold },
  body: { color: 'text', fontSize: fontSize.md, fontWeight: fontWeight.regular },
  label: { color: 'text', fontSize: fontSize.md, fontWeight: fontWeight.semibold },
  caption: { color: 'textMuted', fontSize: fontSize.sm, fontWeight: fontWeight.regular },
} as const satisfies Record<string, TextVariantStyle>;

export type TextVariant = keyof typeof textVariants;
