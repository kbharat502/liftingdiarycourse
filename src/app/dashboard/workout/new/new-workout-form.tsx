"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import { CalendarIcon, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Card, CardContent, CardFooter } from "@/components/ui/card";

import { createWorkoutAction } from "./actions";

export function NewWorkoutForm() {
  const router = useRouter();
  const [name, setName] = React.useState("");
  const [date, setDate] = React.useState<Date>(new Date());
  const [calendarOpen, setCalendarOpen] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [isPending, startTransition] = React.useTransition();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const trimmedName = name.trim();

    startTransition(async () => {
      try {
        await createWorkoutAction({
          name: trimmedName === "" ? undefined : trimmedName,
          startedAt: date,
        });
        router.push(`/dashboard?date=${format(date, "yyyy-MM-dd")}`);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong.");
      }
    });
  }

  return (
    <Card>
      <form onSubmit={handleSubmit}>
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
        <CardFooter>
          <Button type="submit" disabled={isPending}>
            {isPending && <Loader2 className="animate-spin" />}
            Log workout
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
