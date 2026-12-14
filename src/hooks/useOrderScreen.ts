import type { Drink } from '../model/drink';
import type { Route } from '../model/route';
import { describeDrink } from '../services/drinkDescription';
import { hashOf } from '../services/navigation';
import { summarizeOrder } from '../services/orderService';
import type { PriceFormatter } from '../services/priceService';
import type { Texts } from '../services/textService';
import { priceLabel } from './drinkCards';
import { joinParts } from './joinParts';
import { missingScreen, type MissingScreenModel } from './missingScreen';
import { frameFor, type FrameModel } from './screenFrame';
import { useAsync, type Loadable } from './useAsync';
import { useServices } from './useServices';
import { useSession, type SessionState } from './useSession';

export type OrderAddress = Extract<Route, { screen: 'order' }>;

export interface OrderScreenModel {
  kind: 'order';
  frame: FrameModel;
  title: string;
  helper: string;
  price: string;
  sentence: string;
  /** The drink as the menu names it, for example "Ethiopia, Esayas Beriso · Filter coffee · 250 ml". */
  drinkLine: string;
  message: { label: string; text: string; copyLabel: string; copiedLabel: string };
  notSent: string;
  another: { label: string; href: string };
}

export function useOrderScreen(address: OrderAddress): Loadable<OrderScreenModel | MissingScreenModel> {
  const services = useServices();
  const session = useSession();

  return useAsync(async () => {
    const [drink, texts] = await Promise.all([
      services.drinks.drinkById(address.drinkId),
      services.texts.textsFor(session.language),
    ]);
    if (drink === null) return missingScreen(session, texts);

    const prices = services.prices.formatterFor(session.language.locale);
    return describeOrder(drink, address, session, texts, prices);
  }, [services, session, hashOf(address)]);
}

function describeOrder(
  drink: Drink,
  address: OrderAddress,
  session: SessionState,
  texts: Texts,
  prices: PriceFormatter,
): OrderScreenModel {
  const order = summarizeOrder(drink, session.table, texts);
  const description = describeDrink(drink, texts);
  return {
    kind: 'order',
    frame: frameFor(address, session, texts),
    title: texts.ui.text('order.title'),
    helper: texts.ui.text('order.helper'),
    price: priceLabel(drink.priceCents, texts, prices),
    sentence: order.sentence,
    drinkLine: joinParts([drink.name, description.kindLabel, description.volume]),
    message: {
      label: texts.ui.text('order.messageLabel'),
      text: order.message,
      copyLabel: texts.ui.text('order.copy'),
      copiedLabel: texts.ui.text('order.copied'),
    },
    notSent: texts.ui.text('order.notSent'),
    another: { label: texts.ui.text('order.another'), href: hashOf({ screen: 'welcome' }) },
  };
}
