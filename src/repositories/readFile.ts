import type { ZodType } from 'zod';
import type { JsonSource } from './jsonSource';

/** Raised when a data file does not match the model. Lists every problem, so one fix pass is enough. */
export class DataFileError extends Error {
  constructor(file: string, problems: string[]) {
    super(`${file} does not match the expected format:\n- ${problems.join('\n- ')}`);
    this.name = 'DataFileError';
  }
}

/** Reads a JSON file and checks it against its schema before anyone else sees it. */
export async function readFile<T>(source: JsonSource, schema: ZodType<T>, file: string): Promise<T> {
  return parseFile(schema, await source.read(file), file);
}

export function parseFile<T>(schema: ZodType<T>, data: unknown, file: string): T {
  const result = schema.safeParse(data);
  if (result.success) return result.data;
  throw new DataFileError(file, result.error.issues.map(describeIssue));
}

/** "drinks.3.priceCents: expected number", so the owner can find the line to fix. */
function describeIssue(issue: { path: PropertyKey[]; message: string }): string {
  return issue.path.length > 0 ? `${issue.path.map(String).join('.')}: ${issue.message}` : issue.message;
}
