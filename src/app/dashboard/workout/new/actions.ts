"use server";

import { auth } from "@clerk/nextjs/server";
import { z } from "zod";

import { createWorkout } from "@/data/workouts";

const createWorkoutSchema = z.object({
  name: z.string().trim().min(1).optional(),
  startedAt: z.date(),
});

type CreateWorkoutInput = z.infer<typeof createWorkoutSchema>;

export async function createWorkoutAction(params: CreateWorkoutInput) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("You must be signed in to log a workout.");
  }

  const parsed = createWorkoutSchema.safeParse(params);

  if (!parsed.success) {
    throw new Error("Please enter a valid workout name and date.");
  }

  await createWorkout(parsed.data);
}
