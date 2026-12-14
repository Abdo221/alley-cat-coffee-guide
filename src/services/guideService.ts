import type { Drink, PriceRange } from '../model/drink';
import type { Guide, GuideNode, GuideOption, NodeId, OptionId } from '../model/guide';
import type { MenuRepository } from '../repositories/menuRepository';
import { drinksWithAllTags, priceRangeOf } from './drinkMatching';

/** What the guide shows after a series of answers: the next question, or the drinks that fit. */
export type GuideStep =
  | { kind: 'question'; node: GuideNode; choices: GuideChoice[] }
  | { kind: 'drinks'; answer: GuideOption; drinks: Drink[] }
  | { kind: 'unknown' };

/** An answer to the current question, with what choosing it would leave. */
export interface GuideChoice {
  option: GuideOption;
  drinkCount: number;
  priceRange: PriceRange | null;
}

/** One group of the full menu: an answer to the first question and every drink under it. */
export interface MenuSection {
  option: GuideOption;
  drinks: Drink[];
}

export interface GuideService {
  stepFor(answers: OptionId[]): Promise<GuideStep>;
  menuSections(): Promise<MenuSection[]>;
  drinkCount(): Promise<number>;
}

export function createGuideService(menu: MenuRepository): GuideService {
  return {
    async stepFor(answers) {
      const [guide, drinks] = await Promise.all([menu.getGuide(), menu.getDrinks()]);
      return resolveStep(guide, drinks, answers);
    },
    async menuSections() {
      const [guide, drinks] = await Promise.all([menu.getGuide(), menu.getDrinks()]);
      return sectionsOf(guide, drinks);
    },
    async drinkCount() {
      return (await menu.getDrinks()).length;
    },
  };
}

/** Follows the guest's answers through the guide and decides what comes next. */
export function resolveStep(guide: Guide, drinks: Drink[], answers: OptionId[]): GuideStep {
  const position = walk(guide, answers);
  if (position === null) return { kind: 'unknown' };

  const fitting = drinksWithAllTags(drinks, answers);
  if (position.nextNode) {
    return { kind: 'question', node: position.nextNode, choices: choicesAt(position.nextNode, fitting) };
  }
  if (position.lastAnswer) {
    return { kind: 'drinks', answer: position.lastAnswer, drinks: fitting };
  }
  return { kind: 'unknown' };
}

interface Position {
  nextNode?: GuideNode;
  lastAnswer?: GuideOption;
}

/** Where the answers lead, or null when an answer does not belong to the question it answers. */
function walk(guide: Guide, answers: OptionId[]): Position | null {
  let position: Position = { nextNode: nodeById(guide, guide.firstNodeId) };

  for (const answer of answers) {
    const option = position.nextNode?.options.find((candidate) => candidate.id === answer);
    if (!option) return null;
    position = {
      lastAnswer: option,
      nextNode: option.nextNodeId ? nodeById(guide, option.nextNodeId) : undefined,
    };
  }
  return position;
}

/** Each answer with the drinks it would leave, so the guest sees what a choice means before making it. */
function choicesAt(node: GuideNode, drinksSoFar: Drink[]): GuideChoice[] {
  return node.options.map((option) => {
    const remaining = drinksWithAllTags(drinksSoFar, [option.id]);
    return { option, drinkCount: remaining.length, priceRange: priceRangeOf(remaining) };
  });
}

function sectionsOf(guide: Guide, drinks: Drink[]): MenuSection[] {
  const firstQuestion = nodeById(guide, guide.firstNodeId);
  return (firstQuestion?.options ?? []).map((option) => ({
    option,
    drinks: drinksWithAllTags(drinks, [option.id]),
  }));
}

function nodeById(guide: Guide, id: NodeId): GuideNode | undefined {
  return guide.nodes.find((node) => node.id === id);
}
