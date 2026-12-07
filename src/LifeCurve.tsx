import { useState } from 'react';

// Weibull survival: the share still working at time t.
// shape < 1: early failures. shape = 1: random. shape > 1: wear-out.
const SCALE = 6;
const YEARS = 10;
const survival = (t: number, shape: number) => Math.exp(-Math.pow(t / SCALE, shape));

const W = 520;
const H = 300;
const PAD = { left: 48, right: 12, top: 14, bottom: 34 };
const x = (t: number) => PAD.left + (t / YEARS) * (W - PAD.left - PAD.right);
const y = (s: number) => PAD.top + (1 - s) * (H - PAD.top - PAD.bottom);

const describe = (shape: number) => {
  if (shape < 0.9) return 'Many fail early, then the survivors last. Think of a factory defect.';
  if (shape <= 1.1) return 'Failures are random. Age makes no difference.';
  return 'Few fail at first, then age catches up. Think of a tire wearing out.';
};

export default function LifeCurve() {
  const [shape, setShape] = useState(2.4);
  const points = Array.from({ length: 101 }, (_, i) => (i / 100) * YEARS);
  const line = points.map((t, i) => `${i ? 'L' : 'M'}${x(t).toFixed(1)} ${y(survival(t, shape)).toFixed(1)}`).join(' ');
  const mark = 3;
  const left = Math.round(survival(mark, shape) * 100);

  return (
    <figure className="curve">
      <figcaption>Out of 100 parts, how many still work?</figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`After ${mark} years, ${left} of 100 parts still work.`}>
        {[0, 50, 100].map(v => (
          <g key={v}>
            <line x1={PAD.left} x2={W - PAD.right} y1={y(v / 100)} y2={y(v / 100)} className="grid" />
            <text x={PAD.left - 8} y={y(v / 100) + 5} textAnchor="end">{v}</text>
          </g>
        ))}
        {[0, 5, 10].map(t => (
          <text key={t} x={x(t)} y={H - 8} textAnchor={t === 0 ? 'start' : t === YEARS ? 'end' : 'middle'}>
            {t === 0 ? 'New' : `${t} years`}
          </text>
        ))}
        <path d={line} className="line" pathLength={1} />
        <line x1={x(mark)} x2={x(mark)} y1={y(left / 100)} y2={y(0)} className="drop" />
        <circle cx={x(mark)} cy={y(survival(mark, shape))} r={7} className="dot" />
      </svg>
      <p className="readout" aria-live="polite">
        <strong>After {mark} years, {left} still work.</strong> {describe(shape)}
      </p>
      <label className="slider">
        <span>Fails early</span>
        <input
          type="range"
          min={0.5}
          max={4}
          step={0.1}
          value={shape}
          aria-label="How the part fails, from failing early to wearing out"
          onChange={e => setShape(Number(e.target.value))}
        />
        <span>Wears out</span>
      </label>
      <p className="note">Made-up numbers, real math: this is a Weibull curve.</p>
    </figure>
  );
}
