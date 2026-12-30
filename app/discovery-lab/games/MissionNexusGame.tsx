'use client';

import { useState } from 'react';

type Props = { onExit: () => void };
type ChoiceMission = { kind: 'choice'; title: string; briefing: string; question: string; options: string[]; answer: number; explanation: string };
type CircuitMission = { kind: 'circuit'; title: string; briefing: string; question: string; answer: number[]; explanation: string };
type SequenceMission = { kind: 'sequence'; title: string; briefing: string; question: string; steps: string[]; answer: string[]; explanation: string };
type Mission = ChoiceMission | CircuitMission | SequenceMission;

const missions: Mission[] = [
  {
    kind: 'choice', title: 'The signal pattern', briefing: 'An incoming signal is repeating a sequence. Predict its next pulse.',
    question: '2  ·  4  ·  8  ·  16  ·  ?', options: ['18', '24', '32', '34'], answer: 2,
    explanation: 'Each pulse doubles. 16 × 2 = 32.'
  },
  {
    kind: 'choice', title: 'The airlock logic', briefing: 'Two crew members left notes before the station doors sealed.',
    question: 'Mira says, “The key is in the lab.” Arun says, “The key is not in the lab.” Exactly one note is true. What can you conclude?',
    options: ['The key is definitely in the lab', 'The key is definitely not in the lab', 'One note is false, but we need another clue'], answer: 2,
    explanation: 'The statements contradict one another. Exactly one is true in either location, so this clue alone cannot locate the key.'
  },
  {
    kind: 'circuit', title: 'Restore the power grid', briefing: 'Reroute power to the three blue research modules. Leave every other circuit off.',
    question: 'Switch on circuits 1, 3 and 5.', answer: [0, 2, 4],
    explanation: 'The three blue modules are connected to circuits 1, 3 and 5.'
  },
  {
    kind: 'sequence', title: 'Reboot the lab', briefing: 'The station reboot sequence was scrambled. Put the steps in a safe order.',
    question: 'Move each step up or down until the reboot sequence is correct.',
    steps: ['Restore life support', 'Run system diagnostics', 'Reconnect the power core', 'Unlock the research lab'],
    answer: ['Reconnect the power core', 'Restore life support', 'Run system diagnostics', 'Unlock the research lab'],
    explanation: 'Restore power first, bring life support online, check system health, then unlock the lab.'
  },
  {
    kind: 'choice', title: 'The coolant alert', briefing: 'A temperature sensor is rising and the cooling fans have stopped.',
    question: 'The station log says the fan controller lost power after a loose cable warning. What should the crew check first?',
    options: ['Replace the temperature sensor', 'Inspect and reseat the fan controller power cable', 'Turn off every station alarm'], answer: 1,
    explanation: 'Start with the known cause in the log: safely inspect the controller power connection, then verify the fan and temperature.'
  }
];

