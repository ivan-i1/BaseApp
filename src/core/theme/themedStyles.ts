import { palette, type ColorName, type Scheme } from './tokens';

export type Colors = { readonly [K in ColorName]: string };

/** A file's themed styles: `const makeStyles = (c: Colors) => StyleSheet.create({...})`. */
export type StyleFactory<T> = (colors: Colors) => T;

const cache = new WeakMap<StyleFactory<unknown>, Partial<Record<Scheme, unknown>>>();

/**
 * The styles a factory builds for a scheme, built once per (factory, scheme) and reused,
 * so components get stable style objects instead of fresh inline ones on every render.
 */
export function stylesFor<T>(make: StyleFactory<T>, scheme: Scheme): T {
  let byScheme = cache.get(make);
  if (!byScheme) cache.set(make, (byScheme = {}));
  if (!(scheme in byScheme)) byScheme[scheme] = make(palette[scheme]);
  return byScheme[scheme] as T;
}
