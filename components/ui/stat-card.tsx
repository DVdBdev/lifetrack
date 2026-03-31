import { cn } from '@/lib/utils/cn';
import { type LucideIcon } from 'lucide-react';
import { type HTMLAttributes } from 'react';

interface StatCardProps extends HTMLAttributes<HTMLDivElement> {
  icon: LucideIcon;
  /** Icon color class e.g. "text-amber-400" */
  iconColor?: string;
  /** Soft background class e.g. "bg-amber-400/10" */
  iconBg?: string;
  label: string;
  value: string | number;
  /** Small supporting text beneath the value */
  sub?: string;
  /** Placeholder/empty appearance when no data */
  empty?: boolean;
}

export function StatCard({
  icon: Icon,
  iconColor = 'text-indigo-400',
  iconBg = 'bg-indigo-400/10',
  label,
  value,
  sub,
  empty = false,
  className,
  ...props
}: StatCardProps) {
  return (
    <div
      className={cn(
        'surface interactive flex flex-col gap-3 p-4',
        empty && 'opacity-50',
        className,
      )}
      {...props}
    >
      <div className={cn('flex h-8 w-8 items-center justify-center rounded-lg', iconBg)}>
        <Icon className={cn('h-4 w-4', iconColor)} />
      </div>
      <div className="flex flex-col gap-0.5">
        <span
          className={cn('text-heading leading-none font-bold tabular-nums', empty && 'text-muted')}
        >
          {empty ? '–' : value}
        </span>
        <span className="text-muted text-sm">{label}</span>
        {sub && !empty && <span className="text-muted text-xs">{sub}</span>}
      </div>
    </div>
  );
}
