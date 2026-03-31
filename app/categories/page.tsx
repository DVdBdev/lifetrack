import { createClient } from '@/lib/supabase/server';
import { AppShell } from '@/components/layout/app-shell';
import { PageHeader } from '@/components/ui/page-header';
import { SectionBlock } from '@/components/ui/section-block';
import { EmptyState } from '@/components/ui/empty-state';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils/cn';
import { CATEGORY_META } from '@/lib/config/categories';
import { Tag } from 'lucide-react';
import type { Database } from '@/db/types';
import type { CategoryType } from '@/db/types';

export const dynamic = 'force-dynamic';

type CategoryRow = Database['public']['Tables']['categories']['Row'];

function CategoryCard({ cat }: { cat: CategoryRow }) {
  const meta = CATEGORY_META[cat.type as CategoryType] ?? CATEGORY_META.other;
  const Icon = meta.icon;

  return (
    <div
      className={cn('surface interactive flex items-start gap-3 p-4', 'hover:border-neutral-700')}
    >
      <div
        className={cn(
          'mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl',
          meta.bg,
        )}
      >
        <Icon className={cn('h-4 w-4', meta.color)} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="leading-snug font-medium">{cat.name}</span>
          <Badge variant="secondary" className="shrink-0 capitalize">
            {cat.type}
          </Badge>
        </div>
        {cat.description && (
          <p className="text-muted mt-0.5 line-clamp-1 text-sm">{cat.description}</p>
        )}
      </div>
    </div>
  );
}

export default async function CategoriesPage() {
  const supabase = await createClient();
  const { data, error } = await supabase.from('categories').select('*').order('type').order('name');

  const categories = data as CategoryRow[] | null;

  return (
    <AppShell className="flex flex-col gap-6">
      <PageHeader title="Categories" subtitle="All available logging categories." />

      {error && (
        <div className="rounded-xl border border-red-800/60 bg-red-900/20 p-4 text-sm text-red-300">
          Could not load categories: {error.message}. Make sure Supabase env vars are set and the
          migration has been applied.
        </div>
      )}

      {!error && (!categories || categories.length === 0) && (
        <EmptyState
          icon={Tag}
          title="No categories found"
          description="Run the database migrations to seed the default categories."
        />
      )}

      {categories && categories.length > 0 && (
        <SectionBlock title={`${categories.length} categories`}>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {categories.map((cat) => (
              <CategoryCard key={cat.id} cat={cat} />
            ))}
          </div>
        </SectionBlock>
      )}
    </AppShell>
  );
}
