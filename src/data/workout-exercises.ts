import { eq } from "drizzle-orm";
import { auth } from "@clerk/nextjs/server";
import { db } from "@/db";
import { workoutExercises } from "@/db/schema";
import { getWorkoutById } from "@/data/workouts";

export async function addExerciseToWorkout({
  workoutId,
  exerciseId,
}: {
  workoutId: number;
  exerciseId: number;
}) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Not authenticated");
  }

  const workout = await getWorkoutById(workoutId);

  if (!workout) {
    throw new Error("Workout not found");
  }

  const nextOrder =
    workout.workoutExercises.length > 0
      ? Math.max(...workout.workoutExercises.map((we) => we.order)) + 1
      : 1;

  const [workoutExercise] = await db
    .insert(workoutExercises)
    .values({ workoutId, exerciseId, order: nextOrder })
    .returning();

  return workoutExercise;
}

export async function removeWorkoutExercise(workoutExerciseId: number) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Not authenticated");
  }

  const workoutExercise = await db.query.workoutExercises.findFirst({
    where: eq(workoutExercises.id, workoutExerciseId),
    with: { workout: true },
  });

  if (!workoutExercise || workoutExercise.workout.userId !== userId) {
    throw new Error("Workout exercise not found");
  }

  await db
    .delete(workoutExercises)
    .where(eq(workoutExercises.id, workoutExerciseId));
}
