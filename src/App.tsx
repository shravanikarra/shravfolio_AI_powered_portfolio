import Interval from './Interval';
import LifeCurve from './LifeCurve';
import { person, story, tools, work, writing } from './content';

const SELLOFF = 'https://github.com/shravanikarra/big-selloff-next-day';

export default function App() {
  return (
    <>
      <a className="skip" href="#story">Skip to content</a>
      <header className="hero">
        <nav className="wrap nav" aria-label="Main">
          <a href="#top" className="name">{person.name}</a>
          <div>
            <a href="#story">Story</a>
            <a href="#work">Work</a>
            <a href="#writing">Writing</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>
        <div className="wrap hero-grid" id="top">
          <div>
            <h1>I work out how long things last.</h1>
            <p className="lead">
              I’m Shravani, a Senior Data Scientist at Rivian. I estimate when vehicle parts will fail, so teams can plan for it.
            </p>
            <p className="lead">
              The same question turns up everywhere. How long will a customer stay? When will a loan go bad? Move the slider to see how I think about it.
            </p>
          </div>
          <LifeCurve />
        </div>
      </header>

      <main className="wrap">
        <section id="story" className="split">
          <h2>My story</h2>
          <ol className="story">
            {story.map(c => (
              <li key={c.place}>
                <div>
                  <h3>{c.place}</h3>
                  <p className="years">{c.years}</p>
                </div>
                <p>{c.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="work">
          <h2>Questions I’ve worked on</h2>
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

        <section id="tools" className="split">
          <h2>Small tools I’ve made</h2>
          <ul className="plain">
            {tools.map(t => (
              <li key={t.name}>
                <h3><a href={t.url}>{t.name}</a></h3>
                <p>{t.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="writing" className="split">
          <div>
            <h2>Writing</h2>
            <p><a href={person.medium}>All my posts on Medium</a></p>
          </div>
          <ul className="plain">
            {writing.map(w => (
              <li key={w.url}>
                <h3><a href={w.url}>{w.title}</a></h3>
                <p>{w.where}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer id="contact">
        <div className="wrap">
          <h2>Have a question worth measuring?</h2>
          <p className="lead"><a href={`mailto:${person.email}`}>{person.email}</a></p>
          <p>
            <a href={person.linkedin}>LinkedIn</a>
            <a href={person.github}>GitHub</a>
          </p>
        </div>
      </footer>
    </>
  );
}
