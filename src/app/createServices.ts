import { createConfigRepository } from '../repositories/configRepository';
import { httpJsonSource } from '../repositories/jsonSource';
import { createMenuRepository } from '../repositories/menuRepository';
import { createTextRepository } from '../repositories/textRepository';
import type { Services } from '../services';
import { createDrinkService } from '../services/drinkService';
import { createGuideService } from '../services/guideService';
import { createPriceService } from '../services/priceService';
import { createSessionService } from '../services/sessionService';
import { createTextService } from '../services/textService';

/** The one address the code knows. Everything else, including where the data lives, comes from it. */
const CONFIG_FOLDER = './config';

/** The composition root: the only place that knows every layer, and wires them together. */
export async function createServices(): Promise<Services> {
  const config = await createConfigRepository(httpJsonSource(CONFIG_FOLDER)).getConfig();

  const data = httpJsonSource(config.dataBaseUrl);
  const menu = createMenuRepository(data);
  const texts = createTextRepository(data);

  return {
    session: createSessionService(config),
    guide: createGuideService(menu),
    drinks: createDrinkService(menu),
    texts: createTextService(texts),
    prices: createPriceService(config.currency),
  };
}
