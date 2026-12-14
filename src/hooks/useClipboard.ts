import { useCallback, useState } from 'react';

/** Copies text and remembers that it did, so a button can say "Copied". */
export function useClipboard(): { copied: boolean; copy(text: string): void } {
  const [copied, setCopied] = useState(false);

  const copy = useCallback((text: string) => {
    navigator.clipboard?.writeText(text).then(
      () => setCopied(true),
      () => setCopied(false),
    );
  }, []);

  return { copied, copy };
}
