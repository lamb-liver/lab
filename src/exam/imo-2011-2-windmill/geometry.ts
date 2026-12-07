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
export function windmill(degrees: number, rank: number) {
  const theta = (degrees * Math.PI) / 180;
  const dx = Math.cos(theta),
    dy = Math.sin(theta);
  const projections = points.map(([x, y], index) => ({ index, h: y * dx - x * dy }));
  projections.sort((a, b) => a.h - b.h);
  return { pivot: projections[rank].index, dx, dy, order: projections.map((p) => p.index) };
}
