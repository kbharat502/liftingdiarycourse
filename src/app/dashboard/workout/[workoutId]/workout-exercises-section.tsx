"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

import { AddExerciseForm } from "./add-exercise-form";
import { WorkoutExerciseCard } from "./workout-exercise-card";

export type WorkoutExerciseData = {
  id: number;
  exerciseName: string;
  sets: { id: number; setNumber: number; reps: number; weight: number }[];
};

export function WorkoutExercisesSection({
  workoutId,
  workoutExercises,
  allExercises,
}: {
  workoutId: number;
  workoutExercises: WorkoutExerciseData[];
  allExercises: { id: number; name: string }[];
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Exercises</CardTitle>
        <CardDescription>
          {workoutExercises.length} exercise
          {workoutExercises.length === 1 ? "" : "s"} in this workout
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <AddExerciseForm workoutId={workoutId} exercises={allExercises} />

        {workoutExercises.length > 0 && <Separator />}

        <div className="flex flex-col gap-4">
          {workoutExercises.map((workoutExercise) => (
            <WorkoutExerciseCard
              key={workoutExercise.id}
              workoutExercise={workoutExercise}
            />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
