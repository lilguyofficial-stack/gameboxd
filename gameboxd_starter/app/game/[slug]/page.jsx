import { supabaseServer } from '../../../lib/dbServer';
import GameDetail from '../../../components/GameDetail';
import { NextSeo } from 'next-seo';

export default async function GamePage({ params }) {
  const slug = params.slug;
  const { data } = await supabaseServer.from('games').select('*').eq('slug', slug).single();
  if (!data) return <div className="p-6">Not found</div>;
  return (
    <>
      <NextSeo title={`${data.title} — Gameboxd`} description={data.summary} openGraph={{ images: [{ url: data.cover_url }] }} />
      <main className="max-w-4xl mx-auto p-6">
        <GameDetail game={data} />
      </main>
    </>
  );
}
