import { cn } from '@/lib/utils/cn';
import { type HTMLAttributes, type ReactNode } from 'react';

interface SectionBlockProps extends HTMLAttributes<HTMLElement> {
  /** Section heading text */
  title?: string;
  /** Right-aligned link/button next to the title */
  action?: ReactNode;
}

export function SectionBlock({ title, action, className, children, ...props }: SectionBlockProps) {
  return (
    <section className={cn('flex flex-col gap-3', className)} {...props}>
      {(title || action) && (
        <div className="flex items-center justify-between">
          {title && (
            <h2 className="text-muted text-xs font-semibold tracking-wider uppercase">{title}</h2>
          )}
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      {children}
    </section>
  );
}
