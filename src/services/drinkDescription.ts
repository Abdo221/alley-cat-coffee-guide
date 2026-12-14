import type { Drink } from '../model/drink';
import type { TermText } from '../model/text';
import type { Texts } from './textService';

/** A drink explained in the guest's language: what it is, how it tastes and what is in it. */
export interface DrinkDescription {
  kindLabel: string;
  volume: string | null;
  summary: string;
  tip: string | null;
  tastingNotes: TermText[];
  process: TermText | null;
  inside: string;
}

export function describeDrink(drink: Drink, texts: Texts): DrinkDescription {
  const text = texts.menu.drink(drink.id);
  return {
    kindLabel: texts.menu.kind(drink.kind).label,
    volume: drink.volumeMl === undefined ? null : texts.ui.text('drink.volume', { volume: drink.volumeMl }),
    summary: text.summary,
    tip: text.tip ?? null,
    tastingNotes: drink.notes.map((note) => texts.menu.term(note)),
    process: drink.process === undefined ? null : texts.menu.term(drink.process),
    inside: insideOf(drink, texts),
  };
}

/** What the drink is made of, from the most specific text the menu has. Tasting notes are never ingredients. */
function insideOf(drink: Drink, texts: Texts): string {
  const recipe =
    texts.menu.drink(drink.id).inside ??
    texts.menu.kind(drink.kind).inside ??
    texts.ui.text('drink.insideUnknown');
  return drink.notes.length > 0 ? `${recipe} ${texts.ui.text('drink.notIngredients')}` : recipe;
}
