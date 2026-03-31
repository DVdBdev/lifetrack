'use client';

import { cn } from '@/lib/utils/cn';
import { LayoutDashboard, ScrollText, History, Tag } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_ITEMS = [
  { href: '/dashboard', label: 'Today', icon: LayoutDashboard },
  { href: '/log', label: 'Log', icon: ScrollText },
  { href: '/history', label: 'History', icon: History },
  { href: '/categories', label: 'Categories', icon: Tag },
] as const;

/**
 * BottomNav — fixed mobile bottom navigation bar.
 * Hidden on md+ screens where the top Navbar takes over.
 */
export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Mobile navigation"
      className={cn(
        'fixed inset-x-0 bottom-0 z-50 md:hidden',
        'border-t border-[#242424] bg-[#0d0d0d]/95 backdrop-blur-md',
        'flex h-16 items-stretch',
        /* safe area on iOS */
        'pb-[env(safe-area-inset-bottom)]',
      )}
    >
      {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
        const active = pathname === href || (href !== '/dashboard' && pathname.startsWith(href));
        return (
          <Link
            key={href}
            href={href}
            className={cn(
              'flex flex-1 flex-col items-center justify-center gap-1 text-[10px] font-medium transition-colors',
              active ? 'text-indigo-400' : 'text-neutral-500 hover:text-neutral-300',
            )}
          >
            <Icon className={cn('h-5 w-5 transition-transform', active && 'scale-110')} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
