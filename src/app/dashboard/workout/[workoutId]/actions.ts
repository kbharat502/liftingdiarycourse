"use server";

import { auth } from "@clerk/nextjs/server";
import { z } from "zod";

import { updateWorkout, deleteWorkout } from "@/data/workouts";
import { getOrCreateExerciseByName } from "@/data/exercises";
import {
  addExerciseToWorkout,
  removeWorkoutExercise,
} from "@/data/workout-exercises";
import { addSet, updateSet, deleteSet } from "@/data/sets";

const updateWorkoutSchema = z.object({
  workoutId: z.number().int().positive(),
  name: z.string().trim().min(1).optional(),
  startedAt: z.date(),
});

export async function updateWorkoutAction(
  params: z.infer<typeof updateWorkoutSchema>,
) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("You must be signed in to update a workout.");
  }

  const parsed = updateWorkoutSchema.safeParse(params);

  if (!parsed.success) {
    throw new Error("Please enter a valid workout name and date.");
  }

  await updateWorkout(parsed.data);
}

const deleteWorkoutSchema = z.object({
  workoutId: z.number().int().positive(),
});

export async function deleteWorkoutAction(
  params: z.infer<typeof deleteWorkoutSchema>,
) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("You must be signed in to delete a workout.");
  }

  const parsed = deleteWorkoutSchema.safeParse(params);

  if (!parsed.success) {
    throw new Error("Invalid workout.");
  }

  await deleteWorkout(parsed.data.workoutId);
}

const addExerciseSchema = z
  .object({
    workoutId: z.number().int().positive(),
    exerciseId: z.number().int().positive().optional(),
    newExerciseName: z.string().trim().min(1).optional(),
  })
  .refine(
    (data) => data.exerciseId !== undefined || data.newExerciseName !== undefined,
    { message: "Select an exercise or enter a new one." },
  );

export async function addExerciseToWorkoutAction(
  params: z.infer<typeof addExerciseSchema>,
) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("You must be signed in to add an exercise.");
  }

  const parsed = addExerciseSchema.safeParse(params);

  if (!parsed.success) {
    throw new Error("Please choose or enter a valid exercise.");
  }

  const { workoutId, exerciseId, newExerciseName } = parsed.data;

  const resolvedExerciseId =
    exerciseId ?? (await getOrCreateExerciseByName(newExerciseName!)).id;

  await addExerciseToWorkout({ workoutId, exerciseId: resolvedExerciseId });
}

const removeExerciseSchema = z.object({
  workoutExerciseId: z.number().int().positive(),
});

export async function removeExerciseAction(
  params: z.infer<typeof removeExerciseSchema>,
) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("You must be signed in to remove an exercise.");
  }

  const parsed = removeExerciseSchema.safeParse(params);

  if (!parsed.success) {
    throw new Error("Invalid exercise.");
  }

  await removeWorkoutExercise(parsed.data.workoutExerciseId);
}

const setSchema = z.object({
  weight: z.number().min(0),
  reps: z.number().int().positive(),
});

const addSetSchema = setSchema.extend({
  workoutExerciseId: z.number().int().positive(),
});

export async function addSetAction(params: z.infer<typeof addSetSchema>) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("You must be signed in to log a set.");
  }

  const parsed = addSetSchema.safeParse(params);

  if (!parsed.success) {
    throw new Error("Please enter a valid weight and reps.");
  }

  await addSet(parsed.data);
}

const updateSetSchema = setSchema.extend({
  setId: z.number().int().positive(),
});

export async function updateSetAction(params: z.infer<typeof updateSetSchema>) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("You must be signed in to update a set.");
  }

  const parsed = updateSetSchema.safeParse(params);

  if (!parsed.success) {
    throw new Error("Please enter a valid weight and reps.");
  }

  await updateSet(parsed.data);
}

const deleteSetSchema = z.object({
  setId: z.number().int().positive(),
});

export async function deleteSetAction(params: z.infer<typeof deleteSetSchema>) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("You must be signed in to delete a set.");
  }

  const parsed = deleteSetSchema.safeParse(params);

  if (!parsed.success) {
    throw new Error("Invalid set.");
  }

  await deleteSet(parsed.data.setId);
}
