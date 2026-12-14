import type { LanguageCode } from '../model/config';
import type { MenuText, UiText } from '../model/text';
import type { JsonSource } from './jsonSource';
import { loadOncePerKey } from './loadOnce';
import { readFile } from './readFile';
import { menuTextSchema, uiTextSchema } from './schemas/textSchemas';

/** Screen text and menu text, one folder per language: locales/<language>/. */
export interface TextRepository {
  getUiText(language: LanguageCode): Promise<UiText>;
  getMenuText(language: LanguageCode): Promise<MenuText>;
}

export function createTextRepository(source: JsonSource): TextRepository {
  return {
    getUiText: loadOncePerKey((language) =>
      readFile(source, uiTextSchema, `locales/${language}/ui.json`),
    ),
    getMenuText: loadOncePerKey((language) =>
      readFile(source, menuTextSchema, `locales/${language}/menu.json`),
    ),
  };
}
