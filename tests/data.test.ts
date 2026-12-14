import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { ZodType } from 'zod';
import type { Guide, NodeId, OptionId } from '../src/model/guide';
import type { PluralForms, UiEntry, UiText } from '../src/model/text';
import { parseFile } from '../src/repositories/readFile';
import { appConfigSchema } from '../src/repositories/schemas/configSchema';
import { drinksFileSchema, guideSchema } from '../src/repositories/schemas/menuSchemas';
import { menuTextSchema, uiTextSchema } from '../src/repositories/schemas/textSchemas';
import { drinksWithAllTags } from '../src/services/drinkMatching';
import { ICON_SHAPES } from '../src/views/components/iconShapes';

/*
 * Checks the files in public/ the way the app reads them, plus what no single file can check
 * on its own: that every answer leads to drinks, and that every language explains every word.
 * Run `npm test` after any change to the menu, the texts or the config.
 */

const PUBLIC = new URL('../public/', import.meta.url);
const SOURCE = new URL('../src/', import.meta.url);

const config = parseFile(appConfigSchema, readJson('config/app.json'), 'config/app.json');
const { drinks } = dataFile(drinksFileSchema, 'menu/drinks.json');
const guide = dataFile(guideSchema, 'menu/guide.json');
const options = guide.nodes.flatMap((node) => node.options);
const defaultUi = dataFile(uiTextSchema, `locales/${config.defaultLanguage}/ui.json`);

describe('the menu', () => {
  it('leads every answer in the guide to at least one drink', () => {
    const emptyAnswers = answerPaths(guide)
      .filter(({ answers }) => drinksWithAllTags(drinks, answers).length === 0)
      .map(({ answers }) => answers.join(' → '));

    expect(emptyAnswers).toEqual([]);
  });

  it('lets a guest find every drink by answering the questions', () => {
    const drinkLists = answerPaths(guide).filter((path) => path.showsDrinks);
    const unreachable = drinks.filter(
      (drink) => !drinkLists.some(({ answers }) => answers.every((tag) => drink.tags.includes(tag))),
    );

    expect(unreachable.map((drink) => drink.id)).toEqual([]);
  });

  it('never asks the same question twice on one path', () => {
    expect(loopsIn(guide)).toEqual([]);
  });

  it('names only icons the app can draw', () => {
    const unknown = options.map((option) => option.icon).filter((icon) => !(icon in ICON_SHAPES));
    expect(unknown).toEqual([]);
  });

  it('names only tones the app has colours for', () => {
    const coloured = new Set(tonesIn(readText(new URL('views/styles/tones.css', SOURCE))));
    const named = [...options.map((option) => option.tone), ...drinks.map((drink) => drink.tone)];
    const uncoloured = unique(named.filter(isDefined)).filter((tone) => !coloured.has(tone));

    expect(uncoloured).toEqual([]);
  });
});

describe('the screen text', () => {
  it(`has every text the code asks for in the default language (${config.defaultLanguage})`, () => {
    const missing = textRequestsInCode().filter(({ key, plural }) => {
      const entry = entryAt(defaultUi, key);
      return plural ? !isPlural(entry) : typeof entry !== 'string';
    });

    expect(missing.map(({ key }) => key)).toEqual([]);
  });
});

describe.each(config.languages)('the $label language ($code)', ({ code, locale }) => {
  const ui = dataFile(uiTextSchema, `locales/${code}/ui.json`);
  const menu = dataFile(menuTextSchema, `locales/${code}/menu.json`);

  it('has every screen text of the default language, with the same {placeholders}', () => {
    expect(placeholdersByKey(ui)).toEqual(placeholdersByKey(defaultUi));
  });

  it('names every question, answer, kind of drink and drink', () => {
    const missing = [
      ...missingIds('nodes', menu.nodes, guide.nodes.map((node) => node.id)),
      ...missingIds('options', menu.options, options.map((option) => option.id)),
      ...missingIds('kinds', menu.kinds, unique(drinks.map((drink) => drink.kind))),
      ...missingIds('drinks', menu.drinks, drinks.map((drink) => drink.id)),
    ];

    expect(missing).toEqual([]);
  });

  it('explains every tasting word and process on the menu', () => {
    const words = unique(drinks.flatMap((drink) => [...drink.notes, drink.process].filter(isDefined)));
    expect(missingIds('glossary', menu.glossary, words)).toEqual([]);
  });

  it('uses a locale that can show prices and plurals', () => {
    expect(() => new Intl.NumberFormat(locale, { style: 'currency', currency: config.currency })).not.toThrow();
    expect(() => new Intl.PluralRules(locale)).not.toThrow();
  });
});

