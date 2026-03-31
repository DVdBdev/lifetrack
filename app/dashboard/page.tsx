import { AppShell } from '@/components/layout/app-shell';
import { PageHeader } from '@/components/ui/page-header';
import { SectionBlock } from '@/components/ui/section-block';
import { StatCard } from '@/components/ui/stat-card';
import { EmptyState } from '@/components/ui/empty-state';
import { QuickActionButton } from '@/components/ui/quick-action-button';
import { ActivityPlaceholderCard } from '@/components/ui/activity-card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CATEGORY_META, DASHBOARD_QUICK_ACTIONS } from '@/lib/config/categories';
import { Utensils, Dumbbell, Zap, Droplets, ScrollText, Flame } from 'lucide-react';
import Link from 'next/link';

function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
}

const TODAY_STATS = [
  {
    icon: Utensils,
    iconColor: 'text-amber-400',
    iconBg: 'bg-amber-400/10',
    label: 'Meals',
    value: 0,
    empty: true,
  },
  {
    icon: Dumbbell,
    iconColor: 'text-green-400',
    iconBg: 'bg-green-400/10',
    label: 'Active',
    value: '0 min',
    empty: true,
  },
  {
    icon: Zap,
    iconColor: 'text-indigo-400',
    iconBg: 'bg-indigo-400/10',
    label: 'Entries',
    value: 0,
    empty: true,
  },
  {
    icon: Droplets,
    iconColor: 'text-cyan-400',
    iconBg: 'bg-cyan-400/10',
    label: 'Water',
    value: '0 L',
    empty: true,
  },
] as const;

const MOCK_RECENT = [
  { type: 'food' as const, title: 'Breakfast', subtitle: 'Eggs, toast & coffee', time: '08:12' },
  {
    type: 'workout' as const,
    title: 'Morning Workout',
    subtitle: '45 min — chest & shoulders',
    time: '09:30',
  },
  {
    type: 'coding' as const,
    title: 'Coding Session',
    subtitle: 'LifeTrack UI work',
    time: '11:00',
  },
];

export default function DashboardPage() {
  const today = new Date().toLocaleDateString('en-GB', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });

  return (
    <AppShell className="flex flex-col gap-7">
      {/* Header */}
      <PageHeader
        title={`${getGreeting()} 👋`}
        subtitle={today}
        meta={
          <Badge variant="secondary" className="gap-1">
            <Flame className="h-3 w-3 text-orange-400" />
            Day 1 streak
          </Badge>
        }
        action={
          <Button asChild size="sm">
            <Link href="/log">+ Log now</Link>
          </Button>
        }
      />

      {/* Two-column layout on desktop */}
      <div className="grid gap-7 lg:grid-cols-3">
        {/* Main content — left 2/3 */}
        <div className="flex flex-col gap-7 lg:col-span-2">
          {/* Quick log */}
          <SectionBlock title="Quick log">
            <div className="grid grid-cols-4 gap-2 lg:grid-cols-8">
              {DASHBOARD_QUICK_ACTIONS.map((type) => {
                const meta = CATEGORY_META[type];
                return (
                  <QuickActionButton
                    key={type}
                    icon={meta.icon}
                    label={meta.label}
                    iconColor={meta.color}
                    iconBg={meta.bg}
                    href={`/log?category=${type}`}
                  />
                );
              })}
            </div>
          </SectionBlock>

          {/* Recent activity */}
          <SectionBlock
            title="Recent activity"
            action={
              <Link href="/history" className="text-xs text-indigo-400 hover:text-indigo-300">
                See all →
              </Link>
            }
          >
            {MOCK_RECENT.length === 0 ? (
              <EmptyState
                icon={ScrollText}
                title="No entries yet"
                description="Start logging your day and your activity will appear here."
                compact
                action={
                  <Button asChild variant="outline" size="sm">
                    <Link href="/log">Log first entry</Link>
                  </Button>
                }
              />
            ) : (
              <div className="flex flex-col gap-2">
                {MOCK_RECENT.map((item) => {
                  const meta = CATEGORY_META[item.type];
                  return (
                    <ActivityPlaceholderCard
                      key={`${item.type}-${item.time}`}
                      icon={meta.icon}
                      iconColor={meta.color}
                      iconBg={meta.bg}
                      title={item.title}
                      subtitle={item.subtitle}
                      time={item.time}
                    />
                  );
                })}
              </div>
            )}
          </SectionBlock>
        </div>

        {/* Sidebar — right 1/3 */}
        <div className="flex flex-col gap-7">
          {/* Today at a glance */}
          <SectionBlock title="Today at a glance">
            <div className="grid grid-cols-2 gap-3">
              {TODAY_STATS.map(({ icon, iconColor, iconBg, label, value, empty }) => (
                <StatCard
                  key={label}
                  icon={icon}
                  iconColor={iconColor}
                  iconBg={iconBg}
                  label={label}
                  value={value}
                  empty={empty}
                />
              ))}
            </div>
          </SectionBlock>
        </div>
      </div>
    </AppShell>
  );
}
