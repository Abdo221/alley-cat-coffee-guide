import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { LanguageCode, LanguageSetting } from '../model/config';
import { useServices } from './useServices';

/** The guest's session as screens see it: café, language and table, and a way to switch language. */
export interface SessionState {
  cafeName: string;
  language: LanguageSetting;
  languages: LanguageSetting[];
  table: number | null;
  switchLanguage(code: LanguageCode): void;
}

const SessionContext = createContext<SessionState | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const session = useSessionFromAddress();
  return <SessionContext.Provider value={session}>{children}</SessionContext.Provider>;
}

export function useSession(): SessionState {
  const session = useContext(SessionContext);
  if (session === null) throw new Error('useSession() needs a <SessionProvider> above it.');
  return session;
}

/** Reads the table and the language from the address (the QR code sets them) and keeps them in step. */
function useSessionFromAddress(): SessionState {
  const { session: sessions } = useServices();
  const [search, setSearch] = useState(() => window.location.search);
  const { language, table } = useMemo(() => sessions.sessionFrom(search), [sessions, search]);

  const switchLanguage = useCallback(
    (code: LanguageCode) => {
      const nextSearch = sessions.searchWithLanguage(search, code);
      const { pathname, hash } = window.location;
      window.history.replaceState(null, '', `${pathname}${nextSearch}${hash}`);
      setSearch(nextSearch);
    },
    [sessions, search],
  );

  useDocumentLanguage(language);

  return useMemo(
    () => ({
      cafeName: sessions.cafeName(),
      languages: sessions.languages(),
      language,
      table,
      switchLanguage,
    }),
    [sessions, language, table, switchLanguage],
  );
}

/** Keeps <html lang> and <html dir> in step, so right-to-left languages lay out correctly. */
function useDocumentLanguage(language: LanguageSetting): void {
  useEffect(() => {
    document.documentElement.lang = language.code;
    document.documentElement.dir = language.direction;
  }, [language]);
}
