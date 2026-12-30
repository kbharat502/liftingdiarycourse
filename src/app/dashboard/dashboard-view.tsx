"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import { CalendarIcon, Clock, Plus } from "lucide-react";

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

export type WorkoutExerciseEntry = {
  id: number;
  exerciseName: string;
  time: string;
  sets: {
    id: number;
    reps: number;
    weightKg: number;
  }[];
};

export function DashboardView({
  date,
  workouts,
}: {
  date: string;
  workouts: WorkoutExerciseEntry[];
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
            {workouts.length} exercise{workouts.length === 1 ? "" : "s"} logged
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
              <div className="flex flex-col gap-2">
                <div className="flex flex-col gap-0.5">
                  <span className="font-medium">{workout.exerciseName}</span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="size-3" />
                    {workout.time}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {workout.sets.map((set) => (
                    <Badge key={set.id} variant="outline">
                      {set.reps} x {set.weightKg}kg
                    </Badge>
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
