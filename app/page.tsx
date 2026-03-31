import Link from 'next/link';
import { Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils/cn';
import { CATEGORY_META } from '@/lib/config/categories';
import type { CategoryType } from '@/db/types';

const FEATURE_CATEGORIES: CategoryType[] = [
  'food',
  'workout',
  'work',
  'gaming',
  'relationship',
  'coding',
  'selfcare',
  'shift',
  'walking',
];

export default function LandingPage() {
  return (
    <div className="flex min-h-dvh flex-col">
      {/* Hero */}
      <section className="mx-auto flex w-full max-w-2xl flex-col items-center gap-8 px-4 py-20 text-center md:px-6">
        {/* Brand pill */}
        <div className="flex items-center gap-2 rounded-full border border-indigo-700/40 bg-indigo-900/20 px-4 py-1.5 text-sm text-indigo-300">
          <Activity className="h-4 w-4" />
          Personal life logging, reimagined
        </div>

        {/* Headline */}
        <div className="flex flex-col gap-3">
          <h1 className="text-display">
            Track everything{' '}
            <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
              that matters
            </span>
          </h1>
          <p className="text-body text-muted mx-auto max-w-md">
            LifeTrack is your all-in-one personal data logger. Eating, workouts, shifts, gaming,
            self-care and more — beautifully organised.
          </p>
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/dashboard">Open dashboard</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/log">Log something</Link>
          </Button>
        </div>
      </section>

      {/* Category showcase */}
      <section className="mx-auto w-full max-w-2xl px-4 pb-24 md:px-6">
        <p className="text-muted mb-5 text-center text-xs font-semibold tracking-wider uppercase">
          Everything you track lives here
        </p>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-3">
          {FEATURE_CATEGORIES.map((type) => {
            const meta = CATEGORY_META[type];
            const Icon = meta.icon;
            return (
              <div
                key={type}
                className={cn(
                  'surface flex flex-col items-center gap-2 p-4 text-center',
                  'transition-colors hover:border-neutral-700',
                )}
              >
                <div
                  className={cn('flex h-10 w-10 items-center justify-center rounded-xl', meta.bg)}
                >
                  <Icon className={cn('h-5 w-5', meta.color)} />
                </div>
                <span className="text-muted-strong text-xs leading-tight font-medium">
                  {meta.label}
                </span>
              </div>
            );
          })}

          {/* "and more" card */}
          <div className="surface flex flex-col items-center justify-center gap-2 p-4 text-center">
            <span className="text-muted text-lg font-bold">+</span>
            <span className="text-muted text-xs leading-tight font-medium">and more</span>
          </div>
        </div>
      </section>
    </div>
  );
}
