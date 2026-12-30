'use client';

import { useEffect, useRef, useState } from 'react';

type Props = { onExit: () => void };
type BlockType = 'move' | 'left' | 'right' | 'collect' | 'repeat' | 'ifClear';
type Block = { id: number; type: BlockType };
type Position = { x: number; y: number };
type Direction = 'north' | 'east' | 'south' | 'west';
type BotState = { position: Position; direction: Direction; collected: number[]; message: string; success?: boolean };
type Level = { title: string; hint: string; start: Position; direction: Direction; goal: Position; size: number; walls: Position[]; gems: Position[]; starter: BlockType[] };

const directions: Direction[] = ['north', 'east', 'south', 'west'];
const delta: Record<Direction, Position> = {
  north: { x: 0, y: -1 }, east: { x: 1, y: 0 }, south: { x: 0, y: 1 }, west: { x: -1, y: 0 }
};
const labels: Record<BlockType, string> = {
  move: '⬆ Move forward', left: '↶ Turn left', right: '↷ Turn right', collect: '✦ Collect', repeat: '⟳ Repeat 3 times', ifClear: '◇ If path is clear'
};
const levels: Level[] = [
  {
    title: 'The first signal', hint: 'Byte is facing east. Reach the beacon and collect the energy cell.',
    start: { x: 0, y: 4 } as Position, direction: 'east' as Direction, goal: { x: 4, y: 4 } as Position, size: 5,
    walls: [], gems: [{ x: 2, y: 4 }], starter: ['repeat', 'move']
  },
  {
    title: 'Around the ruins', hint: 'The old wall blocks the direct route. Find a way around and collect the cell.',
    start: { x: 0, y: 4 } as Position, direction: 'east' as Direction, goal: { x: 4, y: 0 } as Position, size: 5,
    walls: [{ x: 2, y: 4 }, { x: 2, y: 3 }, { x: 2, y: 2 }, { x: 3, y: 2 }],
    gems: [{ x: 1, y: 2 }], starter: []
  },
  {
    title: 'Debug the beacon', hint: 'This starter program crashes into a wall. Debug it, collect both cells and reach the beacon.',
    start: { x: 0, y: 4 } as Position, direction: 'east' as Direction, goal: { x: 4, y: 0 } as Position, size: 5,
    walls: [{ x: 2, y: 4 }, { x: 2, y: 3 }, { x: 2, y: 2 }, { x: 3, y: 2 }],
    gems: [{ x: 1, y: 4 }, { x: 4, y: 1 }], starter: ['move', 'move', 'move', 'move']
  }
];

