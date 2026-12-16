import { stylesFor, type Colors } from '@/core/theme/themedStyles';
import { palette } from '@/core/theme/tokens';

describe('stylesFor', () => {
  const make = jest.fn((c: Colors) => ({ card: { backgroundColor: c.surface, borderColor: c.border } }));
  beforeEach(() => make.mockClear());

  it('builds styles from the palette of the requested scheme', () => {
    expect(stylesFor(make, 'light').card.backgroundColor).toBe(palette.light.surface);
    expect(stylesFor(make, 'dark').card.backgroundColor).toBe(palette.dark.surface);
  });

  it('builds each scheme once and returns the same object afterwards', () => {
    const fresh = jest.fn((c: Colors) => ({ text: { color: c.text } }));
    const first = stylesFor(fresh, 'dark');
    expect(stylesFor(fresh, 'dark')).toBe(first);
    expect(stylesFor(fresh, 'light')).not.toBe(first);
    expect(fresh).toHaveBeenCalledTimes(2);
  });

  it('keeps separate caches per style factory', () => {
    const other = (c: Colors) => ({ card: { backgroundColor: c.background, borderColor: c.border } });
    expect(stylesFor(other, 'light').card.backgroundColor).toBe(palette.light.background);
    expect(stylesFor(make, 'light').card.backgroundColor).toBe(palette.light.surface);
  });
});
