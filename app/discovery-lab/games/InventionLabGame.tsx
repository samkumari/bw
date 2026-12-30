'use client';

import { useState } from 'react';

type Props = { onExit: () => void };
type Challenge = { title: string; problem: string; needs: string[]; prompt: string };
type Part = { id: string; name: string; icon: string; cost: number; skills: string[]; detail: string };

const challenges: Challenge[] = [
  { title: 'Cooler classrooms', problem: 'The afternoon sun makes classrooms hot, and fans use a lot of power.', needs: ['shade', 'cooling'], prompt: 'How might we keep a classroom comfortable while using less energy?' },
  { title: 'Less plastic on campus', problem: 'The lunch area fills up with single-use bottles and containers.', needs: ['reuse', 'refill'], prompt: 'How might we make reusing containers the easiest choice?' },
  { title: 'Safer school crossings', problem: 'Students cross a busy road when it is hard for drivers to see them.', needs: ['visibility', 'warning'], prompt: 'How might we help people notice the crossing sooner?' }
];

const parts: Part[] = [
  { id: 'shade', name: 'Shade canopy', icon: '▱', cost: 35, skills: ['shade'], detail: 'Blocks direct sun over the windows.' },
  { id: 'plants', name: 'Living plant wall', icon: '♧', cost: 40, skills: ['cooling'], detail: 'Adds shade and a cooler shared space.' },
  { id: 'fan', name: 'Smart fan sensor', icon: '✳', cost: 55, skills: ['cooling'], detail: 'Runs a fan only when a room needs it.' },
  { id: 'refill', name: 'Refill station', icon: '♧', cost: 45, skills: ['refill'], detail: 'Makes it easy to fill a reusable bottle.' },
  { id: 'reuse', name: 'Return-and-reuse shelf', icon: '▤', cost: 35, skills: ['reuse'], detail: 'Gives containers a clear second life.' },
  { id: 'crossing', name: 'Bright crossing lights', icon: '✦', cost: 45, skills: ['visibility'], detail: 'Makes the crossing easier to see.' },
  { id: 'warning', name: 'Motion warning beacon', icon: '⌁', cost: 50, skills: ['warning'], detail: 'Alerts drivers when someone approaches.' },
  { id: 'recycled', name: 'Recycled materials kit', icon: '⟳', cost: 20, skills: ['reuse'], detail: 'Turns recovered materials into useful parts.' }
];
const budget = 120;

