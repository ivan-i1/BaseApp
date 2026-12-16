import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// UI code takes its look from src/core/theme/tokens.ts. This scans the source, because a
// hard-coded value still renders fine: it only shows up later, as a theme change that misses a spot.
const ROOT = join(__dirname, '..');
const UI_DIRS = ['src/app', 'src/components', 'src/menu'];

const RULES = {
  'colour literal': /['"`](#[0-9a-f]{3,8}\b|rgba?\(|hsla?\()/i,
  'raw spacing value': /\b(gap|rowGap|columnGap|padding\w*|margin\w*|borderRadius)\s*:[^,;}]*\d/,
  'inline style object': /\b(style|contentContainerStyle)=\{\{/,
};

// Stricter for type: only tokens.ts sets it, so a font or size change is a one-file edit.
const TEXT_PROP = /\b(font(Family|Size|Weight|Variant|Style)|lineHeight|letterSpacing)\s*:/;

const violations = (source: string) =>
  source.split('\n').flatMap((line, i) =>
    Object.entries(RULES)
      .filter(([, pattern]) => pattern.test(line))
      .map(([rule]) => `${i + 1}: ${rule}: ${line.trim()}`)
  );

const sources = (dir: string) =>
  readdirSync(join(ROOT, dir), { recursive: true, encoding: 'utf8' })
    .filter((f) => /\.tsx?$/.test(f))
    .map((f) => join(dir, f));
const files = UI_DIRS.flatMap(sources);

describe('style tokens', () => {
  it('recognises each kind of violation, and accepts tokens', () => {
    expect(violations(`color: '#fff'`)).toHaveLength(1);
    expect(violations('paddingVertical: spacing.sm + 4,')).toHaveLength(1);
    expect(violations('<View style={{ flex: 1 }} />')).toHaveLength(1);
    expect(violations('gap: spacing.sm, borderRadius: radius.md, color: colors.text')).toEqual([]);
  });

  it.each(files)('%s uses theme tokens', (file) => {
    expect(violations(readFileSync(join(ROOT, file), 'utf8'))).toEqual([]);
  });

  it('only tokens.ts sets font, size or weight', () => {
    const offenders = sources('src')
      .filter((f) => f !== join('src', 'core', 'theme', 'tokens.ts') && !f.includes(join('phaser', 'generated')))
      .filter((f) => TEXT_PROP.test(readFileSync(join(ROOT, f), 'utf8')));
    expect(offenders).toEqual([]);
  });
});
