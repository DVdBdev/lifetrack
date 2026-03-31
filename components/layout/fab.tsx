import { cn } from '@/lib/utils/cn';
import { Plus } from 'lucide-react';
import Link from 'next/link';

interface FloatingQuickAddButtonProps {
  href?: string;
  label?: string;
  className?: string;
}

/**
 * FloatingQuickAddButton — mobile FAB that opens the log-entry page.
 * Sits just above the BottomNav on mobile. Hidden on md+.
 */
export function FloatingQuickAddButton({
  href = '/log',
  label = 'Log now',
  className,
}: FloatingQuickAddButtonProps) {
  return (
    <Link
      href={href}
      aria-label={label}
      className={cn(
        /* Position — above BottomNav + safe area */
        'fixed right-4 bottom-[4.5rem] z-50 md:hidden',
        /* Shape */
        'flex h-14 w-14 items-center justify-center rounded-full',
        /* Style */
        'bg-indigo-600 text-white shadow-lg shadow-indigo-900/40',
        /* Interaction */
        'transition-all hover:bg-indigo-500 active:scale-95',
        /* Focus */
        'focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 focus-visible:outline-none',
        className,
      )}
    >
      <Plus className="h-6 w-6" strokeWidth={2.5} />
    </Link>
  );
}
