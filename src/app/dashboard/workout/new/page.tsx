import Link from "next/link";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { NewWorkoutForm } from "./new-workout-form";

export default function NewWorkoutPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 px-6 py-10">
      <div className="flex flex-col gap-1">
        <Button
          render={<Link href="/dashboard" />}
          nativeButton={false}
          variant="ghost"
          className="w-fit px-2"
        >
          <ArrowLeft />
          Back to dashboard
        </Button>
        <h1 className="text-2xl font-semibold tracking-tight">
          Log a workout
        </h1>
        <p className="text-sm text-muted-foreground">
          Record the date and time for a new workout.
        </p>
      </div>

      <Suspense fallback={<Skeleton className="h-64 w-full" />}>
        <NewWorkoutForm />
      </Suspense>
    </div>
  );
}