export default function InventionLabGame({ onExit }: Props) {
  const [challengeIndex, setChallengeIndex] = useState<number | null>(null);
  const [stage, setStage] = useState(0);
  const [selectedParts, setSelectedParts] = useState<string[]>([]);
  const [passed, setPassed] = useState(false);
  const [feedback, setFeedback] = useState('');
  const challenge = challengeIndex === null ? null : challenges[challengeIndex];
  const chosen = parts.filter(part => selectedParts.includes(part.id));
  const cost = chosen.reduce((total, part) => total + part.cost, 0);
  const matched = challenge ? [...new Set(chosen.flatMap(part => part.skills))].filter(skill => challenge.needs.includes(skill)) : [];

  function chooseChallenge(index: number) {
    setChallengeIndex(index);
    setSelectedParts([]);
    setStage(1);
    setPassed(false);
    setFeedback('');
  }

  function testPrototype() {
    const success = Boolean(challenge && challenge.needs.every(need => matched.includes(need)) && cost <= budget);
    setPassed(success);
    setStage(2);
    setFeedback(success
      ? 'Your prototype meets the challenge goals and stays within the materials budget. Nice work!'
      : cost > budget
        ? 'The idea is over budget. Try a lower-cost combination and test again.'
        : 'Your prototype is missing a key need. Try a different component or iterate your design.');
  }

  function restart() {
    setChallengeIndex(null);
    setSelectedParts([]);
    setStage(0);
    setPassed(false);
    setFeedback('');
  }

  return (
    <section className="game-shell invention-game" aria-label="Invention Lab game">
      <header className="game-topbar">
        <button className="game-back" type="button" onClick={onExit}>← All games</button>
        <span className="game-kicker">INVENTION LAB <i>•</i> {challenge ? `PROTOTYPE ${challengeIndex! + 1}` : 'DESIGN STUDIO'}</span>
        <button className="game-reset" type="button" onClick={restart}>↻ New challenge</button>
      </header>
      <div className="game-title-row"><div><span className="game-eyebrow">Good ideas start with good questions</span><h2>{challenge ? challenge.title : 'Notice a need. Make a change.'}</h2><p>{challenge ? challenge.problem : 'Choose a real-world challenge, combine design components and test your first prototype.'}</p></div><div className="design-stepper"><span className={stage >= 1 ? 'step-active' : ''}>01 Discover</span><i/><span className={stage >= 2 ? 'step-active' : ''}>02 Prototype</span><i/><span className={stage >= 3 ? 'step-active' : ''}>03 Share</span></div></div>
      {!challenge ? <div className="challenge-grid">{challenges.map((item, index) => <button key={item.title} type="button" className={`challenge-card challenge-${index + 1}`} onClick={() => chooseChallenge(index)}><span>FIELD CHALLENGE 0{index + 1}</span><strong>{item.title}</strong><small>{item.problem}</small><b>Explore this challenge →</b></button>)}</div> : null}
      {challenge && stage === 1 ? <div className="invention-layout">
        <div className="prototype-workbench">
          <div className="workbench-heading"><div><span className="game-eyebrow">YOUR PROTOTYPE</span><h3>{challenge.prompt}</h3></div><span className={`budget-chip${cost > budget ? ' budget-over' : ''}`}>${cost} / ${budget}</span></div>
          <div className="prototype-canvas">{chosen.length ? chosen.map(part => <div key={part.id} className="prototype-part"><span>{part.icon}</span><strong>{part.name}</strong><small>${part.cost}</small></div>) : <div className="canvas-empty"><span>＋</span><strong>Your build starts here</strong><small>Pick up to three parts from the component tray.</small></div>}</div>
          <div className="prototype-controls"><span>{selectedParts.length} / 3 components selected</span><button className="game-primary" type="button" disabled={!selectedParts.length} onClick={testPrototype}>Test prototype <span>→</span></button></div>
        </div>
        <aside className="component-tray"><span className="game-eyebrow">COMPONENT TRAY</span><h3>Pick your parts</h3><p>Choose components that solve the problem. Keep the prototype under budget.</p><div>{parts.map(part => <button type="button" key={part.id} className={selectedParts.includes(part.id) ? 'part-selected' : ''} disabled={!selectedParts.includes(part.id) && selectedParts.length >= 3} onClick={() => setSelectedParts(current => current.includes(part.id) ? current.filter(item => item !== part.id) : [...current, part.id])}><span>{part.icon}</span><strong>{part.name}</strong><small>{part.detail}</small><b>${part.cost} {selectedParts.includes(part.id) ? '✓' : '+'}</b></button>)}</div></aside>
      </div> : null}
      {challenge && stage === 2 ? <div className="prototype-result">
        <span className={`result-orbit${passed ? ' result-pass' : ''}`}>{passed ? '✓' : '↻'}</span><span className="game-eyebrow">TEST RESULTS</span><h3>{passed ? 'A promising first prototype.' : 'Back to the workbench.'}</h3><p>{feedback}</p>
        <div className="test-metrics"><span><small>Budget used</small><strong>${cost} / ${budget}</strong></span><span><small>Needs addressed</small><strong>{matched.length} / {challenge.needs.length}</strong></span><span><small>Components</small><strong>{chosen.length} / 3</strong></span></div>
        <div className="prototype-result-actions"><button className="game-reset" type="button" onClick={() => { setStage(1); setFeedback(''); }}>↻ Iterate prototype</button><button className="game-primary" type="button" onClick={() => setStage(3)}>Share your idea <span>→</span></button></div>
      </div> : null}
      {challenge && stage === 3 ? <div className="invention-pitch"><span className="game-eyebrow">YOUR 30-SECOND PITCH</span><h3>{challenge.title}: from problem to possibility.</h3><div><span><small>We noticed…</small><strong>{challenge.problem}</strong></span><span><small>We designed…</small><strong>{chosen.map(part => part.name).join(' + ') || 'A first prototype'}</strong></span><span><small>Our next test…</small><strong>{passed ? 'Try this with learners and gather their feedback.' : 'Improve the prototype using the test results.'}</strong></span></div><button className="game-primary" type="button" onClick={restart}>Choose another challenge <span>↻</span></button></div> : null}
    </section>
  );
}
