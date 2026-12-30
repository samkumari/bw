'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

export default function InstitutionsPage() {
  const [age,setAge] = useState('Classes 8-12');
  const [duration,setDuration] = useState('1-3 days');
  const suggestion = useMemo(() => age.includes('6') ? 'Creative Inventors Lab or Speak Up and Lead' : 'Agentic AI Creators or Entrepreneurship Studio', [age]);
  const offers = [
    ['One-Day Workshops','Single day','Classes 6-12','Interactive, facilitator-led sessions','Open room and standard AV'],
    ['Multi-Day Bootcamps','2-3 days','Classes 6-12','Deeper project development','Team tables and program-specific equipment'],
    ['Innovation and Technology Clubs','Recurring','Selected student groups','Ongoing practice and mentorship','A recurring timetable and meeting space'],
    ['Hackathons and Innovation Challenges','Event format','Classes 8-12','Team-based problem solving','Event hall, judging plan and AV']
  ];
  return (
    <main>
      <section className="page-hero"><span className="eyebrow">Partnerships for institutions</span><h1>Future-Ready Learning. Designed for Your Institution.</h1><p>Flexible formats, age-appropriate delivery and practical student outcomes.</p><Link className="button" href="/contact">Schedule a Demo</Link></section>
      <section className="content-section">
        <h2>Partnership formats</h2><div className="offer-grid">{offers.map((offer,i)=><article className="offer-card" key={offer[0]}><span className="eyebrow">0{i+1}</span><h3>{offer[0]}</h3><dl><dt>Duration</dt><dd>{offer[1]}</dd><dt>Audience</dt><dd>{offer[2]}</dd><dt>Learning outcomes</dt><dd>{offer[3]}</dd><dt>Requirements</dt><dd>{offer[4]}</dd></dl></article>)}</div>
      </section>
      <section className="content-section"><h2>How we partner</h2><div className="process-grid">{['Connect','Customize','Conduct','Review'].map((step,i)=><article className="process-card" key={step}><span>{i+1}</span><h3>{step}</h3><p>{['Understand institutional goals','Agree outcomes, schedule and requirements','Facilitate an active student experience','Share reflections and next steps'][i]}</p></article>)}</div></section>
      <section className="content-section"><h2>Workshop discovery</h2><div className="form-grid"><label>Student age group<select value={age} onChange={e=>setAge(e.target.value)}><option>Classes 6-8</option><option>Classes 8-12</option><option>Classes 11-12</option></select></label><label>Preferred duration<select value={duration} onChange={e=>setDuration(e.target.value)}><option>1 day</option><option>1-2 days</option><option>1-3 days</option></select></label></div><div className="journey-detail"><div><span className="eyebrow">Suggested starting point</span><h3>{suggestion}</h3><p>Final recommendations are confirmed after discussing learner needs, availability and infrastructure.</p></div></div></section>
    </main>
  );
}
