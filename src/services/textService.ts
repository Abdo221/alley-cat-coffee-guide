import type { LanguageSetting } from '../model/config';
import type { TextRepository } from '../repositories/textRepository';
import { createMenuCatalog, type MenuCatalog } from './menuCatalog';
import { createTranslator, type Translator } from './translator';

/** Everything a screen needs to speak the guest's language. */
export interface Texts {
  ui: Translator;
  menu: MenuCatalog;
}

export interface TextService {
  textsFor(language: LanguageSetting): Promise<Texts>;
}

export function createTextService(repository: TextRepository): TextService {
  return {
    async textsFor(language) {
      const [ui, menu] = await Promise.all([
        repository.getUiText(language.code),
        repository.getMenuText(language.code),
      ]);
      return { ui: createTranslator(ui, language.locale), menu: createMenuCatalog(menu) };
    },
  };
}
