import { useCallback, useEffect, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { geoDistance, geoInterpolate, geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';
import world from 'world-atlas/land-110m.json';
import { places, route } from './content';

const W = 1280;
const H = 470;
const projection = geoNaturalEarth1().scale(312).translate([W / 2 - 4, 424]).clipExtent([[-60, -20], [W + 60, H + 20]]);
const atlas = world as unknown as Topology<{ land: GeometryCollection }>;
const landPath = geoPath(projection)(feature(atlas, atlas.objects.land)) ?? '';

type Point = [number, number];
const spot = (id: string) => places.find(p => p.id === id)!;
const dots = places.map(p => ({ ...p, xy: projection(p.at) as Point }));

// Each leg is a great circle, sampled so the plane can follow it
const STEPS = 80;
const legs = route.slice(1).map((id, i) => {
  const a = spot(route[i]).at;
  const b = spot(id).at;
  const along = geoInterpolate(a, b);
  return {
    far: geoDistance(a, b),
    points: Array.from({ length: STEPS + 1 }, (_, k) => projection(along(k / STEPS)) as Point),
  };
});
const END = legs.length;
const draw = (pts: Point[]) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('');
const whole = legs.map(l => draw(l.points)).join('');

// Time for each leg grows with distance, so short hops stay visible and long flights do not drag
const cost = legs.map(l => 0.35 + Math.sqrt(l.far));
const clock = cost.reduce<number[]>((sum, c) => [...sum, sum[sum.length - 1] + c], [0]);
const toClock = (t: number) => {
  const i = Math.min(Math.floor(t), END - 1);
  return clock[i] + cost[i] * (t - i);
};
const fromClock = (c: number) => {
  let i = 0;
  while (i < END - 1 && clock[i + 1] < c) i += 1;
  return i + Math.min((c - clock[i]) / cost[i], 1);
};

const pointAt = (t: number) => {
  const leg = Math.min(Math.floor(t), END - 1);
  const pts = legs[leg].points;
  const f = (t - leg) * STEPS;
  const k = Math.min(Math.floor(f), STEPS - 1);
  const [a, b] = [pts[k], pts[k + 1]];
  const xy: Point = [a[0] + (b[0] - a[0]) * (f - k), a[1] + (b[1] - a[1]) * (f - k)];
  return { leg, k, xy, angle: (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI + 90 };
};

export default function RouteMap() {
  const [active, setActive] = useState('palo-alto');
  const [t, setT] = useState(0);
  const [back, setBack] = useState(false);
  const [phone, setPhone] = useState(false);
  const now = useRef(0);
  const frame = useRef(0);

  const fly = useCallback((target: number, pace: number) => {
    cancelAnimationFrame(frame.current);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      now.current = target;
      setT(target);
      return;
    }
    const from = toClock(now.current);
    const to = toClock(target);
    if (from === to) return;
    setBack(to < from);
    const duration = Math.min(400 + Math.abs(to - from) * pace, pace > 500 ? 7000 : 1800);
    let began = 0;
    const tick = (time: number) => {
      began ||= time;
      const p = Math.min((time - began) / duration, 1);
      const e = p < 0.5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2;
      now.current = p === 1 ? target : fromClock(from + (to - from) * e);
      setT(now.current);
      if (p < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }, []);

  // Fly the whole route once when the page opens
  useEffect(() => {
    fly(END, 900);
    return () => cancelAnimationFrame(frame.current);
  }, [fly]);

  useEffect(() => {
    const fit = () => setPhone(window.innerWidth < 600);
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  const visit = (id: string) => {
    if (id === active) return;
    setActive(id);
    // Bangalore is on the route twice: head for whichever visit is nearer
    const visits = route.flatMap((r, i) => (r === id ? [i] : []));
    fly(visits.reduce((a, b) => (Math.abs(b - now.current) < Math.abs(a - now.current) ? b : a)), 350);
  };

  const plane = pointAt(t);

  // A phone shows a closer view that follows the plane. Larger screens show the whole route.
  const view = phone ? { w: 560, h: 400 } : { w: W, h: H };
  const size = phone ? 1.35 : 1;
  const within = (value: number, max: number) => Math.min(Math.max(value, 0), max);
  const left = within(plane.xy[0] - view.w / 2, W - view.w);
  const top = within(plane.xy[1] - view.h / 2, H - view.h);

  const hover = (e: PointerEvent<SVGSVGElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const x = left + ((e.clientX - box.left) / box.width) * view.w;
    const y = top + ((e.clientY - box.top) / box.height) * view.h;
    const near = dots
      .map(d => ({ id: d.id, gap: Math.hypot(d.xy[0] - x, d.xy[1] - y) }))
      .sort((a, b) => a.gap - b.gap)[0];
    if (near.gap < 24) visit(near.id);
  };

  const flown =
    legs.slice(0, plane.leg).map(l => draw(l.points)).join('') +
    draw([...legs[plane.leg].points.slice(0, plane.k + 1), plane.xy]);
  const place = spot(active);

  return (
    <div className="map">
      <svg viewBox={`${left} ${top} ${view.w} ${view.h}`} onPointerMove={hover} onPointerDown={hover} aria-hidden="true">
        <path d={landPath} className="land" />
        <path d={whole} className="ahead" />
        <path d={flown} className="flown" />
        {[...dots].sort((a, b) => Number(a.id === active) - Number(b.id === active)).map(d => (
          <circle key={d.id} cx={d.xy[0]} cy={d.xy[1]} r={(d.id === active ? 7 : 4.5) * size} className={d.id === active ? 'city on' : 'city'} />
        ))}
        <path
          transform={`translate(${plane.xy[0]} ${plane.xy[1]}) rotate(${plane.angle + (back ? 180 : 0)}) scale(${1.35 * size})`}
          className={Number.isInteger(t) && route[t] === active ? 'plane landed' : 'plane'}
          d="M0-12c1.4 0 2 2 2 4v4l10 6v3L2 2v6l3 2.5V13l-5-1.5L-5 13v-2.5L-2 8V2l-10 3V2l10-6v-4c0-2 .6-4 2-4Z"
        />
      </svg>
      <p className="hint"><span className="mouse">Hover over a place</span><span className="touch">Tap a place to fly there</span></p>
      <div className="places" role="group" aria-label="Places I have lived, studied and worked">
        {dots.map(d => (
          <button
            key={d.id}
            type="button"
            className={d.side}
            style={{ left: `${(d.xy[0] / W) * 100}%`, top: `${(d.xy[1] / H) * 100}%` }}
            aria-pressed={d.id === active}
            onPointerEnter={() => visit(d.id)}
            onFocus={() => visit(d.id)}
            onClick={() => visit(d.id)}
          >
            {d.name}
          </button>
        ))}
      </div>
      <div className="card" aria-live="polite">
        <div>
          <h2>{place.name}</h2>
          {place.parts.map(part => (
            <div key={part.when}>
              <p className="when">{part.when}</p>
              <p>{part.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
