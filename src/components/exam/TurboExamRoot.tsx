import { useState } from 'react';
import { attempts, boards } from '../../exam/imo-2024-5-turbo/geometry';
import { ImoFigure, Range } from './ImoFigure';
export default function TurboExamRoot({ locale }: { locale?: 'en' }) {
  const en = locale === 'en',
    [mode, setMode] = useState(0),
    [step, setStep] = useState(0);
  const board = boards[mode],
    runs = attempts(board);
  const trace = runs.flatMap((run, i) => run.map((cell) => ({ cell, attempt: i + 1 })));
  const seen = trace.slice(0, step);
  const hits = seen.filter(({ cell: [r, c] }) => board[r - 2] === c);
  const current = seen.at(-1);
  return (
    <ImoFigure label={en ? 'Turbo strategy replay' : 'Turbo 策略重播'}>
      <label>
        {en ? 'Monster layout' : '怪物配置'}{' '}
        <select
          value={mode}
          onChange={(e) => {
            setMode(Number(e.target.value));
            setStep(0);
          }}
        >
          {(en
            ? ['Interior', 'Edge with collision', 'Edge with clear staircase']
            : ['內側', '邊欄且中途碰撞', '邊欄且階梯暢通']
          ).map((s, i) => (
            <option key={s} value={i}>
              {s}
            </option>
          ))}
        </select>
      </label>
      <svg
        viewBox="0 0 180 210"
        role="img"
        aria-label={en ? 'Six columns and seven rows' : '六欄七列棋盤'}
      >
        {Array.from({ length: 42 }, (_, i) => {
          const r = Math.floor(i / 6) + 1,
            c = (i % 6) + 1,
            here = current?.cell[0] === r && current.cell[1] === c;
          const visited = seen.some(({ cell }) => cell[0] === r && cell[1] === c);
          const hit = visited && board[r - 2] === c;
          const safe =
            r === 1 || r === 7 || hits.some(({ cell }) => cell[0] === r || cell[1] === c);
          return (
            <g key={i} transform={`translate(${(c - 1) * 30} ${(r - 1) * 30})`}>
              <rect
                x="1"
                y="1"
                width="28"
                height="28"
                fill={hit ? '#ad4b46' : visited ? '#407487' : safe ? '#38594c' : '#2a3036'}
              />
              <text x="15" y="21" textAnchor="middle" fill="white">
                {hit ? '×' : here ? '●' : visited ? '·' : safe ? '✓' : '?'}
              </text>
            </g>
          );
        })}
      </svg>
      <small>
        {en
          ? '? unknown · ✓ inferred safe · dot visited · × monster'
          : '? 未知　✓ 推知安全　· 已走過　× 怪物'}
      </small>
      <Range label={en ? 'Move' : '步數'} value={step} max={trace.length} change={setStep} />
      <output>
        {en ? 'Attempt' : '嘗試'} {current?.attempt ?? 1} ·{' '}
        {step === trace.length
          ? en
            ? 'Reached bottom'
            : '抵達底列'
          : current
            ? '(' + current.cell.join(', ') + ')'
            : '—'}
      </output>
    </ImoFigure>
  );
}
