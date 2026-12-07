import { expect, it } from 'vitest';
import { radicalTerms } from './geometry';
it('gives simultaneous lower bounds, with equality at equal inputs', () => {
  for (const a of [1, 5, 20])
    for (const b of [1, 5, 20]) {
      const terms = radicalTerms([a, b, 5]);
      expect(terms.reduce((sum, t) => sum + t.bound, 0)).toBeCloseTo(1, 12);
      for (const term of terms) {
        expect(term.value + 1e-12).toBeGreaterThanOrEqual(term.bound);
        if (a === 5 && b === 5) expect(term.value).toBeCloseTo(term.bound, 12);
      }
    }
});
