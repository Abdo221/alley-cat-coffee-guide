import { describe, expect, it } from 'vitest';
import type { Drink } from '../src/model/drink';
import type { MenuText, UiText } from '../src/model/text';
import { describeDrink } from '../src/services/drinkDescription';
import { createMenuCatalog } from '../src/services/menuCatalog';
import { summarizeOrder } from '../src/services/orderService';
import type { Texts } from '../src/services/textService';
import { createTranslator } from '../src/services/translator';

const ui: UiText = {
  order: { sentence: 'I’d like {item}, please.', messageWithTable: 'Table {table} · {name}' },
  drink: { insideUnknown: 'Ask the barista.', notIngredients: 'Notes are not ingredients.', volume: '{volume} ml' },
};

const menu: MenuText = {
  nodes: {},
  options: {},
  kinds: { filter: { label: 'Filter coffee', inside: 'Coffee + water.' }, special: { label: 'Special' } },
  drinks: {
    esayas: { summary: 'Peach · berries · tea', orderPhrase: 'the Esayas Beriso filter coffee' },
    cacao: { summary: 'Cacao · milk', inside: 'Cacao and milk.' },
  },
  glossary: { peach: { term: 'Peach', meaning: 'Soft, fragrant stone fruit.' } },
};

const texts: Texts = { ui: createTranslator(ui, 'en-NL'), menu: createMenuCatalog(menu) };

const esayas: Drink = {
  id: 'esayas',
  name: 'Ethiopia, Esayas Beriso',
  kind: 'filter',
  priceCents: 500,
  volumeMl: 250,
  tags: [],
  notes: ['peach'],
};

const cacao: Drink = { id: 'cacao', name: 'Barista cacao', kind: 'special', priceCents: 480, tags: [], notes: [] };
const mystery: Drink = { id: 'mystery', name: 'Mystery drink', kind: 'special', priceCents: null, tags: [], notes: [] };

describe('the order summary', () => {
  it('speaks the guest’s language, and gives staff the name on the menu', () => {
    expect(summarizeOrder(esayas, 7, texts)).toEqual({
      sentence: 'I’d like the Esayas Beriso filter coffee, please.',
      message: 'Table 7 · Ethiopia, Esayas Beriso',
    });
  });

  it('uses the menu name when the language has no phrase for the drink', () => {
    expect(summarizeOrder(cacao, 7, texts).sentence).toBe('I’d like Barista cacao, please.');
  });

  it('leaves out the table when the guest did not scan a table code', () => {
    expect(summarizeOrder(esayas, null, texts).message).toBe('Ethiopia, Esayas Beriso');
  });
});

describe('describing a drink', () => {
  it('explains its tasting words and says they are not ingredients', () => {
    const description = describeDrink(esayas, texts);
    expect(description.tastingNotes).toEqual([{ term: 'Peach', meaning: 'Soft, fragrant stone fruit.' }]);
    expect(description.volume).toBe('250 ml');
    expect(description.inside).toBe('Coffee + water. Notes are not ingredients.');
  });

  it('takes what is inside from the drink, then its kind, then a general answer', () => {
    expect(describeDrink(cacao, texts).inside).toBe('Cacao and milk.');
    expect(describeDrink(mystery, texts).inside).toBe('Ask the barista.');
  });
});
