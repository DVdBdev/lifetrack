"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { toDateString } from "@/lib/utils";
import type { ActivityType, CheckInFormValues, HabitLog, SkipReason } from "@/types";

// ---------------------------------------------------------------------------
// Fetch today's log
// ---------------------------------------------------------------------------

export async function getTodayLog(): Promise<HabitLog | null> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data } = await supabase
    .from("habit_logs")
    .select("*")
    .eq("user_id", user.id)
    .eq("date", toDateString())
    .maybeSingle();

  return data ?? null;
}

// ---------------------------------------------------------------------------
// Fetch all logs (for stats + calendar)
// ---------------------------------------------------------------------------

export async function getAllLogs(): Promise<HabitLog[]> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return [];

  const { data } = await supabase
    .from("habit_logs")
    .select("*")
    .eq("user_id", user.id)
    .order("date", { ascending: false });

  return data ?? [];
}

// ---------------------------------------------------------------------------
// Upsert today's check-in
// ---------------------------------------------------------------------------

export async function submitCheckIn(values: CheckInFormValues): Promise<{
  error: string | null;
}> {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { error: "Not authenticated" };

  const today = toDateString();

  const { error } = await supabase.from("habit_logs").upsert(
    {
      user_id: user.id,
      date: today,
      completed: values.completed,
      activity_type: values.completed ? (values.activity_type ?? null) : null,
      skip_reason: !values.completed ? (values.skip_reason ?? null) : null,
      note: values.note?.trim() || null,
    },
    { onConflict: "user_id,date" }
  );

  if (error) return { error: error.message };

  revalidatePath("/");
  return { error: null };
}

// ---------------------------------------------------------------------------
// Auth helpers
// ---------------------------------------------------------------------------

export async function signInWithEmail(email: string, password: string) {
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: error.message };
  revalidatePath("/");
  return { error: null };
}

export async function signUpWithEmail(email: string, password: string) {
  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({ email, password });
  if (error) return { error: error.message };
  return { error: null };
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/");
}
