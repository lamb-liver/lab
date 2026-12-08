import { useState } from 'react';
import { coinLayers, coinPath, nextCoins } from '../../exam/imo-2019-5-coins/geometry';
import { ImoFigure, Range } from './ImoFigure';
export default function CoinsExamRoot({ locale }: { locale?: 'en' }) {
  const en = locale === 'en';
  const [start, setStart] = useState('THT'),
    [step, setStep] = useState(0);
  const path = coinPath(start),
    current = path[step],
    n = start.length;
  const levels = coinLayers(n);
  function select(state: string) {
    setStart(state);
    setStep(0);
  }
  const pos = (s: string) => {
    const row = levels.findIndex((states) => states.includes(s));
    return { x: (300 * (levels[row].indexOf(s) + 1)) / (levels[row].length + 1), y: 16 + row * 26 };
  };
  return (
    <ImoFigure label={en ? 'Coin transitions' : '翻幣轉移圖'}>
      <label>
        {en ? 'Coins' : '硬幣數'}{' '}
        <select value={n} onChange={(e) => select(e.target.value === '3' ? 'THT' : 'TTHT')}>
          <option>3</option>
          <option>4</option>
        </select>
      </label>
      <label>
        {en ? 'Initial state' : '起始排列'}{' '}
        <select value={start} onChange={(e) => select(e.target.value)}>
          {levels
            .flat()
            .sort()
            .map((s) => (
              <option key={s}>{s}</option>
            ))}
        </select>
      </label>
      <svg
        viewBox={`0 0 300 ${levels.length * 26 + 6}`}
        role="img"
        aria-label={
          en ? 'Each edge leads one level up toward all tails' : '沿邊向上一層，直到全為反面'
        }
      >
        {levels.flat().map((s) => {
          const next = nextCoins(s);
          if (!next) return null;
          const a = pos(s),
            b = pos(next);
          return (
            <line
              key={s}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke={path.includes(s) ? '#edc477' : '#627477'}
              strokeWidth={path.includes(s) ? 2 : 1}
            />
          );
        })}
        {levels.flat().map((s) => {
          const { x, y } = pos(s);
          return (
            <g key={s}>
              <rect
                x={x - 20}
                y={y - 9}
                width="40"
                height="18"
                rx="4"
                fill={s === current ? '#edc477' : '#263739'}
              />
              <text
                x={x}
                y={y + 4}
                textAnchor="middle"
                fontSize="11"
                fill={s === current ? '#142021' : 'white'}
              >
                {s}
              </text>
            </g>
          );
        })}
      </svg>
      <Range label={en ? 'Step' : '步數'} value={step} max={path.length - 1} change={setStep} />
      <output>
        {current} · {en ? 'Steps left' : '剩餘步數'} {path.length - 1 - step} ·{' '}
        {en ? 'Mean over all starts' : '所有起點平均'} {(n * (n + 1)) / 4}
      </output>
    </ImoFigure>
  );
}
