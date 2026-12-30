import Link from 'next/link';
import { notFound } from 'next/navigation';
import { programs } from '../../data';

export function generateStaticParams() {
  return programs.map(program => ({slug:program.slug}));
}

export default async function ProgramDetail({params}:{params:Promise<{slug:string}>}) {
  const {slug} = await params;
  const program = programs.find(item => item.slug === slug);
  if (!program) notFound();
  return (
    <main>
      <section className="detail-hero">
        <div><span className="eyebrow">{program.category}</span><h1>{program.name}</h1><p>{program.description}</p><Link className="button" href="/contact">Enquire about this program</Link></div>
        <div className="detail-art" style={{'--blue':program.color} as React.CSSProperties}><div style={{background:program.color}}>{program.shortName}</div></div>
      </section>
      <section className="content-section detail-grid">
        <div>
          <h2>What students will learn</h2>
          <div className="curriculum">
            {program.focus.map((item,index) => <details key={item} open={index === 0}><summary>{item}</summary><p>Hands-on exploration supported by guided activities, team discussion and practical reflection.</p></details>)}
          </div>
        </div>
        <aside className="detail-sidebar">
          <h3>Program essentials</h3>
          <dl className="program-essentials">
            <div><dt>Recommended age</dt><dd>{program.age}</dd></div>
            <div><dt>Duration</dt><dd>{program.duration}</dd></div>
            <div><dt>Format</dt><dd>{program.format}</dd></div>
          </dl>
          <h3>Hands-on activities</h3><ul>{program.activities.map(item => <li key={item}>{item}</li>)}</ul>
          <h3>Infrastructure</h3><ul>{program.requirements.map(item => <li key={item}>{item}</li>)}</ul>
        </aside>
      </section>
    </main>
  );
}
