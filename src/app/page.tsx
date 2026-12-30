import { Suspense } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { AuthActions } from "./auth-actions";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-8 px-6 text-center">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight">
          Lifting Diary
        </h1>
        <p className="max-w-md text-muted-foreground">
          Track your workouts, sets, and progress over time.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="flex gap-4">
            <Skeleton className="h-8 w-20" />
            <Skeleton className="h-8 w-20" />
          </div>
        }
      >
        <AuthActions />
      </Suspense>
    </div>
  );
}
