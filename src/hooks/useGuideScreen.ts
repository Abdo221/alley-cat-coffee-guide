import type { OptionId } from '../model/guide';
import type { GuideChoice, GuideStep } from '../services/guideService';
import { hashOf } from '../services/navigation';
import type { PriceFormatter } from '../services/priceService';
import type { Texts } from '../services/textService';
import { drinkCard, type DrinkCardModel } from './drinkCards';
import { missingScreen, type MissingScreenModel } from './missingScreen';
import { frameFor, type FrameModel } from './screenFrame';
import { useAsync, type Loadable } from './useAsync';
import { useServices } from './useServices';
import { useSession, type SessionState } from './useSession';

export type GuideScreenModel = QuestionScreenModel | DrinkListScreenModel | MissingScreenModel;

export interface QuestionScreenModel {
  kind: 'question';
  frame: FrameModel;
  question: string;
  helper: string | null;
  note: string | null;
  tip: TipModel | null;
  layout: 'list' | 'grid';
  choices: ChoiceModel[];
}

export interface ChoiceModel {
  id: string;
  label: string;
  description: string;
  badge: string | null;
  /** What choosing it leaves: "4 drinks" … */
  drinkCount: string;
  /** … from "€5.00–€8.00", or null when none of them has a price on the menu. */
  prices: string | null;
  icon: string;
  tone: string | null;
  href: string;
}

export interface DrinkListScreenModel {
  kind: 'drinks';
  frame: FrameModel;
  title: string;
  helper: string | null;
  tip: TipModel | null;
  drinks: DrinkCardModel[];
}

export interface TipModel {
  lead: string;
  text: string;
}

export function useGuideScreen(answers: OptionId[]): Loadable<GuideScreenModel> {
  const services = useServices();
  const session = useSession();

  return useAsync(async () => {
    const [step, texts] = await Promise.all([
      services.guide.stepFor(answers),
      services.texts.textsFor(session.language),
    ]);
    const prices = services.prices.formatterFor(session.language.locale);
    return describeStep(step, { answers, session, texts, prices });
  }, [services, session, answers.join('/')]);
}

interface Context {
  answers: OptionId[];
  session: SessionState;
  texts: Texts;
  prices: PriceFormatter;
}

function describeStep(step: GuideStep, context: Context): GuideScreenModel {
  switch (step.kind) {
    case 'question':
      return describeQuestion(step, context);
    case 'drinks':
      return describeDrinkList(step, context);
    case 'unknown':
      return missingScreen(context.session, context.texts);
  }
}

function describeQuestion(step: Extract<GuideStep, { kind: 'question' }>, context: Context): QuestionScreenModel {
  const { answers, session, texts } = context;
  const text = texts.menu.node(step.node.id);
  return {
    kind: 'question',
    frame: frameFor({ screen: 'guide', answers }, session, texts, answers),
    question: text.question,
    helper: text.helper ?? null,
    note: text.note ?? null,
    tip: text.tip ?? null,
    layout: step.node.layout ?? 'list',
    choices: step.choices.map((choice) => describeChoice(choice, context)),
  };
}

function describeChoice({ option, drinkCount, priceRange }: GuideChoice, context: Context): ChoiceModel {
  const { answers, texts, prices } = context;
  const text = texts.menu.option(option.id);
  return {
    id: option.id,
    label: text.label,
    description: text.description,
    badge: text.badge ?? null,
    drinkCount: texts.ui.count('guide.drinkCount', drinkCount),
    prices: priceRange ? prices.range(priceRange) : null,
    icon: option.icon,
    tone: option.tone ?? null,
    href: hashOf({ screen: 'guide', answers: [...answers, option.id] }),
  };
}

function describeDrinkList(step: Extract<GuideStep, { kind: 'drinks' }>, context: Context): DrinkListScreenModel {
  const { answers, session, texts, prices } = context;
  const text = texts.menu.option(step.answer.id);
  return {
    kind: 'drinks',
    frame: frameFor({ screen: 'guide', answers }, session, texts, answers),
    title: text.listTitle ?? text.label,
    helper: text.listHelper ?? null,
    tip: text.listTip ?? null,
    drinks: step.drinks.map((drink) => drinkCard(drink, { via: 'guide', answers }, texts, prices)),
  };
}
