import { useState } from 'react';
import { points, windmill } from '../../exam/imo-2011-2-windmill/geometry';
import { ImoFigure, Range } from './ImoFigure';
export default function WindmillExamRoot({ locale }: { locale?: 'en' }) {
  const en = locale === 'en';
  const [angle, setAngle] = useState(0),
    [mode, setMode] = useState(3),
    [count, setCount] = useState(7);
  const set = points.slice(0, count),
    rank = mode === 0 ? 0 : Math.floor((count - 1) / 2);
  const { pivot, dx, dy, sides } = windmill(angle, rank, set);
  const [x, y] = points[pivot];
  return (
    <ImoFigure label={en ? 'Windmill' : '風車'}>
      <svg
        viewBox="0 0 280 185"
        role="img"
        aria-label={en ? 'Pivot and the two sides' : '支點與直線兩側的點'}
      >
        <line
          x1={x - 310 * dx}
          y1={y - 310 * dy}
          x2={x + 310 * dx}
          y2={y + 310 * dy}
          stroke="#f3cf85"
          strokeWidth="2"
        />
        {set.map(([a, b], i) => (
          <g key={i}>
            <circle
              cx={a}
              cy={b}
              r={i === pivot ? 7 : 4}
              fill={i === pivot ? '#f3cf85' : sides[i] < 0 ? '#80c5da' : '#eca697'}
            />
            <text x={a + 8} y={b - 5} fill="currentColor" fontSize="12">
              {'ABCDEFG'[i]}
            </text>
          </g>
        ))}
      </svg>
      <label>
        {en ? 'Starting line' : '起始線'}{' '}
        <select value={mode} onChange={(e) => setMode(Number(e.target.value))}>
          <option value="3">{en ? 'Balanced' : '兩側平衡'}</option>
          <option value="0">{en ? 'Hull edge' : '外圈支撐線'}</option>
        </select>
      </label>
      <label>
        {en ? 'Number of points' : '點數'}{' '}
        <select value={count} onChange={(e) => setCount(Number(e.target.value))}>
          <option>6</option>
          <option>7</option>
        </select>
      </label>
      <Range
        label={en ? 'Clockwise angle (°)' : '順時針角度（°）'}
        value={angle}
        max={360}
        change={setAngle}
      />
      <output>
        {en ? 'Pivot' : '支點'} {'ABCDEFG'[pivot]} · {en ? 'Side counts' : '兩側點數'}{' '}
        {sides.filter((s) => s < 0).length} / {sides.filter((s) => s > 0).length}
      </output>
    </ImoFigure>
  );
}
