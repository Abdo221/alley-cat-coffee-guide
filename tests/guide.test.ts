import { describe, expect, it } from 'vitest';
import type { Drink } from '../src/model/drink';
import type { Guide } from '../src/model/guide';
import { drinksWithAllTags, priceRangeOf } from '../src/services/drinkMatching';
import { resolveStep } from '../src/services/guideService';

const guide: Guide = {
  firstNodeId: 'drink',
  nodes: [
    {
      id: 'drink',
      options: [
        { id: 'coffee', icon: 'cup', nextNodeId: 'coffee' },
        { id: 'tea', icon: 'leaf' },
      ],
    },
    {
      id: 'coffee',
      options: [
        { id: 'black', icon: 'cup' },
        { id: 'milk', icon: 'cup' },
      ],
    },
  ],
};

const drinks: Drink[] = [
  drink('espresso', ['coffee', 'black'], 400),
  drink('filter', ['coffee', 'black'], 500),
  drink('latte', ['coffee', 'milk'], 440),
  drink('chai', ['tea'], null),
];

describe('the guide', () => {
  it('asks the first question before any answer, showing what each answer leaves', () => {
    const step = resolveStep(guide, drinks, []);

    expect(step.kind).toBe('question');
    if (step.kind !== 'question') return;
    expect(step.choices.map((choice) => [choice.option.id, choice.drinkCount, choice.priceRange])).toEqual([
      ['coffee', 3, { minCents: 400, maxCents: 500 }],
      ['tea', 1, null],
    ]);
  });

  it('asks the next question after an answer that has one', () => {
    const step = resolveStep(guide, drinks, ['coffee']);
    expect(step.kind === 'question' && step.node.id).toBe('coffee');
  });

  it('lists the drinks that fit every answer once the questions run out', () => {
    const step = resolveStep(guide, drinks, ['coffee', 'black']);

    expect(step.kind).toBe('drinks');
    if (step.kind !== 'drinks') return;
    expect(step.answer.id).toBe('black');
    expect(step.drinks.map((d) => d.id)).toEqual(['espresso', 'filter']);
  });

  it('does not accept an answer to a question that was not asked', () => {
    expect(resolveStep(guide, drinks, ['milk']).kind).toBe('unknown');
    expect(resolveStep(guide, drinks, ['tea', 'black']).kind).toBe('unknown');
  });
});

describe('matching drinks', () => {
  it('keeps the drinks that carry every tag', () => {
    expect(drinksWithAllTags(drinks, ['coffee', 'milk']).map((d) => d.id)).toEqual(['latte']);
    expect(drinksWithAllTags(drinks, [])).toHaveLength(drinks.length);
  });

  it('ignores drinks without a price when working out a price range', () => {
    expect(priceRangeOf(drinks)).toEqual({ minCents: 400, maxCents: 500 });
    expect(priceRangeOf([drink('rotating', [], null)])).toBeNull();
  });
});

function drink(id: string, tags: string[], priceCents: number | null): Drink {
  return { id, name: id, kind: 'test', priceCents, tags, notes: [] };
}
