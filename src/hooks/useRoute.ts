import { useEffect, useMemo, useState } from 'react';
import type { Route } from '../model/route';
import { routeFromHash } from '../services/navigation';

export interface CurrentRoute {
  route: Route;
  /** The address itself; changes exactly when the screen changes. */
  address: string;
}

/** The current route, kept in step with the address bar, so the browser's back button works as well. */
export function useRoute(): CurrentRoute {
  const address = useLocationHash();
  return useMemo(() => ({ route: routeFromHash(address), address }), [address]);
}

function useLocationHash(): string {
  const [hash, setHash] = useState(() => window.location.hash);

  useEffect(() => {
    const update = () => setHash(window.location.hash);
    window.addEventListener('hashchange', update);
    return () => window.removeEventListener('hashchange', update);
  }, []);

  return hash;
}
