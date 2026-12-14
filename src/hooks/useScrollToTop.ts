import { useEffect } from 'react';

/** Starts each new screen at the top, the way a new page would. */
export function useScrollToTop(address: string): void {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [address]);
}
