'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Star } from 'lucide-react';

export default function GameCard({ game }) {
  return (
    <article className="bg-white rounded-2xl shadow p-3">
      <Link href={`/game/${game.slug}`}>
        <div className="relative h-56 w-full rounded overflow-hidden">
          {game.cover_url ? (
            <Image src={game.cover_url} alt={game.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
          ) : (
            <div className="w-full h-full bg-gray-200" />
          )}
        </div>
        <h3 className="mt-3 font-semibold">{game.title}</h3>
      </Link>
      <div className="flex items-center justify-between mt-2">
        <div className="flex items-center gap-2"><Star className="w-4 h-4" />{Number(game.avg_rating).toFixed(1)}</div>
      </div>
    </article>
  );
}
