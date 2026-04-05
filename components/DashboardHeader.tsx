import { signOut } from "@/actions/checkin";
import { Button } from "@/components/ui/button";

interface DashboardHeaderProps {
  email: string;
}

export function DashboardHeader({ email }: DashboardHeaderProps) {
  return (
    <header className="flex items-center justify-between py-4 border-b border-border">
      <div>
        <h1 className="text-xl font-bold tracking-tight">
          Did I Do My 30 Minutes?
        </h1>
        <p className="text-xs text-muted-foreground mt-0.5">{email}</p>
      </div>
      <form action={signOut}>
        <Button variant="ghost" size="sm" type="submit">
          Sign out
        </Button>
      </form>
    </header>
  );
}
