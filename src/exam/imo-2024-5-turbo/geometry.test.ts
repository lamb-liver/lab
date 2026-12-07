import { expect, it } from 'vitest';
import { attempts } from './geometry';

it('reaches the bottom legally for every six-column placement', () => {
  function visit(board: number[]) {
    if (board.length < 5) {
      for (let c = 1; c <= 6; c++) if (!board.includes(c)) visit([...board, c]);
      return;
    }
    const runs = attempts(board);
    expect(runs.length).toBeLessThanOrEqual(3);
    expect(runs.at(-1)?.at(-1)?.[0]).toBe(7);
    for (const run of runs) {
      expect(run[0][0]).toBe(1);
      run.forEach(([r, c], i) => {
        expect(c >= 1 && c <= 6 && r >= 1 && r <= 7).toBe(true);
        if (i) expect(Math.abs(run[i - 1][0] - r) + Math.abs(run[i - 1][1] - c)).toBe(1);
        if (i < run.length - 1) expect(board[r - 2]).not.toBe(c);
      });
    }
  }
  visit([]);
});
