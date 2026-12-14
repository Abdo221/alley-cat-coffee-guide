import { describe, expect, it } from 'vitest';
import { createPriceFormatter } from '../src/services/priceService';

describe('prices', () => {
  const english = createPriceFormatter('EUR', 'en-NL');

  it('formats a price in the guest’s language', () => {
    expect(english.price(450)).toBe('€4.50');
    expect(createPriceFormatter('EUR', 'nl-NL').price(450)).toMatch(/€\s4,50/);
  });

  it('shows a range, or a single price when the range holds one', () => {
    expect(english.range({ minCents: 420, maxCents: 440 })).toBe('€4.20–€4.40');
    expect(english.range({ minCents: 520, maxCents: 520 })).toBe('€5.20');
  });
});
