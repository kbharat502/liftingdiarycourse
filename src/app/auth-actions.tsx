import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { SignInButton, SignUpButton } from "@clerk/nextjs";

import { Button } from "@/components/ui/button";

export async function AuthActions() {
  const { userId } = await auth();

  if (userId) {
    redirect("/dashboard");
  }

  return (
    <div className="flex gap-4">
      <SignInButton mode="modal" fallbackRedirectUrl="/dashboard">
        <Button variant="outline">Sign in</Button>
      </SignInButton>
      <SignUpButton mode="modal" fallbackRedirectUrl="/dashboard">
        <Button>Sign up</Button>
      </SignUpButton>
    </div>
  );
}
