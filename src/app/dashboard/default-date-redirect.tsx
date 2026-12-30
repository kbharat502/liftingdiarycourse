"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { format } from "date-fns";

export function DefaultDateRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace(`/dashboard?date=${format(new Date(), "yyyy-MM-dd")}`);
  }, [router]);

  return (
    <p className="text-sm text-muted-foreground">Loading workouts…</p>
  );
}
