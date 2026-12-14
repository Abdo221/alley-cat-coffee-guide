import { z } from 'zod';
import type { Drink } from '../../model/drink';
import type { Guide, GuideNode, GuideOption } from '../../model/guide';
import { duplicatesIn, idSchema } from './common';

const drinkSchema: z.ZodType<Drink> = z.object({
  id: idSchema,
  name: z.string().min(1),
  kind: idSchema,
  priceCents: z.number().int().nonnegative().nullable(),
  volumeMl: z.number().int().positive().optional(),
  tags: z.array(idSchema),
  notes: z.array(idSchema),
  process: idSchema.optional(),
  tone: idSchema.optional(),
});

export const drinksFileSchema = z
  .object({ drinks: z.array(drinkSchema) })
  .superRefine(({ drinks }, context) => {
    for (const id of duplicatesIn(drinks.map((drink) => drink.id))) {
      context.addIssue({ code: 'custom', message: `drink id "${id}" is used twice` });
    }
  });

const optionSchema: z.ZodType<GuideOption> = z.object({
  id: idSchema,
  icon: z.string().min(1),
  tone: idSchema.optional(),
  nextNodeId: idSchema.optional(),
});

const nodeSchema: z.ZodType<GuideNode> = z.object({
  id: idSchema,
  layout: z.enum(['list', 'grid']).optional(),
  options: z.array(optionSchema).min(1),
});

export const guideSchema: z.ZodType<Guide> = z
  .object({ firstNodeId: idSchema, nodes: z.array(nodeSchema).min(1) })
  .superRefine((guide, context) => {
    for (const problem of guideProblems(guide)) {
      context.addIssue({ code: 'custom', message: problem });
    }
  });

/** Links inside the guide that lead nowhere, and answers that are defined twice. */
function guideProblems(guide: Guide): string[] {
  const nodeIds = new Set(guide.nodes.map((node) => node.id));
  const options = guide.nodes.flatMap((node) => node.options);
  const brokenLinks = options.filter(
    (option) => option.nextNodeId !== undefined && !nodeIds.has(option.nextNodeId),
  );

  return [
    ...(nodeIds.has(guide.firstNodeId) ? [] : [`firstNodeId "${guide.firstNodeId}" is not a node`]),
    ...brokenLinks.map((option) => `option "${option.id}" leads to unknown node "${option.nextNodeId}"`),
    ...duplicatesIn(options.map((option) => option.id)).map((id) => `option id "${id}" is used twice`),
  ];
}
