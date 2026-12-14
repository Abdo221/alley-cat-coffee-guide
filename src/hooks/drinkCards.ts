import type { Drink } from '../model/drink';
import type { Origin } from '../model/route';
import { hashOf } from '../services/navigation';
import type { PriceFormatter } from '../services/priceService';
import type { Texts } from '../services/textService';

/** A drink in a list: just enough to compare it with the drinks around it. */
export interface DrinkCardModel {
  id: string;
  name: string;
  price: string;
  summary: string;
  chips: DrinkChip[];
  tone: string | null;
  href: string;
}

export interface DrinkChip {
  label: string;
  kind: 'process' | 'note';
}

export function drinkCard(drink: Drink, from: Origin, texts: Texts, prices: PriceFormatter): DrinkCardModel {
  return {
    id: drink.id,
    name: drink.name,
    price: priceLabel(drink.priceCents, texts, prices),
    summary: texts.menu.drink(drink.id).summary,
    chips: chipsFor(drink, texts),
    tone: drink.tone ?? null,
    href: hashOf({ screen: 'drink', from, drinkId: drink.id }),
  };
}

/** A drink's price, or a friendly line when the menu gives none. */
export function priceLabel(priceCents: number | null, texts: Texts, prices: PriceFormatter): string {
  return priceCents === null ? texts.ui.text('price.unknown') : prices.price(priceCents);
}

/** How the coffee was processed, then its tasting words: the words the guest can learn on the next screen. */
function chipsFor(drink: Drink, texts: Texts): DrinkChip[] {
  const process: DrinkChip[] = drink.process ? [{ label: texts.menu.term(drink.process).term, kind: 'process' }] : [];
  const notes: DrinkChip[] = drink.notes.map((note) => ({ label: texts.menu.term(note).term, kind: 'note' }));
  return [...process, ...notes];
}
