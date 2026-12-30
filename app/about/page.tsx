import { founders } from '../data';

export const metadata = { title: 'About Us' };

export default function AboutPage() {
  return (
    <main>
      <section className="page-hero about-hero">
        <span className="eyebrow">A little about us</span>
        <h1>We believe the best way to learn is to <em>make something.</em></h1>
        <p>BridgeWay brings technology out of the textbook and into the hands of curious young people. We create space to ask better questions, try things out and share what they discover.</p>
        <a className="text-link" href="#founders">Meet the people behind it <span aria-hidden="true">↓</span></a>
      </section>
      <section className="content-section">
        <div className="offer-grid">
          <article className="offer-card"><span className="eyebrow">01 / Our mission</span><h3>Make learning tangible.</h3><p>Make hands-on technology, innovation and communication experiences accessible and meaningful to young learners.</p></article>
          <article className="offer-card"><span className="eyebrow">02 / Our approach</span><h3>Learn by doing.</h3><p>Connect an idea to an experiment, a prototype and the confidence to explain it.</p></article>
          <article className="offer-card"><span className="eyebrow">03 / Our promise</span><h3>Room to be curious.</h3><p>Meet learners where they are and help them explore technology thoughtfully, creatively and responsibly.</p></article>
          <article className="offer-card"><span className="eyebrow">04 / Our home</span><h3>Rooted in Hyderabad.</h3><p>Partner with schools and communities to bring fresh, practical learning experiences to students.</p></article>
        </div>
      </section>
      <section className="founders-section" id="founders">
        <div className="section-heading">
          <div><span className="eyebrow">Say hello</span><h2>The people behind BridgeWay.</h2></div>
        </div>
        <div className="founder-grid">
          {founders.map(founder => (
            <article className="founder-card" key={founder.name}>
              <div className="founder-photo"><img src={founder.image} alt={founder.name} /></div>
              <div className="founder-content">
                <span className="eyebrow">{founder.role}</span>
                <h3>{founder.name}</h3>
                <p>{founder.introduction}</p>
                <ul className="founder-focus">{founder.focus.map(item => <li key={item}>{item}</li>)}</ul>
                <div className="founder-links">
                  <a href={founder.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <span aria-hidden="true">↗</span></a>
                  <a href={`tel:${founder.phoneLink}`}>{founder.phone}</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
