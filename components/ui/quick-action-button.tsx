import { cn } from '@/lib/utils/cn';
import { type LucideIcon } from 'lucide-react';
import Link from 'next/link';
import { type AnchorHTMLAttributes } from 'react';

interface QuickActionButtonProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  icon: LucideIcon;
  label: string;
  /** Tailwind text color class */
  iconColor?: string;
  /** Tailwind bg color class (soft) */
  iconBg?: string;
  /** Next.js route to navigate to */
  href?: string;
}

/**
 * QuickActionButton — large tap-target button used in the dashboard quick-action
 * grid. Optimised for thumb reach and one-handed use.
 */
export function QuickActionButton({
  icon: Icon,
  label,
  iconColor = 'text-indigo-400',
  iconBg = 'bg-indigo-400/10',
  href = '/log',
  className,
  ...props
}: QuickActionButtonProps) {
  return (
    <Link
      href={href}
      className={cn(
        'surface interactive touch',
        'flex flex-col items-center justify-center gap-2',
        'rounded-xl p-3 py-4',
        'hover:border-neutral-700 hover:bg-[#1e1e1e]',
        'focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 focus-visible:outline-none',
        className,
      )}
      {...props}
    >
      <div className={cn('flex h-10 w-10 items-center justify-center rounded-xl', iconBg)}>
        <Icon className={cn('h-5 w-5', iconColor)} />
      </div>
      <span className="text-muted-strong text-center text-xs leading-none font-medium">
        {label}
      </span>
    </Link>
  );
}
