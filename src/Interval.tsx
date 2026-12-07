// The sell-off result: gap and 95% interval, in percentage points.
const W = 520;
const x = (v: number) => 20 + ((v + 0.1) / 0.6) * (W - 40);

export default function Interval() {
  return (
    <svg
      className="interval"
      viewBox={`0 0 ${W} 118`}
      role="img"
      aria-label="The average next-day gap was plus 0.18 points, with a 95 percent range from minus 0.03 to plus 0.40. The range includes zero."
    >
      <line x1={x(0)} x2={x(0)} y1={24} y2={92} className="zero" />
      <text x={x(0)} y={16} textAnchor="middle">No bounce</text>
      <line x1={x(-0.03)} x2={x(0.4)} y1={58} y2={58} className="range" />
      <circle cx={x(0.18)} cy={58} r={10} className="point" />
      <text x={x(0.18)} y={38} textAnchor="middle" className="strong">+0.18</text>
      <text x={x(-0.03) - 6} y={110} textAnchor="middle">-0.03</text>
      <text x={x(0.4)} y={110} textAnchor="middle">+0.40</text>
    </svg>
  );
}
