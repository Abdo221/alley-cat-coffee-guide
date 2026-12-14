import { useSession } from './useSession';

export interface LanguageChoice {
  code: string;
  label: string;
  selected: boolean;
  choose(): void;
}

/** The languages the café offers. Empty when there is only one, since there is nothing to switch. */
export function useLanguageSwitch(): LanguageChoice[] {
  const { languages, language, switchLanguage } = useSession();
  if (languages.length < 2) return [];

  return languages.map((option) => ({
    code: option.code,
    label: option.label,
    selected: option.code === language.code,
    choose: () => switchLanguage(option.code),
  }));
}