// ——— Reading the files ———

function readText(url: URL): string {
  return readFileSync(url, 'utf8');
}

function readJson(path: string): unknown {
  return JSON.parse(readText(new URL(path, PUBLIC)));
}

/** A file in the data folder the config points to, checked against the same schema the app uses. */
function dataFile<T>(schema: ZodType<T>, file: string): T {
  return parseFile(schema, readJson(`${config.dataBaseUrl}/${file}`), file);
}

// ——— Walking the guide ———

interface AnswerPath {
  answers: OptionId[];
  /** True when the guide lists drinks after the last answer instead of asking another question. */
  showsDrinks: boolean;
}

/** Every way through the guide, one answer at a time. */
function answerPaths(guide: Guide, nodeId: NodeId = guide.firstNodeId, before: OptionId[] = []): AnswerPath[] {
  const node = guide.nodes.find((candidate) => candidate.id === nodeId);
  if (!node || before.length > guide.nodes.length) return [];

  return node.options.flatMap((option) => {
    const answers = [...before, option.id];
    if (!option.nextNodeId) return [{ answers, showsDrinks: true }];
    return [{ answers, showsDrinks: false }, ...answerPaths(guide, option.nextNodeId, answers)];
  });
}

/** Paths through the guide that come back to a question already asked, such as "drink → coffee → drink". */
function loopsIn(guide: Guide, nodeId: NodeId = guide.firstNodeId, asked: NodeId[] = []): string[] {
  if (asked.includes(nodeId)) return [[...asked, nodeId].join(' → ')];
  const node = guide.nodes.find((candidate) => candidate.id === nodeId);

  return (node?.options ?? []).flatMap((option) =>
    option.nextNodeId ? loopsIn(guide, option.nextNodeId, [...asked, nodeId]) : [],
  );
}

// ——— Reading the texts ———

function missingIds(group: string, texts: Record<string, unknown>, ids: string[]): string[] {
  return ids.filter((id) => !Object.hasOwn(texts, id)).map((id) => `${group}.${id}`);
}

/** Each screen text with the placeholders it uses, such as "frame.table" → "{table}". */
function placeholdersByKey(ui: UiText, prefix = ''): Record<string, string> {
  return Object.fromEntries(
    Object.entries(ui).flatMap(([name, entry]) => {
      const key = prefix + name;
      if (typeof entry === 'string') return [[key, placeholdersIn(entry)]];
      if (isPlural(entry)) return [[key, placeholdersIn(entry.other)]];
      return Object.entries(placeholdersByKey(entry, `${key}.`));
    }),
  );
}

function placeholdersIn(template: string): string {
  return unique([...template.matchAll(/\{\w+\}/g)].map(([placeholder]) => placeholder))
    .sort()
    .join(' ');
}

function entryAt(ui: UiText, key: string): UiEntry | undefined {
  let entry: UiEntry | undefined = ui;
  for (const part of key.split('.')) {
    entry = typeof entry === 'object' && !isPlural(entry) ? entry[part] : undefined;
  }
  return entry;
}

function isPlural(entry: UiEntry | undefined): entry is PluralForms {
  return typeof entry === 'object' && typeof entry.other === 'string';
}

// ——— Reading the code ———

/** The screen text keys the code asks for, such as text('order.title') or count('guide.drinkCount', n). */
function textRequestsInCode(): { key: string; plural: boolean }[] {
  return sourceFiles(SOURCE).flatMap((file) =>
    [...readText(file).matchAll(/\.(text|count)\(\s*'([\w.]+)'/g)].map(([, call, key]) => ({
      key: key ?? '',
      plural: call === 'count',
    })),
  );
}

function sourceFiles(folder: URL): URL[] {
  return readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    if (entry.isDirectory()) return sourceFiles(new URL(`${entry.name}/`, folder));
    return /\.tsx?$/.test(entry.name) ? [new URL(entry.name, folder)] : [];
  });
}

/** Tone names that tones.css gives colours, from selectors such as [data-tone='nutty']. */
function tonesIn(css: string): string[] {
  return [...css.matchAll(/\[data-tone='([\w-]+)'\]/g)].map(([, tone]) => tone ?? '');
}

// ——— Small helpers ———

function unique<T>(values: T[]): T[] {
  return [...new Set(values)];
}

function isDefined<T>(value: T | undefined): value is T {
  return value !== undefined;
}
