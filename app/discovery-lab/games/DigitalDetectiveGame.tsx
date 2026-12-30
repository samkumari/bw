'use client';

import { useState } from 'react';

type Props = { onExit: () => void };
type CaseFile = { sender: string; address: string; subject: string; message: string; suspicious: boolean; clues: string[]; explain: string };

const cases: CaseFile[] = [
  {
    sender: 'Campus IT Desk', address: 'support@campus-help.example', subject: 'Action required: verify your student account',
    message: 'Your account will be paused today. Sign in using the attached form and confirm your password to keep access.',
    suspicious: true, clues: ['Unexpected urgency', 'Sender address does not match the school', 'Asks for a password'],
    explain: 'Urgency, an unfamiliar sender domain and a password request are strong warning signs. Never send a password by email.'
  },
  {
    sender: 'Bridgeway Learning Library', address: 'library@bridgeway.example', subject: 'Your monthly workshop reading list',
    message: 'Here are this month’s optional articles about design thinking and classroom prototyping. You can also find them in the usual library catalogue.',
    suspicious: false, clues: ['Expected monthly update', 'No request for private information'],
    explain: 'This is a routine update with no pressure or request for sensitive information. If unsure, check the catalogue directly.'
  },
  {
    sender: 'Student Awards Team', address: 'prize-claim@winner-center.example', subject: 'You have been selected — claim your grant now',
    message: 'Reply with your date of birth and one-time sign-in code within 10 minutes so we can transfer your award.',
    suspicious: true, clues: ['Unexpected prize or grant', 'Short deadline', 'Requests a one-time code'],
    explain: 'A surprise reward plus time pressure and a request for a sign-in code is suspicious. One-time codes should never be shared.'
  },
  {
    sender: 'Project Team', address: 'updates@school-project.example', subject: 'Notes from today’s prototype review',
    message: 'Thanks for sharing your prototype. The notes are posted in the class workspace. Open the workspace using your saved bookmark to review them.',
    suspicious: false, clues: ['Expected project update', 'Points to a familiar saved workspace'],
    explain: 'The update matches a known project and directs you to a familiar workspace. When in doubt, navigate there yourself.'
  }
];

export default function DigitalDetectiveGame({ onExit }: Props) {
  const [caseIndex, setCaseIndex] = useState(0);
  const [foundClues, setFoundClues] = useState<string[]>([]);
  const [feedback, setFeedback] = useState('');
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState<number[]>([]);
  const current = cases[caseIndex];
  const done = completed.includes(caseIndex);
  const allDone = completed.length === cases.length;

  function decide(reportSuspicious: boolean) {
    const gotItRight = reportSuspicious === current.suspicious;
    const identifiedClues = current.clues.filter(clue => foundClues.includes(clue)).length;
    const earnsPoint = gotItRight && identifiedClues === current.clues.length;
    setCompleted(previous => previous.includes(caseIndex) ? previous : [...previous, caseIndex]);
    if (earnsPoint) setScore(previous => previous + 1);
    setFeedback(`${gotItRight ? 'Good call.' : 'Take another look at the sender and request.'} ${identifiedClues < current.clues.length ? 'You missed a clue.' : ''} ${current.explain}`);
  }

  function chooseCase(index: number) {
    setCaseIndex(index);
    setFoundClues([]);
    setFeedback('');
  }

  return (
    <section className="game-shell detective-game" aria-label="Digital Detective game">
      <header className="game-topbar">
        <button className="game-back" type="button" onClick={onExit}>← All games</button>
        <span className="game-kicker">DIGITAL DETECTIVE <i>•</i> CASE {String(caseIndex + 1).padStart(2, '0')} OF {cases.length}</span>
        <button className="game-reset" type="button" onClick={() => { setCaseIndex(0); setFoundClues([]); setCompleted([]); setScore(0); setFeedback(''); }}>↻ Start over</button>
      </header>
      <div className="game-title-row"><div><span className="game-eyebrow">Pause. Inspect. Decide.</span><h2>Every message leaves clues.</h2><p>Review the fictional message. Spot the clues, then decide whether you would trust it.</p></div><div className="detective-score"><strong>{score}</strong><span>perfect cases</span></div></div>
      <div className="detective-layout">
        <aside className="case-list" aria-label="Message cases">{cases.map((item, index) => <button type="button" key={item.subject} className={`${index === caseIndex ? 'case-selected' : ''}${completed.includes(index) ? ' case-done' : ''}`} onClick={() => chooseCase(index)}><span>{completed.includes(index) ? '✓' : `0${index + 1}`}</span><strong>{item.sender}</strong><small>{completed.includes(index) ? 'Reviewed' : 'Unreviewed'}</small></button>)}</aside>
        <div className="detective-workspace">
          <div className="message-card">
            <div className="message-appbar"><span><i/> NEW MESSAGE <i/> TRAINING SIMULATION</span><span>•••</span></div>
            <div className="message-field"><small>FROM</small><strong>{current.sender}</strong><code>{current.address}</code></div>
            <div className="message-field"><small>SUBJECT</small><strong>{current.subject}</strong></div>
            <p className="message-body">{current.message}</p>
            <span className="fictional-label">FICTIONAL EXAMPLE — DO NOT REPLY</span>
          </div>
          <div className="clue-panel"><div><span className="game-eyebrow">INVESTIGATION NOTES</span><h3>What stands out?</h3><p>Mark the clues you noticed in this message.</p></div>
            <div className="clue-list">{current.clues.map(clue => <label key={clue}><input type="checkbox" checked={foundClues.includes(clue)} onChange={() => setFoundClues(previous => previous.includes(clue) ? previous.filter(item => item !== clue) : [...previous, clue])} disabled={done}/><span>{clue}</span></label>)}</div>
          </div>
          {!done ? <div className="detective-decisions"><strong>What would you do?</strong><div><button type="button" onClick={() => decide(true)}>⚑ Report as suspicious</button><button type="button" onClick={() => decide(false)}>✓ Looks okay</button></div></div> : null}
          {feedback ? <div className={`game-feedback ${feedback.startsWith('Good call') && foundClues.length === current.clues.length ? 'feedback-success' : 'feedback-error'}`} role="status">{feedback}</div> : null}
          {done && !allDone ? <button className="game-next" type="button" onClick={() => chooseCase((caseIndex + 1) % cases.length)}>Next message <span>→</span></button> : null}
          {allDone ? <div className="detective-finish"><strong>Case files closed.</strong><span>You spotted {score} message{score === 1 ? '' : 's'} and all the clues. Stay curious and verify before you trust.</span><button type="button" onClick={() => { setCaseIndex(0); setFoundClues([]); setCompleted([]); setScore(0); setFeedback(''); }}>Play again ↻</button></div> : null}
        </div>
      </div>
    </section>
  );
}
