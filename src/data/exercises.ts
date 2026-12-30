import { eq } from "drizzle-orm";
import { db } from "@/db";
import { exercises } from "@/db/schema";

export async function getAllExercises() {
  return db.query.exercises.findMany({
    orderBy: (exercises, { asc }) => [asc(exercises.name)],
  });
}

export async function getOrCreateExerciseByName(name: string) {
  const existing = await db.query.exercises.findFirst({
    where: eq(exercises.name, name),
  });

  if (existing) {
    return existing;
  }

  const [created] = await db
    .insert(exercises)
    .values({ name })
    .onConflictDoNothing()
    .returning();

  if (created) {
    return created;
  }

  const fallback = await db.query.exercises.findFirst({
    where: eq(exercises.name, name),
  });

  if (!fallback) {
    throw new Error("Failed to create exercise");
  }

  return fallback;
}
