import { expect, it } from 'vitest';
import { windmill, points } from './geometry';
it('visits interior points only on the balanced sweep', () => {
  const sweep = (rank: number) =>
    new Set(Array.from({ length: 360 }, (_, i) => windmill(i, rank).pivot));
  expect(sweep(3).size).toBe(points.length);
  expect(sweep(0).has(5)).toBe(false);
});
