"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import { CalendarIcon, Clock, Pencil, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export type WorkoutCardEntry = {
  id: number;
  name: string | null;
  time: string;
  exercises: {
    id: number;
    exerciseName: string;
    sets: {
      id: number;
      reps: number;
      weightKg: number;
    }[];
  }[];
};

export function DashboardView({
  date,
  workouts,
}: {
  date: string;
  workouts: WorkoutCardEntry[];
}) {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);
  const selectedDate = new Date(date);

  return (
    <>
      <div className="flex items-center justify-between gap-2">
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger render={<Button variant="outline" className="w-fit justify-start" />}>
            <CalendarIcon />
            {format(selectedDate, "do MMM yyyy")}
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={(selected) => {
                setOpen(false);
                if (!selected) return;
                router.push(`/dashboard?date=${format(selected, "yyyy-MM-dd")}`);
              }}
            />
          </PopoverContent>
        </Popover>

        <Button render={<Link href="/dashboard/workout/new" />} nativeButton={false}>
          <Plus />
          Log workout
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Workouts for {format(selectedDate, "do MMM yyyy")}</CardTitle>
          <CardDescription>
            {workouts.length} workout{workouts.length === 1 ? "" : "s"} logged
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {workouts.length === 0 && (
            <p className="text-sm text-muted-foreground">
              No workouts logged for this day.
            </p>
          )}
          {workouts.map((workout, index) => (
            <React.Fragment key={workout.id}>
              {index > 0 && <Separator />}
              <div className="flex flex-col gap-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-col gap-0.5">
                    <span className="font-medium">{workout.name ?? "Workout"}</span>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="size-3" />
                      {workout.time}
                    </span>
                  </div>
                  <Button
                    render={<Link href={`/dashboard/workout/${workout.id}`} />}
                    nativeButton={false}
                    variant="ghost"
                    size="icon-sm"
                  >
                    <Pencil />
                  </Button>
                </div>
                <div className="flex flex-col gap-2">
                  {workout.exercises.length === 0 && (
                    <p className="text-sm text-muted-foreground">
                      No exercises logged yet.
                    </p>
                  )}
                  {workout.exercises.map((exercise) => (
                    <div key={exercise.id} className="flex flex-col gap-1">
                      <span className="text-sm font-medium">
                        {exercise.exerciseName}
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {exercise.sets.map((set) => (
                          <Badge key={set.id} variant="outline">
                            {set.reps} x {set.weightKg}kg
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </React.Fragment>
          ))}
        </CardContent>
      </Card>
    </>
  );
}
