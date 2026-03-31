import {
  Utensils,
  Dumbbell,
  Briefcase,
  Gamepad2,
  Heart,
  Activity,
  type LucideIcon,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

interface CategoryCard {
  icon: LucideIcon;
  label: string;
  type: string;
  count: number;
  color: string;
}

const categoryCards: CategoryCard[] = [
  { icon: Utensils, label: 'Food', type: 'food', count: 0, color: 'text-amber-400' },
  { icon: Dumbbell, label: 'Workouts', type: 'workout', count: 0, color: 'text-green-400' },
  { icon: Briefcase, label: 'Work', type: 'work', count: 0, color: 'text-blue-400' },
  { icon: Gamepad2, label: 'Gaming', type: 'gaming', count: 0, color: 'text-purple-400' },
  { icon: Heart, label: 'Relationships', type: 'relationship', count: 0, color: 'text-pink-400' },
  { icon: Activity, label: 'Other', type: 'other', count: 0, color: 'text-neutral-400' },
];

export default function DashboardPage() {
  const today = new Date().toLocaleDateString('en-GB', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Daily Dashboard</h1>
          <p className="mt-1 text-sm text-neutral-400">{today}</p>
        </div>
        <Button asChild>
          <Link href="/log">+ Log Entry</Link>
        </Button>
      </div>

      {/* Summary cards */}
      <section aria-label="Activity summary" className="mb-10">
        <h2 className="mb-4 text-sm font-semibold tracking-wider text-neutral-500 uppercase">
          Today&rsquo;s Activity
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categoryCards.map(({ icon: Icon, label, type, count, color }) => (
            <Card key={type} className="flex flex-col items-center gap-2 p-5 text-center">
              <Icon className={`h-7 w-7 ${color}`} />
              <span className="text-xs font-medium text-neutral-300">{label}</span>
              <Badge variant="secondary" className="text-base font-bold">
                {count}
              </Badge>
            </Card>
          ))}
        </div>
      </section>

      {/* Recent entries placeholder */}
      <section aria-label="Recent entries">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold tracking-wider text-neutral-500 uppercase">
            Recent Entries
          </h2>
          <Link href="/history" className="text-xs text-indigo-400 hover:text-indigo-300">
            View all →
          </Link>
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">No entries yet</CardTitle>
            <CardDescription>
              Start logging your day by pressing the &ldquo;Log Entry&rdquo; button above.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild variant="outline" size="sm">
              <Link href="/log">Log your first entry</Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
