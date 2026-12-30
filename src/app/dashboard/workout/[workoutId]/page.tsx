import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { getWorkoutById } from "@/data/workouts";
import { getAllExercises } from "@/data/exercises";
import { EditWorkoutForm } from "./edit-workout-form";
import {
  WorkoutExercisesSection,
  type WorkoutExerciseData,
} from "./workout-exercises-section";

export default function EditWorkoutPage({
  params,
}: PageProps<"/dashboard/workout/[workoutId]">) {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-6 py-10">
      <div className="flex flex-col gap-1">
        <Button
          render={<Link href="/dashboard" />}
          nativeButton={false}
          variant="ghost"
          className="w-fit px-2"
        >
          <ArrowLeft />
          Back to dashboard
        </Button>
        <h1 className="text-2xl font-semibold tracking-tight">
          Edit workout
        </h1>
        <p className="text-sm text-muted-foreground">
          Update the details, exercises, and sets for this workout.
        </p>
      </div>

      <Suspense fallback={<Skeleton className="h-64 w-full" />}>
        <EditWorkoutData params={params} />
      </Suspense>
    </div>
  );
}

async function EditWorkoutData({
  params,
}: Pick<PageProps<"/dashboard/workout/[workoutId]">, "params">) {
  const { workoutId: workoutIdParam } = await params;
  const workoutId = Number(workoutIdParam);

  if (!Number.isInteger(workoutId)) {
    notFound();
  }

  const workout = await getWorkoutById(workoutId);

  if (!workout) {
    notFound();
  }

  const allExercises = await getAllExercises();

  const workoutExercises: WorkoutExerciseData[] = workout.workoutExercises.map(
    (workoutExercise) => ({
      id: workoutExercise.id,
      exerciseName: workoutExercise.exercise.name,
      sets: workoutExercise.sets.map((set) => ({
        id: set.id,
        setNumber: set.setNumber,
        reps: set.reps,
        weight: Number(set.weight),
      })),
    }),
  );

  return (
    <>
      <EditWorkoutForm
        workoutId={workout.id}
        name={workout.name ?? ""}
        startedAt={workout.startedAt}
      />
      <WorkoutExercisesSection
        workoutId={workout.id}
        workoutExercises={workoutExercises}
        allExercises={allExercises.map((exercise) => ({
          id: exercise.id,
          name: exercise.name,
        }))}
      />
    </>
  );
}
