import { AppShell } from '@/components/layout/app-shell';
import { PageHeader } from '@/components/ui/page-header';
import { SectionBlock } from '@/components/ui/section-block';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils/cn';
import { CATEGORY_META } from '@/lib/config/categories';
import type { CategoryType } from '@/db/types';
import { Clock, AlignLeft, Hash } from 'lucide-react';

/* ── Category chip strip ────────────────────────────────────────── */
const ALL_CATEGORIES: CategoryType[] = [
  'food',
  'workout',
  'work',
  'gaming',
  'walking',
  'jogging',
  'coding',
  'relationship',
  'intimacy',
  'restaurant',
  'shift',
  'selfcare',
  'other',
];

function CategoryChip({ type, active }: { type: CategoryType; active: boolean }) {
  const meta = CATEGORY_META[type];
  const Icon = meta.icon;
  return (
    <button
      type="button"
      className={cn(
        'interactive touch flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
        active
          ? `${meta.bg} ${meta.border} ${meta.color}`
          : 'text-muted border-[#242424] bg-transparent hover:border-neutral-700 hover:text-neutral-300',
      )}
    >
      <Icon className="h-3.5 w-3.5" />
      {meta.label}
    </button>
  );
}

/* ── Fake input row ─────────────────────────────────────────────── */
function InputRow({
  icon: Icon,
  label,
  placeholder,
}: {
  icon: React.ElementType;
  label: string;
  placeholder: string;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-muted flex items-center gap-1.5 text-xs font-medium">
        <Icon className="h-3.5 w-3.5" />
        {label}
      </span>
      <input
        disabled
        placeholder={placeholder}
        className={cn(
          'surface text-muted w-full rounded-xl px-4 py-3 text-sm placeholder:text-neutral-600',
          'border border-[#242424] bg-[#111] outline-none',
          'cursor-not-allowed opacity-60',
        )}
      />
    </label>
  );
}

export default function LogEntryPage() {
  return (
    <AppShell className="flex flex-col gap-6 pt-2">
      <PageHeader
        title="Log activity"
        subtitle="Select a category, fill in the details, and save."
      />

      {/* Category selector */}
      <SectionBlock title="Category">
        <div className="flex flex-wrap gap-2">
          {ALL_CATEGORIES.map((type) => (
            <CategoryChip key={type} type={type} active={type === 'food'} />
          ))}
        </div>
      </SectionBlock>

      {/* Form fields — placeholder layout */}
      <SectionBlock title="Details">
        <div className="flex flex-col gap-4">
          <InputRow
            icon={AlignLeft}
            label="Notes"
            placeholder="What did you have? How did it go?"
          />
          <InputRow
            icon={Hash}
            label="Value / quantity"
            placeholder="e.g. 400 kcal, 45 min, 3 sets…"
          />
          <InputRow icon={Clock} label="Time" placeholder="Now (tap to change)" />
        </div>
      </SectionBlock>

      {/* Submit */}
      <div className="flex flex-col gap-3">
        <Button disabled className="w-full" size="lg">
          Save entry — coming soon
        </Button>
        <p className="text-muted text-center text-xs">
          Full logging functionality will be available in PR 2.
        </p>
      </div>
    </AppShell>
  );
}
