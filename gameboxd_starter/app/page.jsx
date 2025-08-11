import { supabaseServer } from '../lib/dbServer';
import GameGrid from '../components/GameGrid';
import Header from '../components/Header';

export default async function Home() {
  const { data: games } = await supabaseServer.from('games').select('*').order('avg_rating', { ascending: false }).limit(24);
  return (
    <main className="max-w-6xl mx-auto p-6">
      <Header />
      <h1 className="text-3xl font-bold mb-4">Trending Games</h1>
      <GameGrid initialGames={games || []} />
    </main>
  );
}
