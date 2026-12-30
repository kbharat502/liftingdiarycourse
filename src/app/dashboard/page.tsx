import { Suspense } from "react";
import { format } from "date-fns";

import { getWorkoutsForDate } from "@/data/workouts";
import { DashboardView, type WorkoutCardEntry } from "./dashboard-view";
import { DefaultDateRedirect } from "./default-date-redirect";

export default function DashboardPage({
  searchParams,
}: PageProps<"/dashboard">) {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-6 py-10">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Track and review your logged workouts.
        </p>
      </div>

      <Suspense
        fallback={
          <p className="text-sm text-muted-foreground">Loading workouts…</p>
        }
      >
        <DashboardData searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

function parseDateParam(dateParam: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateParam);
  if (!match) return undefined;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);

  const isValid =
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day;

  return isValid ? date : undefined;
}

async function DashboardData({
  searchParams,
}: Pick<PageProps<"/dashboard">, "searchParams">) {
  const params = await searchParams;
  const dateParam = typeof params.date === "string" ? params.date : undefined;
  const date = dateParam ? parseDateParam(dateParam) : undefined;

  if (!date) {
    return <DefaultDateRedirect />;
  }

  const workouts = await getWorkoutsForDate(date);

  const entries: WorkoutCardEntry[] = workouts.map((workout) => ({
    id: workout.id,
    name: workout.name,
    time: format(workout.startedAt, "h:mm a"),
    exercises: workout.workoutExercises.map((workoutExercise) => ({
      id: workoutExercise.id,
      exerciseName: workoutExercise.exercise.name,
      sets: workoutExercise.sets.map((set) => ({
        id: set.id,
        reps: set.reps,
        weightKg: Number(set.weight),
      })),
    })),
  }));

  return <DashboardView date={date.toISOString()} workouts={entries} />;
}
