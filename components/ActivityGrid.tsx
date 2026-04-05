import type { HabitLog } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { lastNDates } from "@/lib/utils";

interface ActivityGridProps {
  logs: HabitLog[];
  /** Number of days to show. Defaults to 35 (5 weeks). */
  days?: number;
}

function buildLogMap(logs: HabitLog[]): Map<string, boolean> {
  return new Map(logs.map((l) => [l.date, l.completed]));
}

const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function ActivityGrid({ logs, days = 35 }: ActivityGridProps) {
  const logMap = buildLogMap(logs);
  // Oldest-first, fill leading cells with null so it lines up on the grid
  const dates = lastNDates(days).reverse();

  // Offset to align the first date with the correct weekday column
  const firstDay = new Date(dates[0]).getDay(); // 0–6
  const emptyCells = Array.from({ length: firstDay });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Activity — last {days} days</CardTitle>
      </CardHeader>
      <CardContent>
        {/* Weekday headers */}
        <div className="grid grid-cols-7 gap-1 mb-1">
          {DAY_LABELS.map((d) => (
            <span
              key={d}
              className="text-center text-[10px] text-muted-foreground uppercase tracking-wide"
            >
              {d}
            </span>
          ))}
        </div>

        {/* Day cells */}
        <div className="grid grid-cols-7 gap-1">
          {/* Leading empty cells */}
          {emptyCells.map((_, i) => (
            <div key={`empty-${i}`} />
          ))}

          {dates.map((date) => {
            const status = logMap.has(date)
              ? logMap.get(date)
                ? "completed"
                : "skipped"
              : "none";

            return (
              <div
                key={date}
                title={date}
                className={cn(
                  "aspect-square rounded-sm transition-colors",
                  status === "completed" && "bg-emerald-500",
                  status === "skipped" && "bg-red-400",
                  status === "none" && "bg-muted"
                )}
              />
            );
          })}
        </div>

        {/* Legend */}
        <div className="flex gap-4 mt-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-emerald-500 inline-block" />
            Done
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-red-400 inline-block" />
            Skipped
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-muted inline-block" />
            No entry
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
