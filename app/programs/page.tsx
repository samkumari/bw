'use client';

import Link from 'next/link';
import { useState } from 'react';
import { programs } from '../data';

export default function ProgramsPage() {
  const [filter,setFilter] = useState('All');
  const categories = ['All',...Array.from(new Set(programs.map(p => p.category)))];
  const visible = filter === 'All' ? programs : programs.filter(p => p.category === filter);
  return (
    <main>
      <section className="page-hero"><span className="eyebrow">Program discovery</span><h1>Find the right experience.</h1><p>Explore practical programs for different age groups, learning goals and workshop formats.</p></section>
      <section className="content-section">
        <div className="filter-bar" aria-label="Filter programs">{categories.map(category => <button key={category} className={filter === category ? 'active' : ''} onClick={() => setFilter(category)}>{category}</button>)}</div>
        <div className="program-grid">{visible.map((program,index) => (
          <article className="program-card" key={program.slug}>
            <div className="program-art" style={{'--program':program.color} as React.CSSProperties}><span>{String(index+1).padStart(2,'0')}</span><div className="program-symbol">{program.shortName}</div></div>
            <div className="program-content"><span className="program-category">{program.category}</span><h3>{program.name}</h3><p>{program.description}</p><dl><div><dt>Audience</dt><dd>{program.age}</dd></div><div><dt>Duration</dt><dd>{program.duration}</dd></div></dl><Link href={`/programs/${program.slug}`}>Explore program</Link></div>
          </article>
        ))}</div>
      </section>
    </main>
  );
}
