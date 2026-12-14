import { describe, expect, it } from 'vitest';
import type { UiText } from '../src/model/text';
import { createTranslator, fill } from '../src/services/translator';

const ui: UiText = {
  order: { sentence: 'I’d like {item}, please.' },
  drinks: { one: '{count} drink', other: '{count} drinks' },
  table: 'Table {table}',
};

describe('the translator', () => {
  const english = createTranslator(ui, 'en-NL');

  it('fills in values', () => {
    expect(english.text('order.sentence', { item: 'a latte' })).toBe('I’d like a latte, please.');
  });

  it('picks the plural form the language needs', () => {
    expect(english.count('drinks', 1)).toBe('1 drink');
    expect(english.count('drinks', 13)).toBe('13 drinks');
  });

  it('shows the key itself when a text is missing, so the gap is visible', () => {
    expect(english.text('nothing.here')).toBe('nothing.here');
  });

  it('writes numbers the way the language does', () => {
    expect(createTranslator(ui, 'ar-EG').text('table', { table: 7 })).toBe('Table ٧');
  });

  it('leaves a placeholder without a value as it is', () => {
    expect(fill('Hello {name}', {})).toBe('Hello {name}');
  });
});
