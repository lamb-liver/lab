import { expect, it } from 'vitest';
import { coinPath, coinLayers, nextCoins } from './geometry';
it('matches the stated path and terminal state', () => {
  expect(coinPath('THT')).toEqual(['THT', 'HHT', 'HTT', 'TTT']);
  expect(nextCoins('TTTT')).toBeNull();
});
it('exhaustively checks termination, last-coin pairing and average up to eight coins', () => {
  for (let n = 1; n <= 8; n++) {
    let total = 0;
    for (let i = 0; i < 2 ** n; i++) {
      let state = i.toString(2).padStart(n, '0').replaceAll('0', 'T').replaceAll('1', 'H');
      const start = state,
        seen = new Set<string>();
      while (state.includes('H')) {
        expect(seen.has(state)).toBe(false);
        seen.add(state);
        state = nextCoins(state)!;
      }
      if (start.endsWith('H')) {
        const twin = [...start.slice(0, -1)]
          .reverse()
          .map((x) => (x === 'H' ? 'T' : 'H'))
          .join('');
        expect(seen.size).toBe(n + coinPath(twin).length - 1);
      }
      total += seen.size;
    }
    expect(total / 2 ** n).toBe((n * (n + 1)) / 4);
    expect(coinLayers(n).flat().length).toBe(2 ** n);
  }
});
