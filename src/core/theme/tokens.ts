import type { TextStyle } from 'react-native';

// Design tokens: the only place UI values are defined. Components read colours through useStyles().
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
export const fontSize = { xs: 12, sm: 14, md: 16, lg: 20, xl: 28, xxl: 34 } as const;
export const opacity = { disabled: 0.45, pressed: 0.75 } as const;
/** Minimum heights of tappable things, and maximum widths of content on wide screens. */
export const size = { row: 44, control: 48, menuWidth: 420, contentWidth: 640 } as const;

/**
 * The typeface applied to every text style. Empty means the platform's system font.
 * Swapping fonts means setting `fontFamily` here and loading the file in `src/app/_layout.tsx`.
 */
const face: Pick<TextStyle, 'fontFamily'> = {};

/**
 * Every text style in the app, by role. Components and screens pick a role and add only
 * colour and layout, so a change of font, size or weight happens here and nowhere else.
 */
export const typography = {
  title: { ...face, fontSize: fontSize.xxl, fontWeight: '700' },
  heading: { ...face, fontSize: fontSize.lg, fontWeight: '600' },
  body: { ...face, fontSize: fontSize.md, fontWeight: '400' },
  caption: { ...face, fontSize: fontSize.sm, fontWeight: '400' },
  /** Buttons and option labels. */
  label: { ...face, fontSize: fontSize.md, fontWeight: '600' },
  /** The name or value that leads a list row. */
  emphasis: { ...face, fontSize: fontSize.md, fontWeight: '600' },
  /** Small badges such as "Coming soon". */
  tag: { ...face, fontSize: fontSize.xs, fontWeight: '700' },
  /** Text inputs. */
  input: { ...face, fontSize: fontSize.md },
  /** Header bar titles. Empty keeps the navigation library's own default. */
  headerTitle: { ...face },
} as const satisfies Record<string, TextStyle>;

export type TextRole = keyof typeof typography;
