import type { DrinkService } from './drinkService';
import type { GuideService } from './guideService';
import type { PriceService } from './priceService';
import type { SessionService } from './sessionService';
import type { TextService } from './textService';

/** Everything the hooks may ask for. Built once, in app/createServices.ts. */
export interface Services {
  session: SessionService;
  guide: GuideService;
  drinks: DrinkService;
  texts: TextService;
  prices: PriceService;
}
