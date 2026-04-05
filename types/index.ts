// ---------------------------------------------------------------------------
// Database row types — mirror the Supabase table exactly
// ---------------------------------------------------------------------------

export type ActivityType =
  | "gym"
  | "walk"
  | "study"
  | "cleaning"
  | "stretching"
  | "focused_work"
  | "other";

export type SkipReason =
  | "too_tired"
  | "no_time"
  | "didnt_feel_like_it"
  | "other";

export interface HabitLog {
  id: string;
  user_id: string;
  date: string; // ISO "YYYY-MM-DD"
  completed: boolean;
  activity_type: ActivityType | null;
  skip_reason: SkipReason | null;
  note: string | null;
  created_at: string;
}

// ---------------------------------------------------------------------------
// UI/computed types
// ---------------------------------------------------------------------------

export interface Stats {
  currentStreak: number;
  longestStreak: number;
  totalCompleted: number;
  last7DaysScore: number; // 0–100
  last7Days: DaySummary[];
}

export interface DaySummary {
  date: string; // "YYYY-MM-DD"
  status: "completed" | "skipped" | "none";
}

// ---------------------------------------------------------------------------
// Form types
// ---------------------------------------------------------------------------

export interface CheckInFormValues {
  completed: boolean;
  activity_type?: ActivityType;
  skip_reason?: SkipReason;
  note?: string;
}

export const ACTIVITY_LABELS: Record<ActivityType, string> = {
  gym: "Gym",
  walk: "Walk / Run",
  study: "Study",
  cleaning: "Cleaning",
  stretching: "Stretching",
  focused_work: "Focused Work",
  other: "Other",
};

export const SKIP_REASON_LABELS: Record<SkipReason, string> = {
  too_tired: "Too tired",
  no_time: "No time",
  didnt_feel_like_it: "Didn't feel like it",
  other: "Other",
};
