'use client';
import Image from 'next/image';

export default function GameDetail({ game }) {
  return (
    <div className="bg-white rounded-2xl shadow p-6">
      <div className="flex gap-6">
        <div className="w-48 h-64 relative rounded overflow-hidden">
          {game.cover_url ? <Image src={game.cover_url} alt={game.title} fill className="object-cover" /> : <div className="w-full h-full bg-gray-200" />}
        </div>
        <div className="flex-1">
          <h1 className="text-3xl font-bold">{game.title}</h1>
          <p className="text-sm text-gray-600">{game.genres?.join(' • ')}</p>
          <p className="mt-4 text-gray-700">{game.summary}</p>
        </div>
      </div>
    </div>
  );
}
