import { describe, expect, it } from 'vitest';
import type { Route } from '../src/model/route';
import { answerTrail, hashOf, parentOf, routeFromHash } from '../src/services/navigation';

const fruity = ['coffee', 'black', 'filter', 'fruity'];

const addresses: [string, Route][] = [
  ['#/', { screen: 'welcome' }],
  ['#/menu', { screen: 'menu' }],
  ['#/guide', { screen: 'guide', answers: [] }],
  ['#/guide/coffee/black', { screen: 'guide', answers: ['coffee', 'black'] }],
  ['#/guide/coffee/black/filter/fruity/@esayas', { screen: 'drink', from: { via: 'guide', answers: fruity }, drinkId: 'esayas' }],
  ['#/guide/coffee/black/filter/fruity/@esayas/order', { screen: 'order', from: { via: 'guide', answers: fruity }, drinkId: 'esayas' }],
  ['#/menu/@latte', { screen: 'drink', from: { via: 'menu' }, drinkId: 'latte' }],
];

describe('navigation', () => {
  it.each(addresses)('reads %s', (hash, route) => {
    expect(routeFromHash(hash)).toEqual(route);
  });

  it.each(addresses)('writes %s', (hash, route) => {
    expect(hashOf(route)).toBe(hash);
  });

  it('sends unknown addresses to the welcome screen', () => {
    expect(routeFromHash('')).toEqual({ screen: 'welcome' });
    expect(routeFromHash('#/somewhere/else')).toEqual({ screen: 'welcome' });
  });

  it('goes back one step at a time until the welcome screen', () => {
    const visited: string[] = [];
    let route: Route | null = routeFromHash('#/guide/coffee/black/@tres-pontas/order');
    while (route) {
      visited.push(hashOf(route));
      route = parentOf(route);
    }

    expect(visited).toEqual([
      '#/guide/coffee/black/@tres-pontas/order',
      '#/guide/coffee/black/@tres-pontas',
      '#/guide/coffee/black',
      '#/guide/coffee',
      '#/guide',
      '#/',
    ]);
  });

  it('goes back from a drink to the menu when the guest came from the menu', () => {
    expect(parentOf(routeFromHash('#/menu/@latte'))).toEqual({ screen: 'menu' });
  });

  it('links each answer to the question where it was given', () => {
    const trail = answerTrail(['coffee', 'black']).map(({ answer, changeAt }) => [answer, hashOf(changeAt)]);
    expect(trail).toEqual([
      ['coffee', '#/guide'],
      ['black', '#/guide/coffee'],
    ]);
  });
});
