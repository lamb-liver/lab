import type { ReactNode } from 'react';
import '../../styles/components/exam/imo.css';

export function ImoFigure({ children, label }: { children: ReactNode; label: string }) {
  return (
    <section className="imo-figure" aria-label={label}>
      {children}
    </section>
  );
}
export function Range({
  label,
  value,
  min = 0,
  max,
  change,
}: {
  label: string;
  value: number;
  min?: number;
  max: number;
  change: (v: number) => void;
}) {
  return (
    <label>
      {label} <output>{value}</output>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => change(e.currentTarget.valueAsNumber)}
      />
    </label>
  );
}
