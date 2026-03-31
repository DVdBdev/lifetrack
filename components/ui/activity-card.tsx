import { cn } from '@/lib/utils/cn';
import { type LucideIcon } from 'lucide-react';
import { type HTMLAttributes } from 'react';

interface ActivityPlaceholderCardProps extends HTMLAttributes<HTMLDivElement> {
  icon: LucideIcon;
  iconColor?: string;
  iconBg?: string;
  title: string;
  subtitle: string;
  time: string;
}

/**
 * A single row in the "recent activity" list — used as placeholder/mock
 * until the real log entries feature is built.
 */
export function ActivityPlaceholderCard({
  icon: Icon,
  iconColor = 'text-indigo-400',
  iconBg = 'bg-indigo-400/10',
  title,
  subtitle,
  time,
  className,
  ...props
}: ActivityPlaceholderCardProps) {
  return (
    <div className={cn('surface interactive flex items-center gap-3 p-4', className)} {...props}>
      <div className={cn('flex h-10 w-10 shrink-0 items-center justify-center rounded-xl', iconBg)}>
        <Icon className={cn('h-5 w-5', iconColor)} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate leading-snug font-medium">{title}</p>
        <p className="text-muted truncate text-sm">{subtitle}</p>
      </div>
      <span className="text-muted shrink-0 text-xs">{time}</span>
    </div>
  );
}
