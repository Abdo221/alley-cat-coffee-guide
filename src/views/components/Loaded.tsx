import type { ReactNode } from 'react';
import type { Loadable } from '../../hooks/useAsync';
import { FALLBACK_TEXT } from '../fallbackText';
import styles from './Loaded.module.css';

interface LoadedProps<T> {
  state: Loadable<T>;
  children: (value: T) => ReactNode;
}

/** Shows the screen once it has loaded: a quiet pulse while waiting, and what went wrong if it failed. */
export function Loaded<T>({ state, children }: LoadedProps<T>) {
  switch (state.status) {
    case 'loading':
      return <LoadingView />;
    case 'failed':
      return <FailureView error={state.error} />;
    case 'ready':
      return <>{children(state.value)}</>;
  }
}

function LoadingView() {
  return (
    <div className={styles.loading} aria-busy="true">
      <span className={styles.pulse} />
    </div>
  );
}

/** Also used before the app has started, so it relies only on the fallback text. */
export function FailureView({ error }: { error: unknown }) {
  return (
    <div className={styles.failure} role="alert">
      <h1 className={styles.title}>{FALLBACK_TEXT.failed}</h1>
      <pre className={styles.details}>{error instanceof Error ? error.message : String(error)}</pre>
      <button type="button" className={styles.retry} onClick={() => window.location.reload()}>
        {FALLBACK_TEXT.retry}
      </button>
    </div>
  );
}
