export function nextCoins(state: string): string | null {
  const k = [...state].filter((coin) => coin === 'H').length;
  if (!k) return null;
  return state.slice(0, k - 1) + (state[k - 1] === 'H' ? 'T' : 'H') + state.slice(k);
}
export function coinPath(start: string): string[] {
  const path = [start];
  for (let next = nextCoins(start); next !== null; next = nextCoins(next)) path.push(next);
  return path;
}
export function coinLayers(n: number): string[][] {
  const levels: string[][] = [];
  for (let i = 0; i < 2 ** n; i++) {
    const state = i.toString(2).padStart(n, '0').replaceAll('0', 'T').replaceAll('1', 'H');
    const distance = coinPath(state).length - 1;
    (levels[distance] ??= []).push(state);
  }
  return levels;
}
