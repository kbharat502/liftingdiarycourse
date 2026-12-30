"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Loader2, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { addExerciseToWorkoutAction } from "./actions";

const NEW_EXERCISE_VALUE = "__new__";

export function AddExerciseForm({
  workoutId,
  exercises,
}: {
  workoutId: number;
  exercises: { id: number; name: string }[];
}) {
  const router = useRouter();
  const [selectedValue, setSelectedValue] = React.useState("");
  const [newName, setNewName] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [isPending, startTransition] = React.useTransition();

  const isCreatingNew = selectedValue === NEW_EXERCISE_VALUE;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!selectedValue) {
      setError("Choose an exercise.");
      return;
    }

    const trimmedName = newName.trim();

    if (isCreatingNew && trimmedName === "") {
      setError("Enter an exercise name.");
      return;
    }

    startTransition(async () => {
      try {
        await addExerciseToWorkoutAction({
          workoutId,
          exerciseId: isCreatingNew ? undefined : Number(selectedValue),
          newExerciseName: isCreatingNew ? trimmedName : undefined,
        });
        setSelectedValue("");
        setNewName("");
        router.refresh();
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong.");
      }
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap items-end gap-2">
      <div className="flex min-w-48 flex-1 flex-col gap-2">
        <Label htmlFor="exercise-select">Exercise</Label>
        <Select
          value={selectedValue}
          onValueChange={(value) => setSelectedValue(value ?? "")}
          disabled={isPending}
        >
          <SelectTrigger id="exercise-select" className="w-full">
            <SelectValue placeholder="Choose an exercise" />
          </SelectTrigger>
          <SelectContent>
            {exercises.map((exercise) => (
              <SelectItem key={exercise.id} value={String(exercise.id)}>
                {exercise.name}
              </SelectItem>
            ))}
            <SelectItem value={NEW_EXERCISE_VALUE}>+ New exercise…</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {isCreatingNew && (
        <div className="flex min-w-48 flex-1 flex-col gap-2">
          <Label htmlFor="new-exercise-name">New exercise name</Label>
          <Input
            id="new-exercise-name"
            placeholder="e.g. Deadlift"
            value={newName}
            onChange={(event) => setNewName(event.target.value)}
            disabled={isPending}
          />
        </div>
      )}

      {error && <p className="w-full text-sm text-destructive">{error}</p>}

      <Button type="submit" disabled={isPending}>
        {isPending ? <Loader2 className="animate-spin" /> : <Plus />}
        Add exercise
      </Button>
    </form>
  );
}
