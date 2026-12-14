import { z } from 'zod';
import type { MenuText, PluralForms, TipText, UiText } from '../../model/text';

const pluralFormsSchema: z.ZodType<PluralForms> = z.strictObject({
  zero: z.string().optional(),
  one: z.string().optional(),
  two: z.string().optional(),
  few: z.string().optional(),
  many: z.string().optional(),
  other: z.string(),
});

export const uiTextSchema: z.ZodType<UiText> = z.lazy(() =>
  z.record(z.string(), z.union([z.string(), pluralFormsSchema, uiTextSchema])),
);

const tipSchema: z.ZodType<TipText> = z.object({ lead: z.string(), text: z.string() });

/** Menu text is keyed by the ids in the menu files, so any id may appear as a key. */
const textsById = <T extends z.ZodType>(text: T) => z.record(z.string(), text);

export const menuTextSchema: z.ZodType<MenuText> = z.object({
  nodes: textsById(
    z.object({
      question: z.string(),
      helper: z.string().optional(),
      note: z.string().optional(),
      tip: tipSchema.optional(),
    }),
  ),
  options: textsById(
    z.object({
      label: z.string(),
      description: z.string(),
      badge: z.string().optional(),
      listTitle: z.string().optional(),
      listHelper: z.string().optional(),
      listTip: tipSchema.optional(),
    }),
  ),
  kinds: textsById(z.object({ label: z.string(), inside: z.string().optional() })),
  drinks: textsById(
    z.object({
      summary: z.string(),
      tip: z.string().optional(),
      inside: z.string().optional(),
      orderPhrase: z.string().optional(),
    }),
  ),
  glossary: textsById(z.object({ term: z.string(), meaning: z.string() })),
});
