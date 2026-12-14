export type DrinkId = string;

/** A label that places a drink in the guide, for example "filter" or "fruity". */
export type Tag = string;

/** A word explained in the glossary: a tasting note or a processing method. */
export type TermId = string;

/** The kind of drink, for example "filter" or "milk". */
export type KindId = string;

/** The name of a colour accent, for example "fruity". */
export type Tone = string;

export interface Drink {
  id: DrinkId;
  /** The name on the menu. Used for ordering, so it is never translated. */
  name: string;
  kind: KindId;
  /** Null when the menu gives no price. */
  priceCents: number | null;
  volumeMl?: number;
  tags: Tag[];
  notes: TermId[];
  process?: TermId;
  tone?: Tone;
}

export interface PriceRange {
  minCents: number;
  maxCents: number;
}
