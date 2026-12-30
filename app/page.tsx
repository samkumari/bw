'use client';

import Link from 'next/link';
import { useState } from 'react';
import { founders, journeyPhotos, programs } from './data';

const skills = [
  { title: 'Practical technology', description: 'Learn through tools, experiments and meaningful challenges.' },
  { title: 'Creative problem-solving', description: 'Move from assumptions to testable ideas.' },
  { title: 'Collaboration', description: 'Work in teams, share perspectives and improve together.' },
  { title: 'Communication', description: 'Present thinking clearly and respond with confidence.' },
  { title: 'Responsible innovation', description: 'Consider the purpose and impact of every solution.' }
];

function Icon({name}:{name:string}) {
  const paths: Record<string,string> = {
    arrow: 'M5 12h14M13 6l6 6-6 6',
    spark: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z',
    phone: 'M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.12.9.32 1.78.59 2.63a2 2 0 01-.45 2.11L8 9.73a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.85.27 1.73.47 2.63.59A2 2 0 0122 16.92z'
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d={paths[name]} /></svg>;
}

export default function Home() {
  const [activeStage, setActiveStage] = useState(0);
  const [activeSkill, setActiveSkill] = useState(0);
  const stages = [
    ['Understand', 'Listen, observe and frame a real-world problem.', 'Empathy interviews'],
    ['Experiment', 'Try ideas, test assumptions and learn quickly.', 'Prompt and prototype'],
    ['Create', 'Turn insights into a tangible project.', 'Build with a team'],
    ['Present', 'Explain decisions, results and next steps.', 'Show and reflect']
  ];

  return (
    <>
      <main>
        <section className="hero">
          <div className="hero-copy">
            <span className="eyebrow"><span className="eyebrow-dot" />Experiential learning for schools</span>
            <h1>Bridging Classrooms to <em>Real-World Possibilities.</em></h1>
            <p>Hands-on AI, technology and innovation experiences that empower students to think creatively, build confidently and solve real-world problems.</p>
            <div className="button-row">
              <Link className="button" href="/programs">Explore Programs <Icon name="arrow" /></Link>
              <Link className="button button-secondary" href="/contact">Book a Demo</Link>
            </div>
          </div>
          <div className="hero-photo">
            <img src="/images/bridgeway/journey-hands-on-lab.jpg" alt="Students building ideas together during a BridgeWay technology workshop" />
            <div className="hero-photo-note"><span>Curiosity, meet creativity</span><strong>Real people. Real projects.</strong></div>
            <div className="hero-photo-stamp"><strong>1,200+</strong><span>young innovators<br/>and counting</span></div>
          </div>
        </section>

        <section className="journey-gallery" id="our-journey">
          <div className="section-heading">
            <div><span className="eyebrow">A little look at what we do</span><h2>Our journey, in real life.</h2></div>
            <span className="gallery-note">No stock photos. Just curious minds at work.</span>
          </div>
          <div className="gallery-grid">
            {journeyPhotos.map((photo, index) => (
              <figure className={`gallery-card gallery-card-${index + 1}`} key={photo.image}>
                <img src={photo.image} alt={photo.alt} loading="lazy" />
                <figcaption><span>{photo.category}</span><strong>{photo.title}</strong></figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="program-section" id="programs">
          <div className="section-heading">
            <div><span className="eyebrow">Our flagship programs</span><h2>Programs built for tomorrow.</h2></div>
            <Link className="text-link" href="/programs">View all programs <Icon name="arrow" /></Link>
          </div>
          <div className="program-grid">
            {programs.map((program, index) => (
              <article className="program-card" key={program.slug}>
                <div className="program-art" style={{'--program':program.color} as React.CSSProperties}>
                  <span>{String(index + 1).padStart(2,'0')}</span>
                  <div className="program-symbol">{program.shortName}</div>
                </div>
                <div className="program-content">
                  <span className="program-category">{program.category}</span>
                  <h3>{program.name}</h3>
                  <p>{program.description}</p>
                  <dl><div><dt>Audience</dt><dd>{program.age}</dd></div><div><dt>Duration</dt><dd>{program.duration}</dd></div></dl>
                  <Link href={`/programs/${program.slug}`}>Explore program <Icon name="arrow" /></Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="journey-section">
          <div className="section-heading"><div><span className="eyebrow">The BridgeWay learning experience</span><h2>From curiosity to creation.</h2></div></div>
          <div className="journey">
            {stages.map((stage, index) => (
              <button className={activeStage === index ? 'journey-step active' : 'journey-step'} key={stage[0]} onClick={() => setActiveStage(index)}>
                <span className="step-number">{index + 1}</span><strong>{stage[0]}</strong><small>{stage[2]}</small>
              </button>
            ))}
          </div>
          <div className="journey-detail">
            <div className="journey-illustration" aria-hidden="true"><span>{stages[activeStage][0].charAt(0)}</span></div>
            <div><span className="eyebrow">In this stage</span><h3>{stages[activeStage][0]}</h3><p>{stages[activeStage][1]}</p></div>
          </div>
        </section>

        <section className="beyond-section">
          <div className="beyond-heading"><span className="eyebrow">Learning beyond textbooks</span><h2>Skills students can use anywhere.</h2></div>
          <div className="beyond-grid">
            <div className="beyond-feature" id="skill-spotlight" aria-live="polite">
              <span className="feature-icon"><Icon name="spark"/></span>
              <span className="beyond-feature-label">Skill spotlight {activeSkill + 1} of {skills.length}</span>
              <h3>{skills[activeSkill].title}</h3>
              <p>{skills[activeSkill].description}</p>
            </div>
            {skills.map((skill, index) => index !== activeSkill && (
              <button
                className="beyond-skill"
                type="button"
                key={skill.title}
                aria-label={`Feature ${skill.title}`}
                aria-controls="skill-spotlight"
                onClick={() => setActiveSkill(index)}
              >
                <h3>{skill.title}</h3>
                <p>{skill.description}</p>
                <span className="beyond-skill-action">Explore skill <Icon name="arrow" /></span>
              </button>
            ))}
          </div>
        </section>

        <section className="discovery-preview">
          <div><span className="eyebrow">BridgeWay Discovery Lab</span><h2>Learning can feel like play.</h2><p>Explore creative missions that strengthen problem-solving, digital literacy and computational thinking.</p><Link className="button" href="/discovery-lab">Explore the Discovery Lab <Icon name="arrow" /></Link></div>
          <div className="game-preview">
            <div className="game-card game-one"><span>01</span><strong>Code the Bot</strong><small>Logic & algorithms</small></div>
            <div className="game-card game-two"><span>02</span><strong>Future City Builder</strong><small>Systems & design</small></div>
            <div className="game-card game-three"><span>03</span><strong>Mission Nexus</strong><small>Puzzles & reasoning</small></div>
          </div>
        </section>

        <section className="institution-cta">
          <div className="institution-art" role="img" aria-label="Illustration of an institutional innovation workshop"><div className="desk"/><div className="people"><i/><i/><i/></div></div>
          <div><span className="eyebrow">For schools and institutions</span><h2>Bring future-ready skills into your institution.</h2><p>Choose a workshop format that fits your calendar, learners and learning objectives.</p><Link className="button" href="/institutions">Book an Institutional Demo <Icon name="arrow" /></Link></div>
        </section>

        <section className="founders-section" id="founders">
          <div className="section-heading">
            <div><span className="eyebrow">The people behind BridgeWay</span><h2>Built by people who love to teach.</h2></div>
            <p className="founders-intro">Meet the facilitators bringing technology, creativity and confidence into the room.</p>
          </div>
          <div className="founder-grid">
            {founders.map(founder => (
              <article className="founder-card" key={founder.name}>
                <div className="founder-photo"><img src={founder.image} alt={founder.name} loading="lazy" /></div>
                <div className="founder-content">
                  <span className="eyebrow">{founder.role}</span>
                  <h3>{founder.name}</h3>
                  <p>{founder.introduction}</p>
                  <ul className="founder-focus">{founder.focus.map(item => <li key={item}>{item}</li>)}</ul>
                  <div className="founder-links">
                    <a href={founder.linkedin} target="_blank" rel="noreferrer">LinkedIn <Icon name="arrow" /></a>
                    <a href={`tel:${founder.phoneLink}`}>{founder.phone}</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="final-cta">
          <div><span className="eyebrow">Start a conversation</span><h2>Let&apos;s build the next generation of innovators.</h2></div>
          <div><Link className="button button-light" href="/contact">Book a Demo <Icon name="arrow" /></Link><a className="phone-link" href="mailto:bridgewayy4@gmail.com">bridgewayy4@gmail.com</a></div>
        </section>
      </main>

    </>
  );
}
