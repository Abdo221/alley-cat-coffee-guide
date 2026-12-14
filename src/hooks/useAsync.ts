import { useEffect, useState } from 'react';

/** The state of something that loads: waiting, ready with a value, or failed with a reason. */
export type Loadable<T> =
  | { status: 'loading' }
  | { status: 'ready'; value: T }
  | { status: 'failed'; error: Error };

/**
 * Runs an async load, again whenever one of its inputs changes, and reports where it stands.
 * The caller lists the inputs, because `load` is a new function on every render.
 */
export function useAsync<T>(load: () => Promise<T>, inputs: readonly unknown[]): Loadable<T> {
  const [state, setState] = useState<Loadable<T>>({ status: 'loading' });

  useEffect(() => {
    let stillWanted = true;
    setState({ status: 'loading' });

    load().then(
      (value) => stillWanted && setState({ status: 'ready', value }),
      (error: unknown) => stillWanted && setState({ status: 'failed', error: asError(error) }),
    );

    return () => {
      stillWanted = false;
    };
  }, inputs);

  return state;
}

function asError(error: unknown): Error {
  return error instanceof Error ? error : new Error(String(error));
}
