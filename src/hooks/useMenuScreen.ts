import type { MenuSection } from '../services/guideService';
import type { PriceFormatter } from '../services/priceService';
import type { Texts } from '../services/textService';
import { drinkCard, type DrinkCardModel } from './drinkCards';
import { frameFor, type FrameModel } from './screenFrame';
import { useAsync, type Loadable } from './useAsync';
import { useServices } from './useServices';
import { useSession, type SessionState } from './useSession';

export interface MenuScreenModel {
  frame: FrameModel;
  title: string;
  helper: string;
  sections: MenuSectionModel[];
}

export interface MenuSectionModel {
  id: string;
  title: string;
  drinks: DrinkCardModel[];
}

export function useMenuScreen(): Loadable<MenuScreenModel> {
  const services = useServices();
  const session = useSession();

  return useAsync(async () => {
    const [sections, texts] = await Promise.all([
      services.guide.menuSections(),
      services.texts.textsFor(session.language),
    ]);
    const prices = services.prices.formatterFor(session.language.locale);
    return describeMenu(sections, session, texts, prices);
  }, [services, session]);
}

function describeMenu(
  sections: MenuSection[],
  session: SessionState,
  texts: Texts,
  prices: PriceFormatter,
): MenuScreenModel {
  return {
    frame: frameFor({ screen: 'menu' }, session, texts),
    title: texts.ui.text('menu.title'),
    helper: texts.ui.text('menu.helper'),
    sections: sections.map(({ option, drinks }) => ({
      id: option.id,
      title: texts.menu.option(option.id).label,
      drinks: drinks.map((drink) => drinkCard(drink, { via: 'menu' }, texts, prices)),
    })),
  };
}
