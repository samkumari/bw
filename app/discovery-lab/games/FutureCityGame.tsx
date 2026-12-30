'use client';

import { useState } from 'react';

type Props = { onExit: () => void };
type Building = 'home' | 'park' | 'solar' | 'school' | 'transit' | 'factory';
type Scenario = { name: string; subtitle: string; columns: number; rows: number; goals: Partial<Record<Building, number>>; maxFactory: number };

const buildings: { type: Building; label: string; icon: string; points: number }[] = [
  { type: 'home', label: 'Homes', icon: '⌂', points: 5 },
  { type: 'park', label: 'Parks', icon: '♧', points: 15 },
  { type: 'solar', label: 'Solar', icon: '☼', points: 12 },
  { type: 'school', label: 'School', icon: '▤', points: 10 },
  { type: 'transit', label: 'Transit', icon: '↔', points: 12 },
  { type: 'factory', label: 'Factory', icon: '⚙', points: -12 }
];

const scenarios: Scenario[] = [
  { name: 'A greener neighborhood', subtitle: 'Give a growing neighborhood clean energy, green space and a way to get around.', columns: 3, rows: 2, goals: { home: 2, park: 1, solar: 1, transit: 1 }, maxFactory: 1 },
  { name: 'The connected city', subtitle: 'Connect homes to schools and public transit while producing clean energy.', columns: 3, rows: 3, goals: { home: 2, school: 1, transit: 2, solar: 2 }, maxFactory: 1 },
  { name: 'A climate-ready district', subtitle: 'Design a resilient district with homes, parks, renewable power and reliable transit.', columns: 4, rows: 3, goals: { home: 3, park: 2, solar: 3, transit: 2, school: 1 }, maxFactory: 1 }
];

export default function FutureCityGame({ onExit }: Props) {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [selected, setSelected] = useState<Building>('home');
  const [city, setCity] = useState<(Building | null)[]>(Array(12).fill(null));
  const [feedback, setFeedback] = useState('');
  const scenario = scenarios[scenarioIndex];
  const plotCount = scenario.columns * scenario.rows;
  const counts = buildings.reduce((result, building) => {
    result[building.type] = city.slice(0, plotCount).filter(plot => plot === building.type).length;
    return result;
  }, {} as Record<Building, number>);
  const score = city.slice(0, plotCount).reduce((total, plot) => total + (plot ? buildings.find(building => building.type === plot)!.points : 0), 0);

  function setPlot(index: number) {
    setCity(current => {
      const next = [...current];
      next[index] = next[index] === selected ? null : selected;
      return next;
    });
    setFeedback('');
  }

  function checkCity() {
    const missing = Object.entries(scenario.goals).filter(([type, target]) => counts[type as Building] < (target ?? 0));
    if (missing.length || counts.factory > scenario.maxFactory) {
      setFeedback(missing.length ? 'Almost there! Check the district goals and adjust your city.' : 'Try reducing factories to keep the air clean.');
      return;
    }
    if (scenarioIndex < scenarios.length - 1) {
      setFeedback('District approved! The city council has a new challenge for you.');
      return;
    }
    setFeedback('Climate-ready! Your final district is open, green and powered by clean energy.');
  }

  function nextScenario() {
    const next = scenarioIndex + 1;
    setScenarioIndex(next);
    setCity(Array(12).fill(null));
    setSelected('home');
    setFeedback('');
  }

  return (
    <section className="game-shell city-game" aria-label="Future City Builder game">
      <header className="game-topbar">
        <button className="game-back" type="button" onClick={onExit}>← All games</button>
        <span className="game-kicker">FUTURE CITY BUILDER <i>•</i> DISTRICT {scenarioIndex + 1} OF {scenarios.length}</span>
        <button className="game-reset" type="button" onClick={() => { setCity(Array(12).fill(null)); setFeedback(''); }}>↻ Clear city</button>
      </header>
      <div className="game-title-row"><div><span className="game-eyebrow">Design a city people love to live in</span><h2>{scenario.name}</h2><p>{scenario.subtitle}</p></div><div className="city-score"><strong>{score}</strong><span>eco points</span></div></div>
      <div className="city-layout">
        <div className="city-workspace">
          <div className="city-skyline"><span>BRIDGEWAY FUTURE DISTRICT</span><strong>Good cities are built one choice at a time.</strong><div className="city-board" style={{ gridTemplateColumns: `repeat(${scenario.columns}, minmax(0, 1fr))` }}>
            {Array.from({ length: plotCount }, (_, index) => {
              const tile = city[index];
              const building = tile ? buildings.find(item => item.type === tile) : null;
              return <button key={index} type="button" className={`city-plot${tile ? ' occupied' : ''}${tile === selected ? ' selected-plot' : ''}`} onClick={() => setPlot(index)} aria-label={`${tile ? building?.label : 'Empty'} plot ${index + 1}; select ${buildings.find(item => item.type === selected)?.label}`}>
                {building ? <><span>{building.icon}</span><small>{building.label}</small></> : <span className="empty-plot">+</span>}
              </button>;
            })}
          </div></div>
          <div className="city-tools"><span className="game-eyebrow">Choose a building, then place it on an empty plot</span><div>{buildings.map(building => <button key={building.type} type="button" onClick={() => setSelected(building.type)} className={selected === building.type ? 'tool-selected' : ''} aria-pressed={selected === building.type}><span>{building.icon}</span><strong>{building.label}</strong><small>{building.points > 0 ? '+' : ''}{building.points} pts</small></button>)}</div></div>
        </div>
        <aside className="city-brief">
          <span className="game-eyebrow">DISTRICT PLAN</span><h3>City council goals</h3><p>Meet each target to get this neighborhood approved.</p>
          <ul>{Object.entries(scenario.goals).map(([type, target]) => {
            const building = buildings.find(item => item.type === type)!;
            const done = counts[type as Building] >= (target ?? 0);
            return <li key={type} className={done ? 'goal-done' : ''}><span>{building.icon} {building.label}</span><strong>{counts[type as Building]}/{target}</strong></li>;
          })}<li className={counts.factory <= scenario.maxFactory ? 'goal-done' : ''}><span>⚙ Factories (max)</span><strong>{counts.factory}/{scenario.maxFactory}</strong></li></ul>
          <div className="city-tip"><strong>City planner&apos;s note</strong><span>Parks and clean power boost your eco score. Factories are useful, but too many hurt air quality.</span></div>
          <button className="game-primary" type="button" onClick={checkCity}>Check my city <span>→</span></button>
          {feedback ? <div className={`game-feedback ${feedback.includes('approved') || feedback.includes('Climate-ready') ? 'feedback-success' : 'feedback-error'}`} role="status">{feedback}</div> : null}
          {feedback.includes('approved') && scenarioIndex < scenarios.length - 1 ? <button className="game-next" type="button" onClick={nextScenario}>Plan next district <span>→</span></button> : null}
          {feedback.includes('Climate-ready') ? <button className="game-next" type="button" onClick={() => { setScenarioIndex(0); setCity(Array(12).fill(null)); setFeedback(''); }}>Build another city <span>↻</span></button> : null}
        </aside>
      </div>
    </section>
  );
}
