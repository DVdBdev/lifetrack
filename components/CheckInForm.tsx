"use client";

import { useState, useTransition } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { submitCheckIn } from "@/actions/checkin";
import type { ActivityType, CheckInFormValues, HabitLog, SkipReason } from "@/types";
import { ACTIVITY_LABELS, SKIP_REASON_LABELS } from "@/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

interface CheckInFormProps {
  todayLog: HabitLog | null;
}

export function CheckInForm({ todayLog }: CheckInFormProps) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // Controlled state for the form
  const [completed, setCompleted] = useState<boolean | null>(
    todayLog ? todayLog.completed : null
  );
  const [activityType, setActivityType] = useState<ActivityType | "">(
    todayLog?.activity_type ?? ""
  );
  const [skipReason, setSkipReason] = useState<SkipReason | "">(
    todayLog?.skip_reason ?? ""
  );
  const [note, setNote] = useState(todayLog?.note ?? "");

  const alreadySubmitted = todayLog !== null && !success;

  function handleSubmit() {
    if (completed === null) return;

    const values: CheckInFormValues = {
      completed,
      activity_type: activityType || undefined,
      skip_reason: skipReason || undefined,
      note: note || undefined,
    };

    setError(null);

    startTransition(async () => {
      const result = await submitCheckIn(values);
      if (result.error) {
        setError(result.error);
      } else {
        setSuccess(true);
      }
    });
  }

  if (alreadySubmitted) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {todayLog.completed ? (
              <>
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                Done for today!
              </>
            ) : (
              <>
                <XCircle className="h-5 w-5 text-red-500" />
                Skipped today
              </>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-4">
            {todayLog.completed
              ? `You marked today as completed${todayLog.activity_type ? ` (${ACTIVITY_LABELS[todayLog.activity_type]})` : ""}.`
              : `You skipped today${todayLog.skip_reason ? ` — ${SKIP_REASON_LABELS[todayLog.skip_reason]}` : ""}.`}
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setCompleted(todayLog.completed);
              setActivityType(todayLog.activity_type ?? "");
              setSkipReason(todayLog.skip_reason ?? "");
              setNote(todayLog.note ?? "");
              setSuccess(false);
            }}
          >
            Edit today&apos;s entry
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Did you do your 30 minutes today?</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        {/* Yes / No toggle */}
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => setCompleted(true)}
            className={cn(
              "flex-1 flex items-center justify-center gap-2 rounded-lg border-2 py-4 text-sm font-medium transition-all",
              completed === true
                ? "border-emerald-500 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                : "border-border hover:border-emerald-500/50 hover:bg-emerald-500/5"
            )}
          >
            <CheckCircle2 className="h-5 w-5" />
            Yes, I did it!
          </button>
          <button
            type="button"
            onClick={() => setCompleted(false)}
            className={cn(
              "flex-1 flex items-center justify-center gap-2 rounded-lg border-2 py-4 text-sm font-medium transition-all",
              completed === false
                ? "border-red-500 bg-red-500/10 text-red-600 dark:text-red-400"
                : "border-border hover:border-red-500/50 hover:bg-red-500/5"
            )}
          >
            <XCircle className="h-5 w-5" />
            No, I skipped
          </button>
        </div>

        {/* Conditional fields */}
        {completed === true && (
          <div className="space-y-2">
            <Label htmlFor="activity">What did you do? (optional)</Label>
            <Select
              value={activityType}
              onValueChange={(v) => setActivityType(v as ActivityType)}
            >
              <SelectTrigger id="activity">
                <SelectValue placeholder="Choose activity…" />
              </SelectTrigger>
              <SelectContent>
                {(Object.keys(ACTIVITY_LABELS) as ActivityType[]).map((key) => (
                  <SelectItem key={key} value={key}>
                    {ACTIVITY_LABELS[key]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {completed === false && (
          <div className="space-y-2">
            <Label htmlFor="skip-reason">Why did you skip? (optional)</Label>
            <Select
              value={skipReason}
              onValueChange={(v) => setSkipReason(v as SkipReason)}
            >
              <SelectTrigger id="skip-reason">
                <SelectValue placeholder="Choose reason…" />
              </SelectTrigger>
              <SelectContent>
                {(Object.keys(SKIP_REASON_LABELS) as SkipReason[]).map((key) => (
                  <SelectItem key={key} value={key}>
                    {SKIP_REASON_LABELS[key]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {completed !== null && (
          <div className="space-y-2">
            <Label htmlFor="note">Add a note (optional)</Label>
            <Textarea
              id="note"
              placeholder="Anything you want to remember about today…"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              maxLength={280}
            />
          </div>
        )}

        {error && (
          <p className="text-sm text-destructive">{error}</p>
        )}

        {success && (
          <p className="text-sm text-emerald-600 dark:text-emerald-400">
            Saved successfully!
          </p>
        )}

        <Button
          className="w-full"
          disabled={completed === null || pending}
          onClick={handleSubmit}
        >
          {pending ? "Saving…" : "Save check-in"}
        </Button>
      </CardContent>
    </Card>
  );
}
