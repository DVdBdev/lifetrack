import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  label: string;
  value: string | number;
  suffix?: string;
  highlight?: boolean;
  className?: string;
}

export function StatsCard({
  label,
  value,
  suffix,
  highlight,
  className,
}: StatsCardProps) {
  return (
    <Card className={cn("text-center", className)}>
      <CardContent className="pt-6">
        <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">
          {label}
        </p>
        <p
          className={cn(
            "text-3xl font-bold",
            highlight && "text-emerald-500"
          )}
        >
          {value}
          {suffix && (
            <span className="text-lg font-normal text-muted-foreground ml-0.5">
              {suffix}
            </span>
          )}
        </p>
      </CardContent>
    </Card>
  );
}
