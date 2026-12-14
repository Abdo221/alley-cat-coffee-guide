import type { Drink } from '../model/drink';
import type { Guide } from '../model/guide';
import type { JsonSource } from './jsonSource';
import { loadOnce } from './loadOnce';
import { readFile } from './readFile';
import { drinksFileSchema, guideSchema } from './schemas/menuSchemas';

const DRINKS_FILE = 'menu/drinks.json';
const GUIDE_FILE = 'menu/guide.json';

/** The menu's structure: which drinks exist and how the guide leads to them. */
export interface MenuRepository {
  getDrinks(): Promise<Drink[]>;
  getGuide(): Promise<Guide>;
}

export function createMenuRepository(source: JsonSource): MenuRepository {
  return {
    getDrinks: loadOnce(async () => (await readFile(source, drinksFileSchema, DRINKS_FILE)).drinks),
    getGuide: loadOnce(() => readFile(source, guideSchema, GUIDE_FILE)),
  };
}
