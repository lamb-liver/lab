import { expect, it } from 'vitest';
import { windmill, points } from './geometry';
it('visits interior points only on the balanced sweep', () => {
  const sweep = (rank: number) =>
    new Set(Array.from({ length: 360 }, (_, i) => windmill(i, rank).pivot));
  expect(sweep(3).size).toBe(points.length);
  expect(sweep(0).has(5)).toBe(false);
});
it('switches pivots across every median contact for six and seven points', () => {
  for (const count of [6, 7]) {
    const set = points.slice(0, count),
      rank = Math.floor((count - 1) / 2);
    const visited = new Set<number>();
    for (let i = 0; i < count; i++)
      for (let j = i + 1; j < count; j++) {
        const [x, y] = set[i],
          [u, v] = set[j];
        const angle = (Math.atan2(v - y, u - x) * 180) / Math.PI;
        for (const direction of [angle, angle + 180]) {
          const contact = windmill(direction, rank, set);
          if (contact.pivot !== i && contact.pivot !== j) continue;
          const before = windmill(direction - 0.00001, rank, set),
            after = windmill(direction + 0.00001, rank, set);
          expect([before.pivot, after.pivot].sort()).toEqual([i, j].sort());
          expect(contact.sides.filter((s) => s === 0)).toHaveLength(2);
          for (const frame of [before, after]) {
            expect(frame.sides.filter((s) => s < 0)).toHaveLength(rank);
            expect(frame.sides.filter((s) => s > 0)).toHaveLength(count - rank - 1);
            visited.add(frame.pivot);
          }
        }
      }
    expect(visited.size).toBe(count);
  }
});
