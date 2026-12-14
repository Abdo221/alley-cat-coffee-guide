import type { Drink } from '../model/drink';
import type { Texts } from './textService';

/** What the guest shows at the counter. */
export interface OrderSummary {
  /** A full sentence in the guest's language: "I’d like the Esayas Beriso filter coffee, please." */
  sentence: string;
  /** A short line for staff, with the name as it is on the menu: "Table 7 · Ethiopia, Esayas Beriso". */
  message: string;
}

export function summarizeOrder(drink: Drink, table: number | null, texts: Texts): OrderSummary {
  const item = texts.menu.drink(drink.id).orderPhrase ?? drink.name;
  return {
    sentence: texts.ui.text('order.sentence', { item }),
    message:
      table === null
        ? drink.name
        : texts.ui.text('order.messageWithTable', { table, name: drink.name }),
  };
}
