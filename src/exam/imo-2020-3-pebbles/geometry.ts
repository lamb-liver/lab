// Edge i is the package containing weights i+1 and 4n-i.
export function splitPackages(colors: readonly number[]) {
  const count = colors.length / 2;
  const edges = Array.from({ length: count }, (_, i) => [colors[i], colors[colors.length - 1 - i]]);
  const used = new Set<number>();
  const tours: { edge: number; from: number; to: number }[][] = [];
  for (let first = 0; first < count; first++) {
    if (used.has(first)) continue;
    const stack = [{ color: edges[first][0], incoming: -1 }];
    const tour: (typeof tours)[number] = [];
    while (stack.length) {
      const { color, incoming } = stack[stack.length - 1];
      const i = edges.findIndex(([a, b], j) => !used.has(j) && (a === color || b === color));
      if (i < 0) {
        stack.pop();
        if (incoming >= 0)
          tour.push({ edge: incoming, from: stack[stack.length - 1].color, to: color });
      } else {
        used.add(i);
        const [a, b] = edges[i];
        stack.push({ color: a === color ? b : a, incoming: i });
      }
    }
    tours.push(tour.reverse());
  }
  return tours;
}
export const arrangements = [
  [0, 1, 2, 0, 1, 2, 0, 2, 1, 1, 0, 2],
  [0, 1, 2, 2, 1, 0, 0, 1, 2, 2, 1, 0],
];
