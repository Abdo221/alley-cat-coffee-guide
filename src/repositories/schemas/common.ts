import { z } from 'zod';

/** Ids are lowercase words joined by dashes, so they are safe in addresses and file names. */
export const idSchema = z
  .string()
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'use lowercase letters, digits and dashes');

export function duplicatesIn(values: string[]): string[] {
  const repeated = values.filter((value, index) => values.indexOf(value) !== index);
  return [...new Set(repeated)];
}
