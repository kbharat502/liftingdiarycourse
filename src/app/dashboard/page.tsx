"use client";

import * as React from "react";
import { format } from "date-fns";
import { CalendarIcon, Clock } from "lucide-react";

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

type WorkoutSet = {
  reps: number;
  weightKg: number;
};

type WorkoutEntry = {
  id: string;
  exercise: string;
  category: string;
  time: string;
  sets: WorkoutSet[];
};

const mockWorkouts: WorkoutEntry[] = [
  {
    id: "1",
    exercise: "Barbell Back Squat",
    category: "Legs",
    time: "7:15 AM",
    sets: [
      { reps: 5, weightKg: 100 },
      { reps: 5, weightKg: 100 },
      { reps: 5, weightKg: 105 },
    ],
  },
  {
    id: "2",
    exercise: "Bench Press",
    category: "Push",
    time: "7:30 AM",
    sets: [
      { reps: 8, weightKg: 70 },
      { reps: 8, weightKg: 72.5 },
      { reps: 6, weightKg: 75 },
    ],
  },
  {
    id: "3",
    exercise: "Lat Pulldown",
    category: "Pull",
    time: "7:50 AM",
    sets: [
      { reps: 10, weightKg: 55 },
      { reps: 10, weightKg: 55 },
    ],
  },
];

export default function DashboardPage() {
  const [date, setDate] = React.useState<Date | undefined>(undefined);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    // Read the system clock on mount only, so the build's prerender doesn't bake in a fixed date.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDate(new Date());
  }, []);

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-6 py-10">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Track and review your logged workouts.
        </p>
      </div>

      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger render={<Button variant="outline" className="w-fit justify-start" />}>
          <CalendarIcon />
          {date ? format(date, "do MMM yyyy") : "Pick a date"}
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={date}
            onSelect={(selected) => {
              setDate(selected);
              setOpen(false);
            }}
          />
        </PopoverContent>
      </Popover>

      <Card>
        <CardHeader>
          <CardTitle>
            Workouts for {date ? format(date, "do MMM yyyy") : "—"}
          </CardTitle>
          <CardDescription>
            {mockWorkouts.length} exercise{mockWorkouts.length === 1 ? "" : "s"} logged
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {mockWorkouts.map((workout, index) => (
            <React.Fragment key={workout.id}>
              {index > 0 && <Separator />}
              <div className="flex flex-col gap-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-col gap-0.5">
                    <span className="font-medium">{workout.exercise}</span>
                    <span className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="size-3" />
                      {workout.time}
                    </span>
                  </div>
                  <Badge variant="secondary">{workout.category}</Badge>
                </div>
                <div className="flex flex-wrap gap-2">
                  {workout.sets.map((set, setIndex) => (
                    <Badge key={setIndex} variant="outline">
                      {set.reps} x {set.weightKg}kg
                    </Badge>
                  ))}
                </div>
              </div>
            </React.Fragment>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