export default function MissionNexusGame({ onExit }: Props) {
  const [missionIndex, setMissionIndex] = useState(0);
  const [solved, setSolved] = useState<number[]>([]);
  const [choice, setChoice] = useState<number | null>(null);
  const [circuits, setCircuits] = useState<number[]>([]);
  const [sequence, setSequence] = useState<string[]>(missions[3].kind === 'sequence' ? [...missions[3].steps] : []);
  const [feedback, setFeedback] = useState('');
  const mission = missions[missionIndex];
  const complete = solved.length === missions.length;

  function advance() {
    if (missionIndex < missions.length - 1) setMissionIndex(index => index + 1);
    setChoice(null);
    setCircuits([]);
    setSequence(missions[3].kind === 'sequence' ? [...missions[3].steps] : []);
    setFeedback('');
  }

  function answer(correct: boolean, explanation: string) {
    if (!correct) {
      setFeedback(`Not quite. ${explanation}`);
      return;
    }
    setSolved(current => current.includes(missionIndex) ? current : [...current, missionIndex]);
    setFeedback(`Mission complete. ${explanation}`);
  }

  function moveStep(index: number, offset: number) {
    const target = index + offset;
    if (target < 0 || target >= sequence.length) return;
    setSequence(current => {
      const next = [...current];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }

  return (
    <section className="game-shell nexus-game" aria-label="Mission Nexus game">
      <header className="game-topbar">
        <button className="game-back" type="button" onClick={onExit}>← All games</button>
        <span className="game-kicker">MISSION NEXUS <i>•</i> RESEARCH STATION</span>
        <button className="game-reset" type="button" onClick={() => { setMissionIndex(0); setSolved([]); setChoice(null); setCircuits([]); setSequence(missions[3].kind === 'sequence' ? [...missions[3].steps] : []); setFeedback(''); }}>↻ Restart</button>
      </header>
      <div className="nexus-heading">
        <div><span className="game-eyebrow">Five systems. One station.</span><h2>Bring Nexus back online.</h2><p>Think carefully, solve each station challenge and bring the research base back to life.</p></div>
        <div className="nexus-progress" aria-label={`${solved.length} of ${missions.length} missions complete`}><strong>{String(solved.length).padStart(2, '0')}<small> / {missions.length}</small></strong><span>systems restored</span><div>{missions.map((_, index) => <i key={index} className={solved.includes(index) ? 'restored' : ''} />)}</div></div>
      </div>
      <div className="nexus-layout">
        <aside className="nexus-station-list" aria-label="Station systems">
          {missions.map((item, index) => <button key={item.title} type="button" className={`nexus-station${index === missionIndex ? ' selected' : ''}${solved.includes(index) ? ' restored' : ''}`} onClick={() => { if (index <= missionIndex || solved.includes(index)) { setMissionIndex(index); setFeedback(''); } }} disabled={index > missionIndex && !solved.includes(index)}>
            <span>{solved.includes(index) ? '✓' : `0${index + 1}`}</span><strong>{item.title}</strong><small>{['Pattern scan', 'Logic archive', 'Circuit relay', 'Sequence core', 'System repair'][index]}</small>
          </button>)}
        </aside>
        <article className="nexus-console">
          <div className="console-status"><span><i className={solved.includes(missionIndex) ? 'status-on' : ''} /> SYSTEM {solved.includes(missionIndex) ? 'RESTORED' : 'OFFLINE'}</span><span>SECTOR {String(missionIndex + 1).padStart(2, '0')}</span></div>
          <span className="game-eyebrow">MISSION {String(missionIndex + 1).padStart(2, '0')}</span>
          <h3>{mission.title}</h3>
          <p className="mission-briefing">{mission.briefing}</p>
          <div className="mission-prompt"><span>YOUR TASK</span><p>{mission.question}</p></div>
          {mission.kind === 'choice' ? <div className="nexus-options">{mission.options.map((option, index) => <button key={option} type="button" className={choice === index ? 'chosen' : ''} onClick={() => setChoice(index)}><span>{String.fromCharCode(65 + index)}</span>{option}</button>)}</div> : null}
          {mission.kind === 'circuit' ? <div className="circuit-board" aria-label="Toggle circuit switches">{Array.from({ length: 5 }, (_, index) => <button key={index} type="button" aria-pressed={circuits.includes(index)} className={circuits.includes(index) ? 'circuit-on' : ''} onClick={() => setCircuits(current => current.includes(index) ? current.filter(value => value !== index) : [...current, index])}><span className="circuit-node">{circuits.includes(index) ? '⚡' : '○'}</span><small>CIRCUIT {index + 1}</small></button>)}</div> : null}
          {mission.kind === 'sequence' ? <div className="sequence-list">{sequence.map((step, index) => <div className="sequence-item" key={step}><span>{String(index + 1).padStart(2, '0')}</span><strong>{step}</strong><div><button type="button" onClick={() => moveStep(index, -1)} disabled={index === 0} aria-label={`Move ${step} earlier`}>↑</button><button type="button" onClick={() => moveStep(index, 1)} disabled={index === sequence.length - 1} aria-label={`Move ${step} later`}>↓</button></div></div>)}</div> : null}
          {feedback ? <div className={`game-feedback ${feedback.startsWith('Mission complete') ? 'feedback-success' : 'feedback-error'}`} role="status">{feedback}</div> : null}
          <div className="nexus-actions">
            {!solved.includes(missionIndex) ? <button className="game-primary" type="button" onClick={() => {
              if (mission.kind === 'choice') answer(choice === mission.answer, mission.explanation);
              else if (mission.kind === 'circuit') answer([...circuits].sort().join(',') === [...mission.answer].sort().join(','), mission.explanation);
              else answer(sequence.join('|') === mission.answer.join('|'), mission.explanation);
            }}>{mission.kind === 'circuit' ? 'Route the power' : mission.kind === 'sequence' ? 'Run the sequence' : 'Submit answer'} <span>→</span></button> : <button className="game-primary" type="button" onClick={advance}>{missionIndex === missions.length - 1 ? 'Station restored' : 'Next system'} <span>→</span></button>}
            <span>{complete ? 'All five systems restored. Excellent work, engineer.' : `${solved.length} of ${missions.length} systems online`}</span>
          </div>
        </article>
      </div>
    </section>
  );
}
