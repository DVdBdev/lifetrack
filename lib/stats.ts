import type { DaySummary, HabitLog, Stats } from "@/types";
import { lastNDates, toDateString } from "@/lib/utils";

/**
 * Build a lookup from date string → HabitLog for quick access.
 */
function buildLogMap(logs: HabitLog[]): Map<string, HabitLog> {
  return new Map(logs.map((l) => [l.date, l]));
}

/**
 * Calculate the current streak (consecutive completed days ending today or
 * yesterday — gaps of exactly 1 "no-entry" day do not break the streak;
 * a skipped day or more than one consecutive empty day does).
 *
 * Rule: walk backwards from today. Each day must be completed to count.
 * A "no entry" day only stops the streak if it is today (user hasn't checked
 * in yet today — that's fine, keep counting from yesterday).
 */
export function calcCurrentStreak(logs: HabitLog[]): number {
  const logMap = buildLogMap(logs);
  const today = toDateString();
  let streak = 0;
  let i = 0; // offset from today

  // Allow today to be "no entry" without breaking the streak
  const todayLog = logMap.get(today);
  if (todayLog) {
    if (!todayLog.completed) return 0; // explicitly skipped today → streak broken
    streak = 1;
    i = 1;
  } else {
    i = 1; // start from yesterday
  }

  while (true) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = toDateString(d);
    const log = logMap.get(dateStr);

    if (!log || !log.completed) break;
    streak++;
    i++;
  }

  return streak;
}

/**
 * Calculate the all-time longest streak of completed days.
 */
export function calcLongestStreak(logs: HabitLog[]): number {
  if (logs.length === 0) return 0;

  // Sort ascending by date
  const sorted = [...logs]
    .filter((l) => l.completed)
    .sort((a, b) => a.date.localeCompare(b.date));

  if (sorted.length === 0) return 0;

  let longest = 1;
  let current = 1;

  for (let i = 1; i < sorted.length; i++) {
    const prev = new Date(sorted[i - 1].date);
    const curr = new Date(sorted[i].date);
    const diff = (curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24);

    if (diff === 1) {
      current++;
      longest = Math.max(longest, current);
    } else {
      current = 1;
    }
  }

  return longest;
}

/**
 * Build the last-7-days summary and compute the consistency score (%).
 */
export function calcLast7Days(logs: HabitLog[]): {
  days: DaySummary[];
  score: number;
} {
  const logMap = buildLogMap(logs);
  const dates = lastNDates(7).reverse(); // oldest → newest

  const days: DaySummary[] = dates.map((date) => {
    const log = logMap.get(date);
    if (!log) return { date, status: "none" };
    return { date, status: log.completed ? "completed" : "skipped" };
  });

  const completedCount = days.filter((d) => d.status === "completed").length;
  const score = Math.round((completedCount / 7) * 100);

  return { days, score };
}

/**
 * Master function that returns all stats from a set of logs.
 */
export function calcStats(logs: HabitLog[]): Stats {
  const { days: last7Days, score: last7DaysScore } = calcLast7Days(logs);

  return {
    currentStreak: calcCurrentStreak(logs),
    longestStreak: calcLongestStreak(logs),
    totalCompleted: logs.filter((l) => l.completed).length,
    last7DaysScore,
    last7Days,
  };
}
