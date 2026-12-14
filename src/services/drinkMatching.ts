import type { Drink, PriceRange, Tag } from '../model/drink';

/** The drinks that carry every one of the given tags. No tags means every drink. */
export function drinksWithAllTags(drinks: Drink[], tags: Tag[]): Drink[] {
  return drinks.filter((drink) => tags.every((tag) => drink.tags.includes(tag)));
}

/** The lowest and highest known price, or null when none of the drinks has a price. */
export function priceRangeOf(drinks: Drink[]): PriceRange | null {
  const prices = drinks.map((drink) => drink.priceCents).filter(isKnownPrice);
  if (prices.length === 0) return null;
  return { minCents: Math.min(...prices), maxCents: Math.max(...prices) };
}

function isKnownPrice(price: number | null): price is number {
  return price !== null;
}
