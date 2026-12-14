/**
 * Loads a value the first time it is asked for and shares it with every later caller.
 * A failed load is forgotten, so the next call tries again.
 */
export function loadOnce<T>(load: () => Promise<T>): () => Promise<T> {
  const perKey = loadOncePerKey(() => load());
  return () => perKey('value');
}

/** Like loadOnce, with one shared value per key, for example one per language. */
export function loadOncePerKey<T>(load: (key: string) => Promise<T>): (key: string) => Promise<T> {
  const cache = new Map<string, Promise<T>>();

  return (key) => {
    const cached = cache.get(key);
    if (cached) return cached;

    const pending = load(key).catch((error: unknown) => {
      cache.delete(key);
      throw error;
    });
    cache.set(key, pending);
    return pending;
  };
}
