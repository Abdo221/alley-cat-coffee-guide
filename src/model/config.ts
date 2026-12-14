/** Settings that change how the app behaves, never what the menu contains. */
export interface AppConfig {
  cafeName: string;
  currency: string;
  defaultLanguage: LanguageCode;
  languages: LanguageSetting[];
  dataBaseUrl: string;
  tableQueryParam: string;
  languageQueryParam: string;
}

/** Matches a folder name under data/locales, for example "en". */
export type LanguageCode = string;

export interface LanguageSetting {
  code: LanguageCode;
  /** Shown in the language switch, written in the language itself. */
  label: string;
  /** BCP 47 tag used to format prices and numbers, for example "en-NL". */
  locale: string;
  direction: 'ltr' | 'rtl';
}
