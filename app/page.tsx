import Link from 'next/link';
import { Activity, Utensils, Dumbbell, Briefcase, Gamepad2, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const features = [
  {
    icon: Utensils,
    title: 'Food & Nutrition',
    description: 'Log every meal, snack, and restaurant visit with notes and timestamps.',
  },
  {
    icon: Dumbbell,
    title: 'Workouts & Activity',
    description: 'Track gym sessions, runs, walks, jogging – every type of physical effort.',
  },
  {
    icon: Briefcase,
    title: 'Work & Shifts',
    description: 'Record work sessions, BASF shifts, and your focused coding projects.',
  },
  {
    icon: Gamepad2,
    title: 'Gaming & Leisure',
    description: 'Keep tabs on gaming sessions and how you spend your downtime.',
  },
  {
    icon: Heart,
    title: 'Relationships & Self-Care',
    description: 'Log quality time with your girlfriend, intimacy, and self-care routines.',
  },
  {
    icon: Activity,
    title: 'Everything Else',
    description: 'A flexible "Other" category so nothing falls through the cracks.',
  },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-4 py-24 text-center sm:px-6">
        <div className="flex items-center gap-2 rounded-full border border-indigo-700/50 bg-indigo-900/20 px-4 py-1.5 text-sm text-indigo-300">
          <Activity className="h-4 w-4" />
          Personal life logging, reimagined
        </div>

        <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl">
          Track everything
          <br />
          <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
            that matters
          </span>
        </h1>

        <p className="max-w-2xl text-lg text-neutral-400">
          LifeTrack is your all-in-one personal data logger. Eating, workouts, work shifts, gaming,
          and more — all in one place, beautifully organised.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/dashboard">Go to Dashboard</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/log">Log an Entry</Link>
          </Button>
        </div>
      </section>

      {/* Feature grid */}
      <section className="mx-auto w-full max-w-6xl px-4 pb-24 sm:px-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <Card key={title} className="transition-colors hover:border-neutral-700">
              <CardHeader>
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-900/40 text-indigo-400">
                  <Icon className="h-5 w-5" />
                </div>
                <CardTitle>{title}</CardTitle>
                <CardDescription>{description}</CardDescription>
              </CardHeader>
              <CardContent />
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
