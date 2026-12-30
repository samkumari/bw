'use client';

import { useState } from 'react';

type Props = { onExit: () => void };
type Venture = { name: string; tag: string; idea: string; demand: number; price: number; icon: string };
const ventures: Venture[] = [
  { name: 'Refill Route', tag: 'CLIMATE TECH', idea: 'A campus map that helps students find water refill stations.', demand: 850, price: 180, icon: '↻' },
  { name: 'Study Buddy', tag: 'LEARNING', idea: 'A peer study-match service for group revision sessions.', demand: 1050, price: 140, icon: '✳' },
  { name: 'Fix-It Club', tag: 'COMMUNITY', idea: 'A neighborhood workshop to repair and reuse everyday items.', demand: 700, price: 220, icon: '⚙' }
];
const totalBudget = 100000;

export default function StartupSimulatorGame({ onExit }: Props) {
  const [ventureIndex, setVentureIndex] = useState<number | null>(null);
  const [research, setResearch] = useState(20000);
  const [product, setProduct] = useState(45000);
  const [outreach, setOutreach] = useState(20000);
  const [launched, setLaunched] = useState(false);
  const [feedback, setFeedback] = useState('');
  const venture = ventureIndex === null ? null : ventures[ventureIndex];
  const spent = research + product + outreach;
  const remaining = totalBudget - spent;
  const customers = venture ? Math.max(0, Math.round(venture.demand + research / 1000 * 24 + product / 1000 * 7 + outreach / 1000 * 32)) : 0;
  const revenue = venture ? customers * venture.price : 0;
  const profit = revenue - spent;
  const planReady = research >= 15000 && product >= 30000 && outreach >= 10000 && remaining >= 0;

  function startOver() {
    setVentureIndex(null);
    setResearch(20000);
    setProduct(45000);
    setOutreach(20000);
    setLaunched(false);
    setFeedback('');
  }

  function launch() {
    setLaunched(true);
    setFeedback(planReady
      ? 'Your team has a balanced launch plan. Now compare your projected revenue with the money you invested.'
      : remaining < 0
        ? 'The plan is over budget. Rebalance the allocations before your team can launch.'
        : 'A launch needs a little validation, a working product and a way to reach customers. Rebalance and try again.');
  }

  return (
    <section className="game-shell startup-game" aria-label="Startup Simulator game">
      <header className="game-topbar">
        <button className="game-back" type="button" onClick={onExit}>← All games</button>
        <span className="game-kicker">STARTUP SIMULATOR <i>•</i> THE FIRST LAUNCH</span>
        <button className="game-reset" type="button" onClick={startOver}>↻ New venture</button>
      </header>
      <div className="game-title-row"><div><span className="game-eyebrow">Every big idea needs a thoughtful plan</span><h2>{venture ? venture.name : 'Can your idea find its people?'}</h2><p>{venture ? venture.idea : 'Choose a student-friendly venture, invest your seed budget and see how your decisions shape the launch.'}</p></div><div className="startup-budget"><span>SEED BUDGET</span><strong>$100,000</strong></div></div>
      {ventureIndex === null ? <div className="venture-grid">{ventures.map((item, index) => <button type="button" key={item.name} className={`venture-card venture-${index + 1}`} onClick={() => { setVentureIndex(index); setFeedback(''); }}><span className="venture-icon">{item.icon}</span><small>{item.tag}</small><strong>{item.name}</strong><p>{item.idea}</p><b>Explore this idea →</b></button>)}</div> : null}
      {venture ? <div className="startup-layout">
        <div className="startup-planner">
          <div className="planner-heading"><div><span className="game-eyebrow">ROUND 01 / MAKE YOUR PLAN</span><h3>Where will you invest?</h3><p>Move the sliders. Your total must stay within the seed budget.</p></div><div className={`budget-remaining${remaining < 0 ? ' budget-over' : ''}`}><small>LEFT TO ALLOCATE</small><strong>{remaining < 0 ? `-$${Math.abs(remaining).toLocaleString()}` : `$${remaining.toLocaleString()}`}</strong></div></div>
          <div className="allocation-row"><div className="allocation-icon">⌕</div><div><strong>Customer research</strong><small>Talk to people. Learn what they need.</small><input type="range" min="0" max="60000" step="5000" value={research} onChange={event => { setResearch(Number(event.target.value)); setLaunched(false); }} aria-label="Investment in customer research"/></div><output>${research.toLocaleString()}</output></div>
          <div className="allocation-row"><div className="allocation-icon">✳</div><div><strong>Build the product</strong><small>Make a useful first version and test it.</small><input type="range" min="0" max="70000" step="5000" value={product} onChange={event => { setProduct(Number(event.target.value)); setLaunched(false); }} aria-label="Investment in product development"/></div><output>${product.toLocaleString()}</output></div>
          <div className="allocation-row"><div className="allocation-icon">↗</div><div><strong>Reach your community</strong><small>Help the right people find your idea.</small><input type="range" min="0" max="60000" step="5000" value={outreach} onChange={event => { setOutreach(Number(event.target.value)); setLaunched(false); }} aria-label="Investment in outreach"/></div><output>${outreach.toLocaleString()}</output></div>
          <div className="allocation-total"><span>Planned investment</span><strong>${spent.toLocaleString()} <small>/ $100,000</small></strong></div>
          <button type="button" className="game-primary" onClick={launch}>{launched ? 'Run the launch again' : 'Launch the venture'} <span>→</span></button>
          {feedback ? <div className={`game-feedback ${planReady ? 'feedback-success' : 'feedback-error'}`} role="status">{feedback}</div> : null}
        </div>
        <aside className="startup-side">
          <div className="venture-summary"><span className="venture-icon">{venture.icon}</span><small>{venture.tag}</small><h3>{venture.name}</h3><p>{venture.idea}</p></div>
          <div className="market-note"><strong>Market signal</strong><span>Early conversations suggest about {venture.demand.toLocaleString()} people may be interested. Your research and outreach choices will shape the launch estimate.</span></div>
          {launched ? <div className="launch-results"><span className="game-eyebrow">PROJECTED LAUNCH</span><div><small>Potential customers</small><strong>{customers.toLocaleString()}</strong></div><div><small>Projected revenue</small><strong>${revenue.toLocaleString()}</strong></div><div><small>After your investment</small><strong className={profit >= 0 && planReady ? 'profit-positive' : 'profit-negative'}>{planReady ? `${profit >= 0 ? '+' : '−'}$${Math.abs(profit).toLocaleString()}` : 'Plan needs work'}</strong></div></div> : <div className="market-note"><strong>Think like a founder</strong><span>Validate the need, build something useful, and make sure the people who need it can find it.</span></div>}
          {launched && planReady ? <button className="game-next" type="button" onClick={startOver}>Try another venture <span>↻</span></button> : null}
        </aside>
      </div> : null}
    </section>
  );
}
