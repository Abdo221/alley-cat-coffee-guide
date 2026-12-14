import { useEffect } from 'react';

/** Shows the title in the browser tab and in the browser's history list. */
export function useDocumentTitle(title: string): void {
  useEffect(() => {
    document.title = title;
  }, [title]);
}
