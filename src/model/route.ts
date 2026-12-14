import type { DrinkId } from './drink';
import type { OptionId } from './guide';

/** Where the guest is in the app. Every screen has exactly one route. */
export type Route =
  | { screen: 'welcome' }
  | { screen: 'menu' }
  | { screen: 'guide'; answers: OptionId[] }
  | { screen: 'drink'; from: Origin; drinkId: DrinkId }
  | { screen: 'order'; from: Origin; drinkId: DrinkId };

/** How the guest reached a drink, so "back" returns to the same place. */
export type Origin = { via: 'guide'; answers: OptionId[] } | { via: 'menu' };
