import { expect, it } from 'vitest';
import { arrangements, splitPackages } from './geometry';
it.each(arrangements.map((colors) => ({ colors })))(
  'balances every color and uses each weight once',
  ({ colors }) => {
    const piles: number[][] = [[], []];
    for (const tour of splitPackages(colors)) {
      tour.forEach(({ edge, from, to }, j) => {
        expect(to).toBe(tour[(j + 1) % tour.length].from);
        expect([from, to].sort()).toEqual([colors[edge], colors[colors.length - 1 - edge]].sort());
        piles[j % 2].push(edge + 1, colors.length - edge);
      });
    }
    expect(new Set(piles.flat()).size).toBe(colors.length);
    for (const pile of piles) {
      expect(pile.reduce((x, y) => x + y, 0)).toBe(39);
      for (const c of [0, 1, 2]) expect(pile.filter((w) => colors[w - 1] === c)).toHaveLength(2);
    }
  },
);
