/** Where JSON files come from. The app reads them over HTTP; tests read the same files from disk. */
export interface JsonSource {
  read(path: string): Promise<unknown>;
}

/**
 * Reads JSON files served next to the app, for example from "./data".
 * It asks the server each time whether a file changed, so a menu edit shows on the guest's next visit.
 */
export function httpJsonSource(baseUrl: string): JsonSource {
  return {
    async read(path) {
      const response = await fetch(joinUrl(baseUrl, path), { cache: 'no-cache' });
      if (!response.ok) {
        throw new Error(`Could not load ${path}: the server answered ${response.status}.`);
      }
      return response.json();
    },
  };
}

function joinUrl(baseUrl: string, path: string): string {
  return `${baseUrl.replace(/\/+$/, '')}/${path.replace(/^\/+/, '')}`;
}
