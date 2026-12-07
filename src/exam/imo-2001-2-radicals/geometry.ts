export function radicalTerms(values: readonly number[]) {
  const denominator = values.reduce((sum, x) => sum + x ** (4 / 3), 0);
  return values.map((a, i) => ({
    value: a / Math.sqrt(a * a + 8 * values[(i + 1) % 3] * values[(i + 2) % 3]),
    bound: a ** (4 / 3) / denominator,
  }));
}
