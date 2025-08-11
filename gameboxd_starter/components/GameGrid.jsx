'use client';
import GameCard from './GameCard';

export default function GameGrid({ initialGames }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {initialGames.map(g => <GameCard key={g.id} game={g} />)}
    </div>
  );
}