export default function CodeBotGame({ onExit }: Props) {
  const [levelIndex, setLevelIndex] = useState(0);
  const [program, setProgram] = useState<Block[]>([]);
  const [bot, setBot] = useState<BotState | null>(null);
  const [running, setRunning] = useState(false);
  const [notice, setNotice] = useState('Add blocks, then run your program.');
  const [nextId, setNextId] = useState(1);
  const runningRef = useRef(false);
  const level = levels[levelIndex];

  useEffect(() => () => { runningRef.current = false; }, []);

  function addBlock(type: BlockType) {
    setProgram(current => [...current, { id: nextId, type }]);
    setNextId(id => id + 1);
  }

  function addFromTransfer(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault();
    const type = event.dataTransfer.getData('text/byte-block') as BlockType;
    if (type in labels) addBlock(type);
  }

  function resetLevel(index = levelIndex) {
    const nextLevel = levels[index];
    setLevelIndex(index);
    setProgram(nextLevel.starter.map((type, blockIndex) => ({ id: blockIndex + 1, type })));
    setNextId(nextLevel.starter.length + 1);
    setBot(null);
    setNotice(index === 2 ? 'The starter code has a bug. Can you spot it?' : 'Add blocks, then run your program.');
    runningRef.current = false;
    setRunning(false);
  }

  function runProgram() {
    if (!program.length || runningRef.current) return;
    const snapshots: BotState[] = [{
      position: level.start, direction: level.direction, collected: [], message: 'Byte is ready.'
    }];
    const current = snapshots[0];
    const isWall = (position: Position) => level.walls.some(wall => wall.x === position.x && wall.y === position.y);
    const onBoard = (position: Position) => position.x >= 0 && position.y >= 0 && position.x < level.size && position.y < level.size;
    const collectAt = (position: Position, collected: number[]) =>
      level.gems.forEach((gem, index) => {
        if (gem.x === position.x && gem.y === position.y && !collected.includes(index)) collected.push(index);
      });

    function execute(blocks: Block[]) {
      for (const block of blocks) {
        if (current.success !== undefined) return;
        if (block.type === 'repeat') {
          for (let count = 0; count < 3; count += 1) execute([{ id: block.id, type: 'move' }]);
          continue;
        }
        if (block.type === 'ifClear') {
          const step = delta[current.direction];
          const ahead = { x: current.position.x + step.x, y: current.position.y + step.y };
          execute([{ id: block.id, type: onBoard(ahead) && !isWall(ahead) ? 'move' : 'right' }]);
          continue;
        }
        if (block.type === 'left' || block.type === 'right') {
          const turn = block.type === 'left' ? -1 : 1;
          current.direction = directions[(directions.indexOf(current.direction) + turn + 4) % 4];
          current.message = `Turned ${block.type === 'left' ? 'left' : 'right'}.`;
        } else if (block.type === 'move') {
          const step = delta[current.direction];
          const next = { x: current.position.x + step.x, y: current.position.y + step.y };
          if (!onBoard(next) || isWall(next)) {
            current.message = 'Crash! A wall is in the way. Debug your instructions.';
            current.success = false;
            snapshots.push({ ...current, position: { ...current.position }, collected: [...current.collected] });
            return;
          }
          current.position = next;
          collectAt(next, current.collected);
          current.message = 'Moved one tile.';
        } else {
          collectAt(current.position, current.collected);
          current.message = 'Byte checked for an energy cell.';
        }
        const reachedGoal = current.position.x === level.goal.x && current.position.y === level.goal.y;
        const hasAllCells = current.collected.length === level.gems.length;
        if (reachedGoal) {
          if (hasAllCells) {
            current.message = 'Beacon reached! Mission complete.';
            current.success = true;
          } else {
            current.message = 'Beacon reached, but Byte missed an energy cell.';
          }
        }
        snapshots.push({ ...current, position: { ...current.position }, collected: [...current.collected] });
      }
    }

    execute(program);
    if (current.success === undefined) {
      current.message = 'Program ended before Byte reached the beacon.';
      current.success = false;
      snapshots[snapshots.length - 1] = { ...current, position: { ...current.position }, collected: [...current.collected] };
    }
    if (snapshots.length === 1) {
      setNotice('Your program needs at least one instruction.');
      return;
    }
    runningRef.current = true;
    setRunning(true);
    setNotice('Byte is following your instructions…');
    let frame = 0;
    const showNext = () => {
      if (!runningRef.current) return;
      if (frame >= snapshots.length) {
        const final = snapshots[snapshots.length - 1];
        setBot(final);
        setNotice(final.success ? final.message : final.message);
        runningRef.current = false;
        setRunning(false);
        return;
      }
      setBot(snapshots[frame]);
      frame += 1;
      window.setTimeout(showNext, 240);
    };
    showNext();
  }

  function moveBlock(index: number, offset: number) {
    setProgram(current => {
      const target = index + offset;
      if (target < 0 || target >= current.length) return current;
      const next = [...current];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  }

  return (
    <section className="game-shell codebot-game" aria-label="Code the Bot game">
      <header className="game-topbar">
        <button className="game-back" type="button" onClick={onExit}>← All games</button>
        <span className="game-kicker">CODE THE BOT <i>•</i> LEVEL {levelIndex + 1} OF {levels.length}</span>
        <button className="game-reset" type="button" onClick={() => resetLevel()}>↻ Reset level</button>
      </header>
      <div className="game-title-row"><div><span className="game-eyebrow">A Byte-sized coding adventure</span><h2>{level.title}</h2><p>{level.hint}</p></div><div className="game-pill">Collect every ✦</div></div>
      <div className="codebot-layout">
        <div className="codebot-board-wrap">
          <div className="codebot-status"><span>MISSION MAP</span><strong>{bot?.message ?? 'Plan a path to the beacon'}</strong></div>
          <div className="codebot-board" style={{ gridTemplateColumns: `repeat(${level.size}, minmax(0, 1fr))` }}>
            {Array.from({ length: level.size * level.size }, (_, index) => {
              const position = { x: index % level.size, y: Math.floor(index / level.size) };
              const wall = level.walls.some(item => item.x === position.x && item.y === position.y);
              const gemIndex = level.gems.findIndex(item => item.x === position.x && item.y === position.y);
              const isBot = bot?.position.x === position.x && bot.position.y === position.y;
              const isStart = level.start.x === position.x && level.start.y === position.y;
              const isGoal = level.goal.x === position.x && level.goal.y === position.y;
              const collected = gemIndex >= 0 && bot?.collected.includes(gemIndex);
              return <div key={index} className={`bot-tile${wall ? ' wall' : ''}${isGoal ? ' goal' : ''}${isStart ? ' start' : ''}`}>
                {wall ? <span aria-label="Obstacle">▧</span> : gemIndex >= 0 && !collected ? <span className="bot-gem" aria-label="Energy cell">✦</span> : null}
                {isGoal && !isBot ? <span aria-label="Beacon">⌂</span> : null}
                {isBot ? <span className={`bot-sprite face-${bot.direction}`} aria-label="Byte">🤖</span> : null}
              </div>;
            })}
          </div>
          <div className={`game-feedback ${bot?.success === false ? 'feedback-error' : bot?.success ? 'feedback-success' : ''}`} role="status">{notice}</div>
        </div>
        <div className="codebot-editor">
          <div className="editor-heading"><div><span className="game-eyebrow">YOUR PROGRAM</span><strong>Build your instructions</strong></div><span className="block-count">{program.length} blocks</span></div>
          <div className="block-palette" aria-label="Instruction blocks">
            {(Object.keys(labels) as BlockType[]).map(type => <button
              key={type}
              type="button"
              draggable
              onDragStart={event => event.dataTransfer.setData('text/byte-block', type)}
              onClick={() => addBlock(type)}
            >{labels[type]} <span>+</span></button>)}
          </div>
          <div className="program-dropzone" onDragOver={event => event.preventDefault()} onDrop={addFromTransfer} aria-label="Program sequence">
            {!program.length ? <span>Tap a block or drag it here to start.</span> : program.map((block, index) => <div className="program-block" key={block.id}>
              <span className="program-number">{String(index + 1).padStart(2, '0')}</span><strong>{labels[block.type]}</strong>
              <div><button type="button" disabled={running || index === 0} onClick={() => moveBlock(index, -1)} aria-label={`Move block ${index + 1} up`}>↑</button><button type="button" disabled={running || index === program.length - 1} onClick={() => moveBlock(index, 1)} aria-label={`Move block ${index + 1} down`}>↓</button><button type="button" disabled={running} onClick={() => setProgram(current => current.filter(item => item.id !== block.id))} aria-label={`Remove block ${index + 1}`}>×</button></div>
            </div>)}
          </div>
          <button className="game-primary" type="button" disabled={running || !program.length} onClick={runProgram}>{running ? 'Byte is on the move…' : '▶ Run program'}</button>
          {bot?.success && levelIndex < levels.length - 1 ? <button className="game-next" type="button" onClick={() => resetLevel(levelIndex + 1)}>Next mission <span>→</span></button> : null}
          {bot?.success && levelIndex === levels.length - 1 ? <div className="game-feedback feedback-success">All missions solved. You are a debugging pro!</div> : null}
        </div>
      </div>
    </section>
  );
}
