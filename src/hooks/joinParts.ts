/** Joins the parts that exist: ["Filter coffee", null] becomes "Filter coffee". */
export function joinParts(parts: (string | null)[], separator = ' · '): string {
  return parts.filter((part): part is string => part !== null).join(separator);
}
