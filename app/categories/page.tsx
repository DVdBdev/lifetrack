import { createClient } from '@/lib/supabase/server';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tag } from 'lucide-react';
import type { Database } from '@/db/types';

export const dynamic = 'force-dynamic';

type CategoryRow = Database['public']['Tables']['categories']['Row'];

export default async function CategoriesPage() {
  const supabase = await createClient();
  const { data, error } = await supabase.from('categories').select('*').order('type').order('name');

  const categories = data as CategoryRow[] | null;

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">Categories</h1>
        <p className="mt-1 text-sm text-neutral-400">
          All available logging categories. Seeded automatically on first migration.
        </p>
      </div>

      {error && (
        <div className="mb-6 rounded-lg border border-red-800 bg-red-900/20 p-4 text-sm text-red-300">
          Could not load categories: {error.message}. Make sure your Supabase environment variables
          are set and the migration has been applied.
        </div>
      )}

      {!error && (!categories || categories.length === 0) && (
        <Card>
          <CardHeader className="flex flex-row items-center gap-4">
            <Tag className="h-8 w-8 text-indigo-400" />
            <div>
              <CardTitle>No categories found</CardTitle>
              <CardDescription>
                Run the database migrations to seed the default categories.
              </CardDescription>
            </div>
          </CardHeader>
        </Card>
      )}

      {categories && categories.length > 0 && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {categories.map((cat) => (
            <Card key={cat.id} className="flex flex-row items-start gap-4 p-4">
              <Tag className="mt-0.5 h-5 w-5 shrink-0 text-indigo-400" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-white">{cat.name}</span>
                  <Badge variant="secondary" className="shrink-0 capitalize">
                    {cat.type}
                  </Badge>
                </div>
                {cat.description && (
                  <p className="mt-0.5 truncate text-xs text-neutral-400">{cat.description}</p>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
