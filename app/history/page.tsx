import { AppShell } from '@/components/layout/app-shell';
import { PageHeader } from '@/components/ui/page-header';
import { SectionBlock } from '@/components/ui/section-block';
import { EmptyState } from '@/components/ui/empty-state';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils/cn';
import { History, Calendar, LayoutList } from 'lucide-react';
import Link from 'next/link';

const VIEWS = ['All', 'Food', 'Workout', 'Work', 'Gaming', 'Other'] as const;

function FilterChip({ label, active }: { label: string; active: boolean }) {
  return (
    <button
      type="button"
      className={cn(
        'interactive rounded-full border px-3.5 py-1.5 text-xs font-medium',
        active
          ? 'border-indigo-700/50 bg-indigo-900/30 text-indigo-300'
          : 'text-muted border-[#242424] hover:border-neutral-700 hover:text-neutral-300',
      )}
    >
      {label}
    </button>
  );
}

export default function HistoryPage() {
  return (
    <AppShell className="flex flex-col gap-6 pt-2">
      <PageHeader
        title="History"
        subtitle="All your logged activity in one place."
        action={
          <div className="flex gap-2">
            <button
              type="button"
              className="interactive text-muted flex h-9 w-9 items-center justify-center rounded-lg border border-[#242424] hover:border-neutral-700 hover:text-neutral-300"
              aria-label="Calendar view"
            >
              <Calendar className="h-4 w-4" />
            </button>
            <button
              type="button"
              className="interactive text-muted flex h-9 w-9 items-center justify-center rounded-lg border border-[#242424] hover:border-neutral-700 hover:text-neutral-300"
              aria-label="List view"
            >
              <LayoutList className="h-4 w-4" />
            </button>
          </div>
        }
      />

      {/* Filter strip */}
      <div className="flex flex-wrap gap-2">
        {VIEWS.map((v, i) => (
          <FilterChip key={v} label={v} active={i === 0} />
        ))}
      </div>

      {/* Content */}
      <SectionBlock>
        <EmptyState
          icon={History}
          title="No entries yet"
          description="Once you start logging your day, all entries will appear here with full filtering and search."
          action={
            <Button asChild variant="outline" size="sm">
              <Link href="/log">Log your first entry</Link>
            </Button>
          }
        />
      </SectionBlock>
    </AppShell>
  );
}
