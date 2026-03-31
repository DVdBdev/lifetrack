import { cn } from '@/lib/utils/cn';
import { type LucideIcon } from 'lucide-react';
import { type HTMLAttributes, type ReactNode } from 'react';

interface EmptyStateProps extends HTMLAttributes<HTMLDivElement> {
  icon: LucideIcon;
  title: string;
  description?: string;
  action?: ReactNode;
  /** Compact variant — less vertical space (e.g. inside a Card) */
  compact?: boolean;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  compact = false,
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'surface flex flex-col items-center justify-center text-center',
        compact ? 'gap-2 px-4 py-8' : 'gap-4 px-6 py-14',
        className,
      )}
      {...props}
    >
      {/* Icon bubble */}
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-neutral-800/60">
        <Icon className="text-muted h-7 w-7" />
      </div>

      <div className="flex flex-col gap-1">
        <p className="text-heading text-muted-strong">{title}</p>
        {description && <p className="text-muted max-w-xs text-sm">{description}</p>}
      </div>

      {action && <div className="mt-1">{action}</div>}
    </div>
  );
}
