import { useEffect, useRef, useState } from 'react';
import { geoDistance } from 'd3-geo';
import Window from './Window';
import { journey } from './content';

const EARTH_MILES = 3958.8;
const legs = journey.map((s, i) => (i ? geoDistance(journey[i - 1].at, s.at) * EARTH_MILES : 0));
const round = (n: number) => (Math.round(n / 10) * 10).toLocaleString('en-US');
const total = (Math.round(legs.reduce((a, b) => a + b, 0) / 100) * 100).toLocaleString('en-US');

export default function Journey() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  // The stop nearest the reading line is the one shown in the window
  useEffect(() => {
    const update = () => {
      if (!list.current) return;
      const small = window.matchMedia('(max-width: 52rem)').matches;
      const readingLine = window.innerHeight * (small ? 0.72 : 0.6);
      let next = 0;
      Array.from(list.current.children).forEach((el, i) => {
        if (el.getBoundingClientRect().top < readingLine) next = i;
      });
      setActive(next);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div className="wrap journey">
      <div className="intro" id="top">
        <h1>From Hyderabad to Palo Alto, the long way round.</h1>
        <p className="lead">
          I’m Shravani, a data scientist who loves the piano, a good hike, and almost anything that swims or flies.
        </p>
        <p className="lead">Scroll to come along.</p>
      </div>
      <div className="seat"><Window active={active} /></div>
      <ol className="stops" id="story" ref={list}>
        {journey.map((s, i) => (
          <li key={s.place} aria-current={i === active ? 'step' : undefined}>
            <h2>{s.place}</h2>
            <p className="meta">
              {s.when}
              {i > 0 && <span>{round(legs[i])} miles from the last stop</span>}
            </p>
            <p>{s.text}</p>
            {i === journey.length - 1 && <p className="total">{total} miles so far, as the plane flies.</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}
