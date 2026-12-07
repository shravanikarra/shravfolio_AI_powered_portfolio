import { useEffect, useMemo, useRef, useState } from 'react';
import { geoDistance, geoGraticule10, geoInterpolate, geoOrthographic, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';
import world from 'world-atlas/land-110m.json';
import { journey } from './content';

const atlas = world as unknown as Topology<{ land: GeometryCollection }>;
const land = feature(atlas, atlas.objects.land);
const graticule = geoGraticule10();
const W = 400;
const H = 520;
const BASE = 175;

type Point = [number, number];
interface View { center: Point; zoom: number; progress: number }

const restAt = (i: number): View => ({ center: journey[i].at, zoom: journey[i].zoom, progress: 1 });

export default function Window({ active }: { active: number }) {
  const [view, setView] = useState<View>(() => restAt(0));
  const current = useRef(view);
  const frame = useRef(0);

  useEffect(() => {
    const start = current.current;
    const end = restAt(active);
    const show = (v: View) => { current.current = v; setView(v); };
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still || active === 0 && start.center === end.center) { show(end); return; }

    const travel = geoInterpolate(start.center, end.center);
    const far = geoDistance(start.center, end.center);
    const duration = 900 + far * 700;
    // On long flights, pull back in the middle so both ends are in sight
    const dip = Math.min(far * 0.55, 0.75);
    let began = 0;
    const tick = (now: number) => {
      began ||= now;
      const t = Math.min((now - began) / duration, 1);
      const e = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
      const zoom = (start.zoom + (end.zoom - start.zoom) * e) * (1 - dip * Math.sin(Math.PI * e) * 0.6);
      show(t === 1 ? end : { center: travel(e), zoom, progress: e });
      if (t < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
  }, [active]);

  const projection = useMemo(
    () =>
      geoOrthographic()
        .rotate([-view.center[0], -view.center[1]])
        .scale(BASE * view.zoom)
        .translate([W / 2, H / 2])
        .clipAngle(90),
    [view],
  );
  const path = geoPath(projection);
  const line = (a: Point, b: Point) => path({ type: 'LineString', coordinates: [a, b] }) ?? undefined;

  const from = active > 0 ? journey[active - 1].at : journey[0].at;
  const to = journey[active].at;
  const along = geoInterpolate(from, to);
  const plane = projection(along(view.progress)) ?? [W / 2, H / 2];
  const behind = projection(along(Math.max(view.progress - 0.02, 0))) ?? plane;
  const heading = (Math.atan2(plane[1] - behind[1], plane[0] - behind[0]) * 180) / Math.PI + 90;
  const flying = active > 0 && view.progress < 1;
  const [px, py] = projection(to) ?? plane;

  return (
    <svg className="window" viewBox={`-22 -22 ${W + 44} ${H + 44}`} role="img" aria-label={`Map showing ${journey[active].place}`}>
      <defs>
        <clipPath id="pane"><rect width={W} height={H} rx={150} /></clipPath>
      </defs>
      <rect x={-18} y={-18} width={W + 36} height={H + 36} rx={168} className="frame" />
      <g clipPath="url(#pane)">
        <rect width={W} height={H} className="sky" />
        <path d={path({ type: 'Sphere' }) ?? undefined} className="sea" />
        <path d={path(graticule) ?? undefined} className="graticule" />
        <path d={path(land) ?? undefined} className="land" />
        {journey.slice(1, active).map((s, i) => (
          <path key={s.place} d={line(journey[i].at, s.at)} className="route" />
        ))}
        {active > 0 && <path d={line(from, along(view.progress))} className="route now" />}
        {journey.slice(0, active + (flying ? 0 : 1)).map(s =>
          geoDistance(view.center, s.at) < Math.PI / 2 ? (
            <circle key={s.place} cx={projection(s.at)![0]} cy={projection(s.at)![1]} r={5} className="city" />
          ) : null,
        )}
        {!flying && <circle cx={px} cy={py} r={10} className="here" />}
        {flying && (
          <path
            transform={`translate(${plane[0]} ${plane[1]}) rotate(${heading}) scale(1.5)`}
            className="plane"
            d="M0-12c1.4 0 2 2 2 4v4l10 6v3L2 2v6l3 2.5V13l-5-1.5L-5 13v-2.5L-2 8V2l-10 3V2l10-6v-4c0-2 .6-4 2-4Z"
          />
        )}
      </g>
    </svg>
  );
}
