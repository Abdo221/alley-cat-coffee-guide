import type { Drink } from '../model/drink';
import type { Route } from '../model/route';
import { describeDrink, type DrinkDescription } from '../services/drinkDescription';
import { hashOf } from '../services/navigation';
import type { PriceFormatter } from '../services/priceService';
import type { Texts } from '../services/textService';
import { priceLabel } from './drinkCards';
import { joinParts } from './joinParts';
import { missingScreen, type MissingScreenModel } from './missingScreen';
import { frameFor, type FrameModel } from './screenFrame';
import { useAsync, type Loadable } from './useAsync';
import { useServices } from './useServices';
import { useSession, type SessionState } from './useSession';

export type DrinkAddress = Extract<Route, { screen: 'drink' }>;

export interface DrinkScreenModel {
  kind: 'drink';
  frame: FrameModel;
  name: string;
  /** What kind of drink it is, for example "Filter coffee · 250 ml". */
  meta: string;
  summary: string;
  tip: string | null;
  price: string;
  tone: string | null;
  tastingNotes: { term: string; meaning: string }[];
  tastesLikeLabel: string;
  tapAWordLabel: string;
  goodToKnowLabel: string;
  facts: FactModel[];
  choose: { label: string; price: string; href: string };
}

/** A question a curious guest might ask about the drink, answered from the menu. */
export interface FactModel {
  question: string;
  answer: string;
}

export function useDrinkScreen(address: DrinkAddress): Loadable<DrinkScreenModel | MissingScreenModel> {
  const services = useServices();
  const session = useSession();

  return useAsync(async () => {
    const [drink, texts] = await Promise.all([
      services.drinks.drinkById(address.drinkId),
      services.texts.textsFor(session.language),
    ]);
    if (drink === null) return missingScreen(session, texts);

    const prices = services.prices.formatterFor(session.language.locale);
    return describeDrinkScreen(drink, address, session, texts, prices);
  }, [services, session, hashOf(address)]);
}

function describeDrinkScreen(
  drink: Drink,
  address: DrinkAddress,
  session: SessionState,
  texts: Texts,
  prices: PriceFormatter,
): DrinkScreenModel {
  const description = describeDrink(drink, texts);
  const price = priceLabel(drink.priceCents, texts, prices);
  return {
    kind: 'drink',
    frame: frameFor(address, session, texts),
    name: drink.name,
    meta: joinParts([description.kindLabel, description.volume]),
    summary: description.summary,
    tip: description.tip,
    price,
    tone: drink.tone ?? null,
    tastingNotes: description.tastingNotes,
    tastesLikeLabel: texts.ui.text('drink.tastesLike'),
    tapAWordLabel: texts.ui.text('drink.tapAWord'),
    goodToKnowLabel: texts.ui.text('drink.goodToKnow'),
    facts: factsAbout(description, texts),
    choose: {
      label: texts.ui.text('drink.choose'),
      price,
      href: hashOf({ screen: 'order', from: address.from, drinkId: drink.id }),
    },
  };
}

function factsAbout(description: DrinkDescription, texts: Texts): FactModel[] {
  const { process } = description;
  const processFact: FactModel[] = process
    ? [{ question: texts.ui.text('drink.processQuestion', { process: process.term }), answer: process.meaning }]
    : [];
  return [...processFact, { question: texts.ui.text('drink.insideQuestion'), answer: description.inside }];
}
