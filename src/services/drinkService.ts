import type { Drink, DrinkId } from '../model/drink';
import type { MenuRepository } from '../repositories/menuRepository';

export interface DrinkService {
  /** The drink with this id, or null when the menu no longer has it. */
  drinkById(id: DrinkId): Promise<Drink | null>;
}

export function createDrinkService(menu: MenuRepository): DrinkService {
  return {
    async drinkById(id) {
      const drinks = await menu.getDrinks();
      return drinks.find((drink) => drink.id === id) ?? null;
    },
  };
}
