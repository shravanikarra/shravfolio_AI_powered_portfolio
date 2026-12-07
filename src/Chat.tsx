import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { callTimes, person } from './content';

const kinds = [
  { id: 'recruiter', label: 'I’m a recruiter and want to reach out', title: 'Recruiting call', reply: 'Happy to hear about it.' },
  { id: 'data', label: 'I’m a fellow data or stats enthusiast', title: 'Data and stats chat', reply: 'Always good to meet another one.' },
  { id: 'other', label: 'Something else', title: 'Chat', reply: 'Now I’m curious.' },
];

const MINUTES = 30;
const ZONE = 'America/Los_Angeles';

// The moment when clocks in Palo Alto show this date and time
const inPaloAlto = (y: number, m: number, d: number, hour: number, minute: number) => {
  const guess = Date.UTC(y, m, d, hour + 8, minute);
  const shown = Number(new Intl.DateTimeFormat('en-US', { timeZone: ZONE, hour: 'numeric', hourCycle: 'h23' }).format(guess));
  return new Date(guess - (shown - hour) * 3_600_000);
};

// The next eight weekdays in Palo Alto, starting two days from now
const nextDays = () => {
  const [y, m, d] = new Intl.DateTimeFormat('en-CA', { timeZone: ZONE }).format(new Date()).split('-').map(Number);
  const days: Date[][] = [];
  for (let i = 2; days.length < 8; i += 1) {
    const day = new Date(Date.UTC(y, m - 1, d + i));
    if (day.getUTCDay() % 6 === 0) continue;
    days.push(callTimes.map(([h, min]) => inPaloAlto(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate(), h, min)));
  }
  return days;
};

const stamp = (d: Date) => d.toISOString().replace(/[-:]|\.\d{3}/g, '');
const show = (d: Date, options: Intl.DateTimeFormatOptions) => d.toLocaleString('en-US', options);

export default function Chat() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [kind, setKind] = useState('');
  const [step, setStep] = useState<'who' | 'when'>('who');
  const [day, setDay] = useState(0);
  const [time, setTime] = useState<Date | null>(null);
  const [opened, setOpened] = useState(false);
  const days = useMemo(nextDays, []);
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone.replace(/_/g, ' ');
  const who = kinds.find(k => k.id === kind);

  const next = (e: FormEvent) => {
    e.preventDefault();
    setStep('when');
  };

  if (step === 'who' || !who) {
    return (
      <form className="chat" onSubmit={next}>
        <div className="fields">
          <label>Your name<input required autoComplete="name" maxLength={80} value={name} onChange={e => setName(e.target.value)} /></label>
          <label>Your email<input required type="email" autoComplete="email" maxLength={120} value={email} onChange={e => setEmail(e.target.value)} /></label>
        </div>
        <fieldset>
          <legend>What brings you here?</legend>
          {kinds.map(k => (
            <label key={k.id} className="pick">
              <input required type="radio" name="kind" value={k.id} checked={kind === k.id} onChange={() => setKind(k.id)} />
              <span>{k.label}</span>
            </label>
          ))}
        </fieldset>
        <button className="go">Choose a time</button>
      </form>
    );
  }

  const title = `${who.title}: ${name.trim()} and Shravani`;
  const details = `${name.trim()} (${email.trim()})\n${who.label}\n\nRequested from ${window.location.host}`;
  const invite = time && `https://calendar.google.com/calendar/render?${new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${stamp(time)}/${stamp(new Date(time.getTime() + MINUTES * 60_000))}`,
    details,
    add: person.email,
  })}`;
  const when = time && show(time, { weekday: 'long', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZoneName: 'short' });
  const mail = time && `mailto:${person.email}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`Hi Shravani,\n\nCould we talk on ${when}?\n\n${details}`)}`;

  return (
    <div className="chat">
      <p className="hello">Hi {name.trim().split(' ')[0]}. {who.reply}</p>
      <fieldset>
        <legend>Pick a day</legend>
        <div className="slots">
          {days.map((slots, i) => (
            <button key={slots[0].getTime()} type="button" aria-pressed={i === day} onClick={() => { setDay(i); setTime(null); setOpened(false); }}>
              {show(slots[0], { weekday: 'short', month: 'short', day: 'numeric' })}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend>Pick a time for a {MINUTES}-minute call</legend>
        <div className="slots">
          {days[day].map(slot => (
            <button key={slot.getTime()} type="button" aria-pressed={slot.getTime() === time?.getTime()} onClick={() => { setTime(slot); setOpened(false); }}>
              {show(slot, { hour: 'numeric', minute: '2-digit' })}
            </button>
          ))}
        </div>
        <p className="note">Times are in your time zone ({zone}).</p>
      </fieldset>
      {invite && mail && (
        <div aria-live="polite">
          <a className="go" href={invite} target="_blank" rel="noopener noreferrer" onClick={() => setOpened(true)}>Invite me on Google Calendar</a>
          <p className="after">
            {opened
              ? 'Google Calendar opened in a new tab. Press Save there, then Send, and the invite reaches me. I’ll accept or suggest another time.'
              : `${when}. I’ll accept or suggest another time.`}
          </p>
          <p className="after">No Google Calendar? <a href={mail}>Email me this time</a></p>
        </div>
      )}
      <button type="button" className="back" onClick={() => setStep('who')}>Change your details</button>
    </div>
  );
}
