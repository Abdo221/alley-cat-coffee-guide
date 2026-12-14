import type { PriceRange } from '../model/drink';

export interface PriceFormatter {
  price(cents: number): string;
  /** "€4.20–€4.40", or one price when the range holds only one. */
  range(range: PriceRange): string;
}

export interface PriceService {
  formatterFor(locale: string): PriceFormatter;
}

export function createPriceService(currency: string): PriceService {
  return { formatterFor: (locale) => createPriceFormatter(currency, locale) };
}

export function createPriceFormatter(currency: string, locale: string): PriceFormatter {
  const money = new Intl.NumberFormat(locale, { style: 'currency', currency });
  const price = (cents: number) => money.format(cents / 100);

  return {
    price,
    range: ({ minCents, maxCents }) =>
      minCents === maxCents ? price(minCents) : `${price(minCents)}–${price(maxCents)}`,
  };
}
