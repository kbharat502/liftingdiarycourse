"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import { CalendarIcon, Loader2, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Card,
  CardContent,
  CardFooter,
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

import { updateWorkoutAction, deleteWorkoutAction } from "./actions";

export function EditWorkoutForm({
  workoutId,
  name: initialName,
  startedAt: initialStartedAt,
}: {
  workoutId: number;
  name: string;
  startedAt: Date;
}) {
  const router = useRouter();
  const [name, setName] = React.useState(initialName);
  const [date, setDate] = React.useState<Date>(initialStartedAt);
  const [calendarOpen, setCalendarOpen] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [isSaving, startSaveTransition] = React.useTransition();
  const [isDeleting, startDeleteTransition] = React.useTransition();

  const isPending = isSaving || isDeleting;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const trimmedName = name.trim();

    startSaveTransition(async () => {
      try {
        await updateWorkoutAction({
          workoutId,
          name: trimmedName === "" ? undefined : trimmedName,
          startedAt: date,
        });
        router.refresh();
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong.");
      }
    });
  }

  function handleDelete() {
    setError(null);

    startDeleteTransition(async () => {
      try {
        await deleteWorkoutAction({ workoutId });
        router.push(`/dashboard?date=${format(date, "yyyy-MM-dd")}`);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong.");
      }
    });
  }

  return (
    <Card>
      <form onSubmit={handleSubmit}>
        <CardHeader>
          <CardTitle>Workout details</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="workout-name">Workout name</Label>
            <Input
              id="workout-name"
              placeholder="e.g. Push day"
              value={name}
              onChange={(event) => setName(event.target.value)}
              disabled={isPending}
            />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="workout-date">Date &amp; time</Label>
            <div className="flex items-center gap-2">
              <Popover open={calendarOpen} onOpenChange={setCalendarOpen}>
                <PopoverTrigger
                  render={
                    <Button
                      id="workout-date"
                      type="button"
                      variant="outline"
                      className="w-fit justify-start"
                      disabled={isPending}
                    />
                  }
                >
                  <CalendarIcon />
                  {format(date, "do MMM yyyy")}
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={(selected) => {
                      if (!selected) return;
                      setCalendarOpen(false);
                      setDate((current) => {
                        const next = new Date(selected);
                        next.setHours(current.getHours(), current.getMinutes());
                        return next;
                      });
                    }}
                  />
                </PopoverContent>
              </Popover>

              <Input
                type="time"
                value={format(date, "HH:mm")}
                onChange={(event) => {
                  const [hours, minutes] = event.target.value
                    .split(":")
                    .map(Number);
                  if (Number.isNaN(hours) || Number.isNaN(minutes)) return;
                  setDate((current) => {
                    const next = new Date(current);
                    next.setHours(hours, minutes);
                    return next;
                  });
                }}
                disabled={isPending}
                className="w-fit"
              />
            </div>
          </div>

          {error && <p className="text-sm text-destructive">{error}</p>}
        </CardContent>
        <CardFooter className="justify-between">
          <AlertDialog>
            <AlertDialogTrigger
              render={
                <Button type="button" variant="destructive" disabled={isPending} />
              }
            >
              <Trash2 />
              Delete workout
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete this workout?</AlertDialogTitle>
                <AlertDialogDescription>
                  This permanently removes the workout along with all of its
                  logged exercises and sets.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction
                  variant="destructive"
                  onClick={handleDelete}
                  disabled={isDeleting}
                >
                  {isDeleting && <Loader2 className="animate-spin" />}
                  Delete
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>

          <Button type="submit" disabled={isPending}>
            {isSaving && <Loader2 className="animate-spin" />}
            Save changes
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
