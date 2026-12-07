import { useState } from 'react';
import { engineers, outline, parts } from './mapData';

const closest = (miles: Record<string, number>) =>
  engineers.reduce((best, e) => (miles[e.name] < miles[best.name] ? e : best));

// Where each engineer's name sits next to their marker
const labels: Record<string, { dx: number; dy: number; anchor: 'start' | 'end' | 'middle' }> = {
  Asha: { dx: 0, dy: 48, anchor: 'middle' },
  Ben: { dx: -22, dy: -26, anchor: 'end' },
  Chloe: { dx: 4, dy: 50, anchor: 'middle' },
  Dev: { dx: 30, dy: 34, anchor: 'start' },
};

export default function EngineerMap() {
  const [remapped, setRemapped] = useState(false);

  const links = parts.map(part => {
    const engineer = remapped ? closest(part.miles) : engineers.find(e => e.name === part.owner)!;
    return { part, engineer, miles: part.miles[engineer.name] };
  });
  const total = links.reduce((sum, l) => sum + l.miles, 0).toLocaleString('en-US');

  return (
    <figure className="map">
      <figcaption>Who should look after each part?</figcaption>
      <svg viewBox="0 0 975 610" role="img" aria-label={`Map of 8 parts and 4 engineers. Together they are ${total} air miles apart.`}>
        <path d={outline} className="land" />
        {links.map(({ part, engineer }) => (
          <line key={`${part.name}-${engineer.name}`} x1={engineer.x} y1={engineer.y} x2={part.x} y2={part.y} className="link" pathLength={1} />
        ))}
        {parts.map(p => (
          <circle key={p.name} cx={p.x} cy={p.y} r={11} className="part">
            <title>{`${p.name}, ${p.city}`}</title>
          </circle>
        ))}
        {engineers.map(e => (
          <g key={e.name}>
            <rect x={e.x - 15} y={e.y - 15} width={30} height={30} className="engineer" />
            <text x={e.x + labels[e.name].dx} y={e.y + labels[e.name].dy} textAnchor={labels[e.name].anchor}>{e.name}</text>
          </g>
        ))}
      </svg>
      <p className="key">
        <span><i className="k-engineer" />Engineer</span>
        <span><i className="k-part" />Part, at its supplier</span>
      </p>
      <div className="choice" role="group" aria-label="Choose which matches to show">
        <button type="button" aria-pressed={!remapped} onClick={() => setRemapped(false)}>Today’s owners</button>
        <button type="button" aria-pressed={remapped} onClick={() => setRemapped(true)}>Closest engineer</button>
      </div>
      <p className="readout" aria-live="polite">
        <strong>{total} air miles</strong> between 8 parts and the people responsible for them.
      </p>
      <p className="note">Real distances, but made-up parts, people and matches. Not Rivian data.</p>
    </figure>
  );
}
