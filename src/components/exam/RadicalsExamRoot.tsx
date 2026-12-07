import { useState } from 'react';
import { radicalTerms } from '../../exam/imo-2001-2-radicals/geometry';
import { ImoFigure, Range } from './ImoFigure';
export default function RadicalsExamRoot({ locale }: { locale?: 'en' }) {
  const en = locale === 'en',
    [a, setA] = useState(5),
    [b, setB] = useState(5);
  const [c, setC] = useState(5);
  const values = [a, b, c],
    terms = radicalTerms(values);
  return (
    <ImoFigure label={en ? 'Three matching lower bounds' : '三項下界'}>
      <Range label="a" min={1} max={20} value={a} change={setA} />
      <Range label="b" min={1} max={20} value={b} change={setB} />
      <Range label="c" min={1} max={20} value={c} change={setC} />
      <svg
        viewBox="0 0 240 150"
        role="img"
        aria-label={en ? 'Normalized proportions in the triangle' : '三角形內的比例點'}
      >
        <path d="M120 15 L25 130 L215 130 Z" stroke="#81ced7" fill="none" />
        <circle
          cx={(120 * a + 25 * b + 215 * c) / (a + b + c)}
          cy={(15 * a + 130 * b + 130 * c) / (a + b + c)}
          r="5"
          fill="#f1c476"
        />
        <g fill="white" fontSize="11">
          <text x="126" y="16">
            a
          </text>
          <text x="14" y="139">
            b
          </text>
          <text x="218" y="139">
            c
          </text>
        </g>
      </svg>
      <table>
        <thead>
          <tr>
            {(en ? ['Term', 'Value', 'Lower bound'] : ['項', '原值', '下界']).map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {terms.map((term, i) => (
            <tr key={i}>
              <th>{'abc'[i]}</th>
              <td>{term.value.toFixed(4)}</td>
              <td>{term.bound.toFixed(4)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th>{en ? 'Sum' : '總和'}</th>
            <td>{terms.reduce((s, t) => s + t.value, 0).toFixed(4)}</td>
            <td>1</td>
          </tr>
        </tfoot>
      </table>
    </ImoFigure>
  );
}
