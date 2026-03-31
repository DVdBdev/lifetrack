import { cn } from '@/lib/utils/cn';
import { type HTMLAttributes } from 'react';

/**
 * AppShell — wraps every authenticated page with consistent padding,
 * max-width, and bottom clearance for the mobile BottomNav.
 */
interface AppShellProps extends HTMLAttributes<HTMLDivElement> {
  /** Full-bleed (no horizontal padding), useful for hero sections. */
  bleed?: boolean;
}

export function AppShell({ className, bleed = false, children, ...props }: AppShellProps) {
  return (
    <div
      className={cn(
        'mx-auto w-full max-w-2xl',
        /* bottom padding clears the fixed mobile BottomNav */
        'pb-24 md:pb-10',
        !bleed && 'px-4 md:px-6',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
