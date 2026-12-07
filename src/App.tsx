import Chat from './Chat';
import Interval from './Interval';
import Piano from './Piano';
import RouteMap from './RouteMap';
import { jobs, person, tools, work, writing } from './content';

const SELLOFF = 'https://github.com/shravanikarra/big-selloff-next-day';

export default function App() {
  return (
    <>
      <a className="skip" href="#me">Skip to content</a>
      <header className="hero" id="top">
        <nav className="wrap nav" aria-label="Main">
          <a href="#top" className="name">{person.name}</a>
          <div>
            <a href="#work">Work</a>
            <a href="#projects">Projects</a>
            <a href="#blog">Blog</a>
            <a href="#chat" className="cta">Want to chat?</a>
          </div>
        </nav>
        <div className="wrap intro">
          <h1>From Hyderabad to Palo&nbsp;Alto, the long way round.</h1>
          <p className="lead">
            Hi, I’m Shrav! I’m a data scientist. I bring together data from different places, build it up from raw tables to models, and help teams use it to change how they work. So far that’s been in finance and in making electric vehicles.
          </p>
        </div>
        <RouteMap />
      </header>

      <main>
        <section id="me" className="wrap me">
          <div>
            <h2>Get me started on</h2>
            <p className="loves">
              markets, statistics, sea creatures, airplanes, animals in general, a good trail, or the piano!
            </p>
          </div>
          <Piano />
        </section>

        <section id="work" className="tint">
          <div className="wrap">
            <h2>Some things I’ve worked on</h2>
            <ul className="rows">
              {jobs.map(j => (
                <li key={j.what}>
                  <h3>{j.what}</h3>
                  <p>{j.how}</p>
                  <span>{j.where}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="projects" className="wrap">
          <h2>Questions I got curious about, mostly in finance</h2>
          <article className="feature">
            <div>
              <h3>Does the market always bounce back after a big drop?</h3>
              <p>
                No. Over 20 years of S&amp;P 500 data, the day after a drop of 2% or more was up 59% of the time, against 53% on other days.
              </p>
              <p>
                A simple test said the bounce was real. But the market swings twice as much after a big drop, and that test ignores it. Once I allowed for it, the result could be luck.
              </p>
              <p><a href={SELLOFF}>Read the analysis on GitHub</a></p>
              <p className="note">My question and plan, code written with Claude. Not investment advice.</p>
            </div>
            <figure>
              <figcaption>Extra return on the next day, in percentage points</figcaption>
              <Interval />
              <p className="note">The bar is the range of likely values. It includes zero, so I can’t rule out “no bounce”.</p>
            </figure>
          </article>
          <ul className="rows">
            {work.map(w => (
              <li key={w.url}>
                <h3><a href={w.url}>{w.question}</a></h3>
                <p>{w.answer}</p>
                <span>{w.year}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="blog" className="wrap pair">
          <div>
            <h2>My blog</h2>
            <ul className="plain">
              {writing.map(w => (
                <li key={w.url}>
                  <h3><a href={w.url}>{w.title}</a></h3>
                  <p>{w.where}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Small tools I’ve made</h2>
            <ul className="plain">
              {tools.map(t => (
                <li key={t.name}>
                  <h3><a href={t.url}>{t.name}</a></h3>
                  <p>{t.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="chat" className="talk">
          <div className="wrap pair">
            <div>
              <h2>Want to chat?</h2>
              <p className="lead">Tell me who you are and pick a time for a call.</p>
            </div>
            <Chat />
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <span>{person.name}, Palo Alto</span>
          <a href={`mailto:${person.email}`}>Email</a>
          <a href={person.linkedin}>LinkedIn</a>
          <a href={person.github}>GitHub</a>
          <a href={person.medium}>Medium</a>
        </div>
      </footer>
    </>
  );
}
