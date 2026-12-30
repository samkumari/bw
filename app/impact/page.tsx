import Link from 'next/link';
import { journeyPhotos } from '../data';

export const metadata = { title: 'Our Impact' };

export default function ImpactPage() {
  return (
    <main>
      <section className="page-hero about-hero">
        <span className="eyebrow">Learning in action</span>
        <h1>Big ideas are even better <em>when they leave the page.</em></h1>
        <p>From packed auditoriums to hands-on labs, BridgeWay workshops give learners space to explore emerging technology, make things together and share their ideas.</p>
        <a className="text-link" href="#impact-gallery">See moments from our workshops <span aria-hidden="true">↓</span></a>
      </section>
      <section className="journey-gallery impact-gallery" id="impact-gallery">
        <div className="section-heading">
          <div><span className="eyebrow">The people, the projects, the moments</span><h2>Our journey in action.</h2></div>
          <span className="gallery-note">A few favorite moments from the BridgeWay community.</span>
        </div>
        <div className="gallery-grid">
          {journeyPhotos.map(photo => (
            <figure className="gallery-card" key={photo.image}>
              <img src={photo.image} alt={photo.alt} />
              <figcaption><span>{photo.category}</span><strong>{photo.title}</strong></figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="content-section">
        <div className="offer-grid">
          <article className="offer-card"><span className="eyebrow">AI & technology</span><h3>Try it. Question it. Build with it.</h3><p>Hands-on exploration turns new tools into something learners can understand and use thoughtfully.</p></article>
          <article className="offer-card"><span className="eyebrow">Innovation</span><h3>Ideas become prototypes.</h3><p>Creative challenges help students move from a real-world problem to a first version they can test.</p></article>
          <article className="offer-card"><span className="eyebrow">Student voice</span><h3>Make the thinking visible.</h3><p>Presenting, pitching and reflecting helps learners share what they made and how they got there.</p></article>
          <article className="offer-card"><span className="eyebrow">For institutions</span><h3>Make it fit your learners.</h3><p>Workshops and bootcamps can be shaped around your students, goals and schedule.</p></article>
        </div>
        <div className="journey-detail">
          <div><span className="eyebrow">Bring a workshop to your campus</span><h3>Let&apos;s make room for the next big idea.</h3><p>Tell us about your learners and we&apos;ll find a hands-on format that fits.</p><Link className="button" href="/contact">Start a conversation</Link></div>
        </div>
      </section>
    </main>
  );
}
