// Screen y increases downwards, so increasing angle turns clockwise.
export const points = [
  [34, 42],
  [130, 26],
  [242, 70],
  [204, 158],
  [53, 150],
  [108, 99],
  [162, 115],
];
export function windmill(degrees: number, rank: number, set = points) {
  const theta = (degrees * Math.PI) / 180;
  const dx = Math.cos(theta),
    dy = Math.sin(theta);
  const projections = set.map(([x, y], index) => ({ index, h: y * dx - x * dy }));
  projections.sort((a, b) => a.h - b.h);
  const pivot = projections[rank].index;
  const [px, py] = set[pivot];
  const sides = set.map(([x, y]) => {
    const cross = dx * (y - py) - dy * (x - px);
    return Math.abs(cross) < 1e-9 ? 0 : Math.sign(cross);
  });
  return { pivot, dx, dy, sides };
}
