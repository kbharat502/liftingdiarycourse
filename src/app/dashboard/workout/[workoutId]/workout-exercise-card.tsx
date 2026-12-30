"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Loader2, Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { addSetAction, removeExerciseAction } from "./actions";
import { SetRow } from "./set-row";
import type { WorkoutExerciseData } from "./workout-exercises-section";

export function WorkoutExerciseCard({
  workoutExercise,
}: {
  workoutExercise: WorkoutExerciseData;
}) {
  const router = useRouter();
  const [newWeight, setNewWeight] = React.useState("");
  const [newReps, setNewReps] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [isAdding, startAddTransition] = React.useTransition();
  const [isRemoving, startRemoveTransition] = React.useTransition();

  const isPending = isAdding || isRemoving;

  function handleAddSet(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const weightValue = Number(newWeight);
    const repsValue = Number(newReps);

    if (!Number.isFinite(weightValue) || weightValue < 0) {
      setError("Enter a valid weight.");
      return;
    }

    if (!Number.isInteger(repsValue) || repsValue <= 0) {
      setError("Enter a valid number of reps.");
      return;
    }

    startAddTransition(async () => {
      try {
        await addSetAction({
          workoutExerciseId: workoutExercise.id,
          weight: weightValue,
          reps: repsValue,
        });
        setNewWeight("");
        setNewReps("");
        router.refresh();
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong.");
      }
    });
  }

  function handleRemoveExercise() {
    setError(null);

    startRemoveTransition(async () => {
      try {
        await removeExerciseAction({ workoutExerciseId: workoutExercise.id });
        router.refresh();
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong.");
      }
    });
  }

  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle>{workoutExercise.exerciseName}</CardTitle>
        <CardAction>
          <AlertDialog>
            <AlertDialogTrigger
              render={
                <Button
                  type="button"
                  size="icon-sm"
                  variant="destructive"
                  disabled={isPending}
                />
              }
            >
              {isRemoving ? <Loader2 className="animate-spin" /> : <Trash2 />}
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>
                  Remove {workoutExercise.exerciseName}?
                </AlertDialogTitle>
                <AlertDialogDescription>
                  This removes the exercise and all of its logged sets from
                  this workout.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  variant="destructive"
                  onClick={handleRemoveExercise}
                >
                  Remove
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {workoutExercise.sets.map((set) => (
          <SetRow
            key={set.id}
            set={set}
            disabled={isPending}
            onSaved={() => router.refresh()}
          />
        ))}

        <form
          onSubmit={handleAddSet}
          className="flex flex-wrap items-end gap-2"
        >
          <div className="flex flex-col gap-2">
            <Label htmlFor={`weight-${workoutExercise.id}`}>Weight (kg)</Label>
            <Input
              id={`weight-${workoutExercise.id}`}
              type="number"
              step="0.5"
              min="0"
              value={newWeight}
              onChange={(event) => setNewWeight(event.target.value)}
              disabled={isPending}
              className="w-24"
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label htmlFor={`reps-${workoutExercise.id}`}>Reps</Label>
            <Input
              id={`reps-${workoutExercise.id}`}
              type="number"
              step="1"
              min="1"
              value={newReps}
              onChange={(event) => setNewReps(event.target.value)}
              disabled={isPending}
              className="w-20"
            />
          </div>
          <Button type="submit" size="sm" variant="outline" disabled={isPending}>
            {isAdding ? <Loader2 className="animate-spin" /> : <Plus />}
            Add set
          </Button>
        </form>

        {error && <p className="text-sm text-destructive">{error}</p>}
      </CardContent>
    </Card>
  );
}
