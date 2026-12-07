import { useState } from 'react';
import { points, windmill } from '../../exam/imo-2011-2-windmill/geometry';
import { ImoFigure, Range } from './ImoFigure';
export default function WindmillExamRoot({ locale }: { locale?: 'en' }) {
  const en = locale === 'en';
  const [angle, setAngle] = useState(0),
    [rank, setRank] = useState(3);
  const { pivot, dx, dy, order } = windmill(angle, rank);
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
        {points.map(([a, b], i) => (
          <g key={i}>
            <circle
              cx={a}
              cy={b}
              r={i === pivot ? 7 : 4}
              fill={i === pivot ? '#f3cf85' : order.indexOf(i) < rank ? '#80c5da' : '#eca697'}
            />
            <text x={a + 8} y={b - 5} fill="currentColor" fontSize="12">
              {'ABCDEFG'[i]}
            </text>
          </g>
        ))}
      </svg>
      <label>
        {en ? 'Starting line' : '起始線'}{' '}
        <select value={rank} onChange={(e) => setRank(Number(e.target.value))}>
          <option value="3">{en ? 'Balanced' : '兩側平衡'}</option>
          <option value="0">{en ? 'Hull edge' : '外圈支撐線'}</option>
        </select>
      </label>
      <Range
        label={en ? 'Clockwise angle (°)' : '順時針角度（°）'}
        value={angle}
        max={360}
        change={setAngle}
      />
      <output>
        {en ? 'Pivot' : '支點'} {'ABCDEFG'[pivot]} · {en ? 'Side counts' : '兩側點數'} {rank} /{' '}
        {6 - rank}
      </output>
    </ImoFigure>
  );
}
