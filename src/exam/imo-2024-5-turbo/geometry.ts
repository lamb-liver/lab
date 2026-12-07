// Small boards with the original row and column constraints; coordinates are 1-based.
export type Cell = [number, number];
export const boards = [
  [3, 2, 5, 1, 4],
  [1, 4, 3, 6, 2],
  [1, 6, 2, 3, 4],
];
export function attempts(monsters: readonly number[]): Cell[][] {
  const width = monsters.length + 1,
    bottom = width + 1;
  const col = monsters[0];
  const runs: Cell[][] = [];
  function walk(path: Cell[]) {
    const hit = path.findIndex(([r, c]) => monsters[r - 2] === c);
    runs.push(hit < 0 ? path : path.slice(0, hit + 1));
    return hit < 0 ? null : path[hit];
  }
  const down = (from: number, c: number): Cell[] =>
    Array.from({ length: bottom - from + 1 }, (_, i) => [from + i, c]);
  walk([[1, 1], ...Array.from({ length: col }, (_, i): Cell => [2, i + 1])]);
  if (col > 1 && col < width) {
    for (const side of [col - 1, col + 1]) {
      if (!walk([[1, side], [2, side], [3, side], ...down(3, col)])) break;
    }
  } else {
    const mirror = (c: number) => (col === 1 ? c : width + 1 - c);
    const stairs: Cell[] = [[1, mirror(2)]];
    for (let r = 2; r <= width; r++) {
      stairs.push([r, mirror(r)]);
      if (r < width) stairs.push([r, mirror(r + 1)]);
    }
    stairs.push([bottom, mirror(width)]);
    const hit = walk(stairs);
    if (hit) {
      const r = hit[0];
      const last = stairs.findIndex(([a, b]) => a === r - 1 && b === mirror(r - 1));
      const escape = stairs.slice(0, last + 1);
      for (let c = r - 1; c >= 1; c--) escape.push([r, mirror(c)]);
      walk([...escape, ...down(r + 1, mirror(1))]);
    }
  }
  return runs;
}
