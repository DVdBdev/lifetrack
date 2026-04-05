import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getAllLogs, getTodayLog } from "@/actions/checkin";
import { calcStats } from "@/lib/stats";
import { CheckInForm } from "@/components/CheckInForm";
import { StatsCard } from "@/components/StatsCard";
import { ActivityGrid } from "@/components/ActivityGrid";
import { DashboardHeader } from "@/components/DashboardHeader";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/auth/login");

  const [todayLog, allLogs] = await Promise.all([
    getTodayLog(),
    getAllLogs(),
  ]);

  const stats = calcStats(allLogs);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-2xl mx-auto px-4 pb-16">
        <DashboardHeader email={user.email ?? ""} />

        <main className="mt-8 space-y-8">
          {/* Today's check-in */}
          <CheckInForm todayLog={todayLog} />

          {/* Stats row */}
          <section>
            <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-3">
              Stats
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <StatsCard
                label="Streak"
                value={stats.currentStreak}
                suffix=" days"
                highlight={stats.currentStreak > 0}
              />
              <StatsCard
                label="Best streak"
                value={stats.longestStreak}
                suffix=" days"
              />
              <StatsCard
                label="Total done"
                value={stats.totalCompleted}
              />
              <StatsCard
                label="Last 7 days"
                value={stats.last7DaysScore}
                suffix="%"
                highlight={stats.last7DaysScore >= 70}
              />
            </div>
          </section>

          {/* Last 7 days mini view */}
          <section>
            <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-3">
              Last 7 days
            </h2>
            <div className="flex gap-2">
              {stats.last7Days.map(({ date, status }) => (
                <div key={date} className="flex-1 flex flex-col items-center gap-1">
                  <div
                    className={`w-full aspect-square rounded-md ${
                      status === "completed"
                        ? "bg-emerald-500"
                        : status === "skipped"
                        ? "bg-red-400"
                        : "bg-muted"
                    }`}
                  />
                  <span className="text-[10px] text-muted-foreground">
                    {new Date(date + "T00:00:00").toLocaleDateString("en", {
                      weekday: "short",
                    })}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Full activity grid */}
          <ActivityGrid logs={allLogs} days={35} />
        </main>
      </div>
    </div>
  );
}
