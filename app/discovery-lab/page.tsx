'use client';

import { ComponentType, Suspense, lazy, useState } from 'react';

type GameId = 'code-bot' | 'future-city' | 'mission-nexus' | 'digital-detective' | 'invention-lab' | 'startup-simulator';
type GameProps = { onExit: () => void };
type Game = { id: GameId; name: string; category: string; description: string; level: string; color: string; icon: string };

const gameModules: Record<GameId, React.LazyExoticComponent<ComponentType<GameProps>>> = {
  'code-bot': lazy(() => import('./games/CodeBotGame')),
  'future-city': lazy(() => import('./games/FutureCityGame')),
  'mission-nexus': lazy(() => import('./games/MissionNexusGame')),
  'digital-detective': lazy(() => import('./games/DigitalDetectiveGame')),
  'invention-lab': lazy(() => import('./games/InventionLabGame')),
  'startup-simulator': lazy(() => import('./games/StartupSimulatorGame'))
};

const games: Game[] = [
  { id: 'code-bot', name: 'Code the Bot', category: 'Logic & algorithms', description: 'Guide Byte through obstacle courses using commands, loops, conditions and debugging.', level: 'Beginner → Advanced', color: '#2862ea', icon: '⌘' },
  { id: 'future-city', name: 'Future City Builder', category: 'Systems & design', description: 'Plan a greener, happier city. Balance energy, homes, parks, schools and transport.', level: 'Creative challenge', color: '#773be8', icon: '⌂' },
  { id: 'mission-nexus', name: 'Mission Nexus', category: 'Puzzles & reasoning', description: 'Restore a futuristic research station with patterns, logic, circuits and troubleshooting.', level: 'Five missions', color: '#10988a', icon: '✳' },
  { id: 'digital-detective', name: 'Digital Detective', category: 'Digital literacy', description: 'Inspect fictional messages, uncover clues and decide what deserves a closer look.', level: 'Four case files', color: '#e35b64', icon: '⌕' },
  { id: 'invention-lab', name: 'Invention Lab', category: 'Design thinking', description: 'Choose a real-world challenge, combine prototype parts and test your first idea.', level: 'Hands-on studio', color: '#df8b22', icon: '✦' },
  { id: 'startup-simulator', name: 'Startup Simulator', category: 'Entrepreneurship', description: 'Choose a student venture and make thoughtful calls about budget and launch strategy.', level: 'Founder challenge', color: '#227dba', icon: '↗' }
];

export default function DiscoveryLabPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeGame, setActiveGame] = useState<GameId | null>(null);
  const categories = ['All', ...Array.from(new Set(games.map(game => game.category)))];
  const visibleGames = selectedCategory === 'All' ? games : games.filter(game => game.category === selectedCategory);
  const ActiveGame = activeGame ? gameModules[activeGame] : null;

  return (
    <main className="discovery-page">
      <section className="page-hero discovery-hero">
        <span className="eyebrow">BridgeWay Discovery Lab</span>
        <h1>Curiosity, press play.</h1>
        <p>Build, experiment and solve your way through playful challenges made for curious minds.</p>
        <div className="discovery-hero-tags"><span>✦ Real skills</span><span>⌘ Hands-on play</span><span>↗ Learn by trying</span></div>
      </section>
      <section className="discovery-arcade content-section" aria-label="Choose a learning game">
        {activeGame && ActiveGame ? <Suspense fallback={<div className="game-loading" role="status"><span>✳</span><strong>Setting up your game…</strong><small>Just a moment while we get the lab ready.</small></div>}>
          <ActiveGame onExit={() => setActiveGame(null)} />
        </Suspense> : <>
          <div className="arcade-heading"><div><span className="game-eyebrow">PICK YOUR NEXT ADVENTURE</span><h2>Six ways to learn by doing.</h2><p>Choose a game and jump right in. Your progress stays in this session.</p></div><div className="arcade-count"><strong>06</strong><span>playable<br/>experiences</span></div></div>
          <div className="arcade-filters" aria-label="Filter games">{categories.map(category => <button type="button" key={category} className={selectedCategory === category ? 'active' : ''} aria-pressed={selectedCategory === category} onClick={() => setSelectedCategory(category)}>{category}</button>)}</div>
          <div className="arcade-grid">{visibleGames.map((game, index) => <article className={`arcade-card arcade-card-${game.id}`} key={game.id} style={{ '--game-color': game.color } as React.CSSProperties}>
            <div className="arcade-card-art"><span>{String(games.indexOf(game) + 1).padStart(2, '0')}</span><strong aria-hidden="true">{game.icon}</strong><small>{game.level}</small></div>
            <div className="arcade-card-copy"><span className="eyebrow">{game.category}</span><h3>{game.name}</h3><p>{game.description}</p><button type="button" onClick={() => setActiveGame(game.id)}>Play now <span aria-hidden="true">→</span></button></div>
          </article>)}</div>
        </>}
      </section>
      {!activeGame ? <section className="arcade-footer-note"><span>Built for curious minds</span><strong>Try an idea. See what happens. Try again.</strong><p>Every game is a small invitation to think, make and discover.</p></section> : null}
    </main>
  );
}
