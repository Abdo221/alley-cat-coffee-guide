import type { AppConfig, LanguageCode, LanguageSetting } from '../model/config';

/** Who is ordering: the language they read and the table they sit at (the QR code sets it). */
export interface Session {
  language: LanguageSetting;
  table: number | null;
}

export interface SessionService {
  cafeName(): string;
  languages(): LanguageSetting[];
  /** Reads the session from the address, for example "?table=7&lang=en". */
  sessionFrom(search: string): Session;
  /** The same address with another language. */
  searchWithLanguage(search: string, language: LanguageCode): string;
}

export function createSessionService(config: AppConfig): SessionService {
  return {
    cafeName: () => config.cafeName,
    languages: () => config.languages,
    sessionFrom(search) {
      const params = new URLSearchParams(search);
      return {
        language: languageFor(config, params.get(config.languageQueryParam)),
        table: tableNumberFrom(params.get(config.tableQueryParam)),
      };
    },
    searchWithLanguage(search, language) {
      const params = new URLSearchParams(search);
      params.set(config.languageQueryParam, language);
      return `?${params.toString()}`;
    },
  };
}

/** The language the guest asked for when the café offers it, otherwise the café's default. */
export function languageFor(config: AppConfig, requested: string | null): LanguageSetting {
  const offered = (code: string | null) => config.languages.find((language) => language.code === code);
  return offered(requested) ?? offered(config.defaultLanguage) ?? config.languages[0]!;
}

/** The table number from the QR code, or null when it is missing or not a positive whole number. */
export function tableNumberFrom(value: string | null): number | null {
  if (value === null || !/^\d+$/.test(value.trim())) return null;
  const table = Number(value);
  return table > 0 ? table : null;
}
