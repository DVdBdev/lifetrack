import { cn } from '@/lib/utils/cn';
import { type HTMLAttributes, type ReactNode } from 'react';

interface PageHeaderProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  subtitle?: string;
  /** Slot for right-aligned content (e.g. a CTA button) */
  action?: ReactNode;
  /** Extra chip/pill below the title (e.g. streak, date context) */
  meta?: ReactNode;
}

export function PageHeader({
  title,
  subtitle,
  action,
  meta,
  className,
  ...props
}: PageHeaderProps) {
  return (
    <header
      className={cn(
        'flex flex-col gap-1 py-5 md:flex-row md:items-start md:justify-between',
        className,
      )}
      {...props}
    >
      <div className="flex flex-col gap-1">
        <h1 className="text-title">{title}</h1>
        {subtitle && <p className="text-muted text-sm">{subtitle}</p>}
        {meta && <div className="mt-1 flex flex-wrap items-center gap-2">{meta}</div>}
      </div>
      {action && <div className="mt-3 shrink-0 md:mt-0">{action}</div>}
    </header>
  );
}
