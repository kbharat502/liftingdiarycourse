import { Show, UserButton } from "@clerk/nextjs";

export function AccountButton() {
  return (
    <Show when="signed-in">
      <UserButton />
    </Show>
  );
}
