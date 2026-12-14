import type { DrinkId, KindId, TermId } from './drink';
import type { NodeId, OptionId } from './guide';

/** Screen text for one language: nested groups of templates such as "Table {table}". */
export interface UiText {
  [key: string]: UiEntry;
}

export type UiEntry = string | PluralForms | UiText;

/** One template per plural category of the language; "other" is always required. */
export interface PluralForms {
  zero?: string;
  one?: string;
  two?: string;
  few?: string;
  many?: string;
  other: string;
}

/** Menu text for one language, keyed by the ids used in the menu files. */
export interface MenuText {
  nodes: Record<NodeId, NodeText>;
  options: Record<OptionId, OptionText>;
  kinds: Record<KindId, KindText>;
  drinks: Record<DrinkId, DrinkText>;
  glossary: Record<TermId, TermText>;
}

export interface NodeText {
  question: string;
  helper?: string;
  note?: string;
  tip?: TipText;
}

export interface OptionText {
  label: string;
  description: string;
  badge?: string;
  listTitle?: string;
  listHelper?: string;
  listTip?: TipText;
}

export interface KindText {
  label: string;
  inside?: string;
}

export interface DrinkText {
  summary: string;
  tip?: string;
  inside?: string;
  orderPhrase?: string;
}

export interface TermText {
  term: string;
  meaning: string;
}

export interface TipText {
  lead: string;
  text: string;
}
