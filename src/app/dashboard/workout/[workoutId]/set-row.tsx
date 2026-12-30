"use client";

import * as React from "react";
import { Check, Loader2, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

import { updateSetAction, deleteSetAction } from "./actions";

export function SetRow({
  set,
  disabled,
  onSaved,
}: {
  set: { id: number; setNumber: number; reps: number; weight: number };
  disabled: boolean;
  onSaved: () => void;
}) {
  const [weight, setWeight] = React.useState(String(set.weight));
  const [reps, setReps] = React.useState(String(set.reps));
  const [error, setError] = React.useState<string | null>(null);
  const [isPending, startTransition] = React.useTransition();

  const isDirty = weight !== String(set.weight) || reps !== String(set.reps);

  function handleSave() {
    setError(null);

    const weightValue = Number(weight);
    const repsValue = Number(reps);

    if (!Number.isFinite(weightValue) || weightValue < 0) {
      setError("Enter a valid weight.");
      return;
    }

    if (!Number.isInteger(repsValue) || repsValue <= 0) {
      setError("Enter a valid number of reps.");
      return;
    }

    startTransition(async () => {
      try {
        await updateSetAction({ setId: set.id, weight: weightValue, reps: repsValue });
        onSaved();
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong.");
      }
    });
  }

  function handleDelete() {
    setError(null);

    startTransition(async () => {
      try {
        await deleteSetAction({ setId: set.id });
        onSaved();
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong.");
      }
    });
  }

  const isDisabled = disabled || isPending;

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-2">
        <Badge variant="outline" className="w-10 shrink-0 justify-center">
          #{set.setNumber}
        </Badge>
        <Input
          type="number"
          step="0.5"
          min="0"
          value={weight}
          onChange={(event) => setWeight(event.target.value)}
          disabled={isDisabled}
          className="w-24"
          aria-label="Weight in kg"
        />
        <span className="text-sm text-muted-foreground">kg x</span>
        <Input
          type="number"
          step="1"
          min="1"
          value={reps}
          onChange={(event) => setReps(event.target.value)}
          disabled={isDisabled}
          className="w-20"
          aria-label="Reps"
        />
        {isDirty && (
          <Button
            type="button"
            size="icon-sm"
            variant="outline"
            onClick={handleSave}
            disabled={isDisabled}
          >
            {isPending ? <Loader2 className="animate-spin" /> : <Check />}
          </Button>
        )}
        <Button
          type="button"
          size="icon-sm"
          variant="destructive"
          onClick={handleDelete}
          disabled={isDisabled}
        >
          <Trash2 />
        </Button>
      </div>
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
