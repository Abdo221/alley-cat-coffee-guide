import type { DrinkId } from '../model/drink';
import type { OptionId } from '../model/guide';
import type { Origin, Route } from '../model/route';

/*
 * Every screen has an address after the "#", and the address tells the guest's story:
 *   #/                                    welcome
 *   #/guide/coffee/black                  the question after "Coffee › Black"
 *   #/guide/coffee/black/filter/fruity    the fruity filter coffees
 *   #/guide/…/fruity/@esayas              one drink, reached through the guide
 *   #/guide/…/fruity/@esayas/order        the order for that drink
 *   #/menu   and   #/menu/@esayas         the full menu, and a drink reached from it
 */

const DRINK_MARK = '@';
const ORDER = 'order';

export function routeFromHash(hash: string): Route {
  const [area, ...rest] = segmentsOf(hash);
  if (area !== 'guide' && area !== 'menu') return { screen: 'welcome' };

  const { answers, drinkId, wantsOrder } = readSegments(rest);
  const from: Origin = area === 'guide' ? { via: 'guide', answers } : { via: 'menu' };

  if (drinkId !== undefined) {
    return wantsOrder ? { screen: 'order', from, drinkId } : { screen: 'drink', from, drinkId };
  }
  return area === 'guide' ? { screen: 'guide', answers } : { screen: 'menu' };
}

export function hashOf(route: Route): string {
  switch (route.screen) {
    case 'welcome':
      return '#/';
    case 'menu':
      return '#/menu';
    case 'guide':
      return pathOf(['guide', ...route.answers]);
    case 'drink':
      return pathOf([...originPath(route.from), DRINK_MARK + route.drinkId]);
    case 'order':
      return pathOf([...originPath(route.from), DRINK_MARK + route.drinkId, ORDER]);
  }
}

/** The screen one step back. The welcome screen is the start, so it has none. */
export function parentOf(route: Route): Route | null {
  switch (route.screen) {
    case 'welcome':
      return null;
    case 'menu':
      return { screen: 'welcome' };
    case 'guide':
      return route.answers.length === 0
        ? { screen: 'welcome' }
        : { screen: 'guide', answers: route.answers.slice(0, -1) };
    case 'drink':
      return originRoute(route.from);
    case 'order':
      return { screen: 'drink', from: route.from, drinkId: route.drinkId };
  }
}

/** Each answer so far, linked to the question where it was given, so the guest can change it. */
export function answerTrail(answers: OptionId[]): { answer: OptionId; changeAt: Route }[] {
  return answers.map((answer, index) => ({
    answer,
    changeAt: { screen: 'guide', answers: answers.slice(0, index) },
  }));
}

function readSegments(segments: string[]): { answers: OptionId[]; drinkId?: DrinkId; wantsOrder: boolean } {
  const drinkAt = segments.findIndex((segment) => segment.startsWith(DRINK_MARK));
  if (drinkAt === -1) return { answers: segments, wantsOrder: false };

  return {
    answers: segments.slice(0, drinkAt),
    drinkId: segments[drinkAt]!.slice(DRINK_MARK.length),
    wantsOrder: segments[drinkAt + 1] === ORDER,
  };
}

function originRoute(from: Origin): Route {
  return from.via === 'guide' ? { screen: 'guide', answers: from.answers } : { screen: 'menu' };
}

function originPath(from: Origin): string[] {
  return from.via === 'guide' ? ['guide', ...from.answers] : ['menu'];
}

function segmentsOf(hash: string): string[] {
  return hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeSafely);
}

function decodeSafely(segment: string): string {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
}

function pathOf(segments: string[]): string {
  return `#/${segments.join('/')}`;
}
