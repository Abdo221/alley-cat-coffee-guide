import type { DrinkId, KindId, TermId } from '../model/drink';
import type { NodeId, OptionId } from '../model/guide';
import type { DrinkText, KindText, MenuText, NodeText, OptionText, TermText } from '../model/text';

/**
 * Menu text in one language. A missing translation falls back to the id, so a gap shows on
 * screen instead of breaking it. The data tests catch gaps before they reach a guest.
 */
export interface MenuCatalog {
  node(id: NodeId): NodeText;
  option(id: OptionId): OptionText;
  kind(id: KindId): KindText;
  drink(id: DrinkId): DrinkText;
  term(id: TermId): TermText;
}

export function createMenuCatalog(menu: MenuText): MenuCatalog {
  return {
    node: (id) => menu.nodes[id] ?? { question: id },
    option: (id) => menu.options[id] ?? { label: id, description: '' },
    kind: (id) => menu.kinds[id] ?? { label: id },
    drink: (id) => menu.drinks[id] ?? { summary: '' },
    term: (id) => menu.glossary[id] ?? { term: id, meaning: '' },
  };
}
