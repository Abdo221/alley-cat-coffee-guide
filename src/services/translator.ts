import type { PluralForms, UiEntry, UiText } from '../model/text';

export type Values = Record<string, string | number>;

/** Turns a key such as "order.sentence" into text in one language. */
export interface Translator {
  text(key: string, values?: Values): string;
  /** Picks the plural form that fits the count: "1 drink", "13 drinks". */
  count(key: string, count: number, values?: Values): string;
}

/** A missing key shows up as the key itself, so a gap is visible instead of silent. */
export function createTranslator(ui: UiText, locale: string): Translator {
  const pluralRules = new Intl.PluralRules(locale);
  const numbers = new Intl.NumberFormat(locale);
  const fillIn = (template: string, values: Values) => fill(template, values, (n) => numbers.format(n));

  return {
    text(key, values = {}) {
      const entry = entryAt(ui, key);
      return typeof entry === 'string' ? fillIn(entry, values) : key;
    },
    count(key, count, values = {}) {
      const entry = entryAt(ui, key);
      if (!isPlural(entry)) return key;
      const template = entry[pluralRules.select(count)] ?? entry.other;
      return fillIn(template, { ...values, count });
    },
  };
}

/** Replaces each {name} with its value. A name without a value stays as it is, so it is easy to spot. */
export function fill(
  template: string,
  values: Values,
  formatNumber: (value: number) => string = String,
): string {
  return template.replace(/\{(\w+)\}/g, (placeholder, name: string) => {
    const value = values[name];
    if (value === undefined) return placeholder;
    return typeof value === 'number' ? formatNumber(value) : value;
  });
}

function entryAt(ui: UiText, key: string): UiEntry | undefined {
  let entry: UiEntry | undefined = ui;
  for (const part of key.split('.')) {
    entry = isGroup(entry) ? entry[part] : undefined;
  }
  return entry;
}

function isPlural(entry: UiEntry | undefined): entry is PluralForms {
  return typeof entry === 'object' && typeof entry.other === 'string';
}

function isGroup(entry: UiEntry | undefined): entry is UiText {
  return typeof entry === 'object' && !isPlural(entry);
}
