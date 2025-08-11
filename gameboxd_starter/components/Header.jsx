'use client';
import Link from 'next/link';
export default function Header() {
  return (
    <header className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="bg-gradient-to-br from-blue-600 to-purple-600 text-white w-10 h-10 rounded flex items-center justify-center font-bold">G</div>
          <div>
            <div className="font-bold">Gameboxd</div>
            <div className="text-xs text-gray-500">Rate • Review • Share</div>
          </div>
        </Link>
      </div>
      <nav className="flex items-center gap-3">
        <Link href="/browse" className="text-sm">Browse</Link>
        <Link href="/profile" className="text-sm">Profile</Link>
      </nav>
    </header>
  );
}
