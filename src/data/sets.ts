import { eq } from "drizzle-orm";
import { auth } from "@clerk/nextjs/server";
import { db } from "@/db";
import { sets, workoutExercises } from "@/db/schema";

async function getOwnedWorkoutExercise(workoutExerciseId: number, userId: string) {
  const workoutExercise = await db.query.workoutExercises.findFirst({
    where: eq(workoutExercises.id, workoutExerciseId),
    with: { workout: true },
  });

  if (!workoutExercise || workoutExercise.workout.userId !== userId) {
    throw new Error("Workout exercise not found");
  }

  return workoutExercise;
}

async function getOwnedSet(setId: number, userId: string) {
  const set = await db.query.sets.findFirst({
    where: eq(sets.id, setId),
    with: { workoutExercise: { with: { workout: true } } },
  });

  if (!set || set.workoutExercise.workout.userId !== userId) {
    throw new Error("Set not found");
  }

  return set;
}

export async function addSet({
  workoutExerciseId,
  weight,
  reps,
}: {
  workoutExerciseId: number;
  weight: number;
  reps: number;
}) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Not authenticated");
  }

  await getOwnedWorkoutExercise(workoutExerciseId, userId);

  const existingSets = await db.query.sets.findMany({
    where: eq(sets.workoutExerciseId, workoutExerciseId),
  });

  const nextSetNumber =
    existingSets.length > 0
      ? Math.max(...existingSets.map((set) => set.setNumber)) + 1
      : 1;

  const [set] = await db
    .insert(sets)
    .values({
      workoutExerciseId,
      setNumber: nextSetNumber,
      weight: weight.toFixed(2),
      reps,
    })
    .returning();

  return set;
}

export async function updateSet({
  setId,
  weight,
  reps,
}: {
  setId: number;
  weight: number;
  reps: number;
}) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Not authenticated");
  }

  await getOwnedSet(setId, userId);

  const [set] = await db
    .update(sets)
    .set({ weight: weight.toFixed(2), reps })
    .where(eq(sets.id, setId))
    .returning();

  return set;
}

export async function deleteSet(setId: number) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Not authenticated");
  }

  await getOwnedSet(setId, userId);

  await db.delete(sets).where(eq(sets.id, setId));
}
