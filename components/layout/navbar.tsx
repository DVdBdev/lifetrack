import Link from 'next/link';
import { Activity } from 'lucide-react';

const navLinks = [
  { href: '/dashboard', label: 'Today' },
  { href: '/log', label: 'Log' },
  { href: '/history', label: 'History' },
  { href: '/categories', label: 'Categories' },
];

/**
 * Top navigation bar — visible on md+ only.
 * On mobile the BottomNav takes over.
 */
export function Navbar() {
  return (
    <header className="sticky top-0 z-40 hidden border-b border-[#1c1c1c] bg-[#0d0d0d]/90 backdrop-blur-md md:block">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6 md:px-8 lg:px-12">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2 text-sm font-bold text-white">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600">
            <Activity className="h-4 w-4 text-white" />
          </span>
          LifeTrack
        </Link>

        {/* Navigation */}
        <nav aria-label="Main navigation">
          <ul className="flex items-center gap-0.5">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="rounded-lg px-3 py-1.5 text-sm text-neutral-400 transition-colors hover:bg-neutral-800/70 hover:text-white"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
