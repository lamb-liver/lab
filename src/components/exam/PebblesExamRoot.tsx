import { useState } from 'react';
import { arrangements, splitPackages } from '../../exam/imo-2020-3-pebbles/geometry';
import { ImoFigure, Range } from './ImoFigure';
export default function PebblesExamRoot({ locale }: { locale?: 'en' }) {
  const en = locale === 'en',
    [mode, setMode] = useState(0),
    [step, setStep] = useState(0);
  const colors = arrangements[mode];
  const rows = splitPackages(colors).flatMap((tour, t) =>
    tour.map((hop, i) => ({ ...hop, t, pile: i % 2 })),
  );
  return (
    <ImoFigure label={en ? 'Alternating packages' : '沿迴路交替分包'}>
      <label>
        {en ? 'Coloring' : '配色'}{' '}
        <select
          value={mode}
          onChange={(e) => {
            setMode(Number(e.target.value));
            setStep(0);
          }}
        >
          <option value="0">{en ? 'Connected graph' : '連通圖'}</option>
          <option value="1">{en ? 'Separate loops' : '分離的自環'}</option>
        </select>
      </label>
      <Range
        label={en ? 'Assigned packages' : '已分配包數'}
        value={step}
        max={6}
        change={setStep}
      />
      <svg
        viewBox="0 0 300 150"
        role="img"
        aria-label={en ? 'Color graph, one edge per package' : '顏色圖，每條邊代表一包'}
      >
        {rows.map(({ edge, pile }, i) => {
          const a = colors[edge],
            b = colors[11 - edge];
          const x = 50 + 100 * a,
            y = 50 + 100 * b;
          const path =
            a === b
              ? `M ${x} 85 c ${-35 - edge * 4} ${-40 - edge * 4}, ${35 + edge * 4} ${-40 - edge * 4}, 0 0`
              : `M ${x} 85 Q ${(x + y) / 2} ${edge % 2 ? 115 + edge * 4 : 16 - edge * 4} ${y} 85`;
          return (
            <path
              key={edge}
              d={path}
              fill="none"
              stroke={i >= step ? '#697275' : pile === 0 ? '#f1c476' : '#81ced7'}
              strokeWidth={i === step - 1 ? 4 : 2}
            />
          );
        })}
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <circle cx={50 + 100 * i} cy="85" r="9" fill="#d3dbdc" />
            <text x={50 + 100 * i} y="112" textAnchor="middle" fill="white">
              {'ABC'[i]}
            </text>
          </g>
        ))}
      </svg>
      <table>
        <thead>
          <tr>
            {(en ? ['Tour', 'Weights', 'Move', 'Pile'] : ['迴路', '重量', '行走方向', '堆別']).map(
              (h) => (
                <th key={h}>{h}</th>
              ),
            )}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ edge, from, to, t, pile }, i) => (
            <tr key={edge} aria-current={i === step - 1 ? 'step' : undefined}>
              <td>{t + 1}</td>
              <td>
                {edge + 1} + {12 - edge}
              </td>
              <td>
                {'ABC'[from]} → {'ABC'[to]}
              </td>
              <td>{i < step ? pile + 1 : '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {[0, 1].map((pile) => {
        const assigned = rows.slice(0, step).filter((row) => row.pile === pile);
        const counts = [0, 0, 0];
        for (const { edge } of assigned) {
          counts[colors[edge]]++;
          counts[colors[11 - edge]]++;
        }
        return (
          <output key={pile}>
            {en ? 'Pile' : '堆'} {pile + 1} · {en ? 'weight' : '總重'} {13 * assigned.length} ·
            A/B/C = {counts.join(' / ')}
          </output>
        );
      })}
    </ImoFigure>
  );
}
