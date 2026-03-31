import { cn } from '@/lib/utils/cn';
import { cva, type VariantProps } from 'class-variance-authority';
import { type HTMLAttributes } from 'react';

const badgeVariants = cva(
  'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-indigo-900/40 text-indigo-300 ring-1 ring-inset ring-indigo-700/40',
        secondary: 'bg-neutral-800 text-neutral-300 ring-1 ring-inset ring-neutral-700/60',
        destructive: 'bg-red-900/40 text-red-300 ring-1 ring-inset ring-red-700/40',
        outline: 'border border-[#242424] text-neutral-300',
        success: 'bg-green-900/40 text-green-300 ring-1 ring-inset ring-green-700/40',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

export interface BadgeProps
  extends HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
