import { LucideIcon } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: "up" | "down" | "neutral";
  color?: "blue" | "teal" | "amber" | "rose" | "violet";
}

const colorMap = {
  blue: "bg-[hsl(var(--chart-blue)/0.1)] text-[hsl(var(--chart-blue))]",
  teal: "bg-[hsl(var(--chart-teal)/0.1)] text-[hsl(var(--chart-teal))]",
  amber: "bg-[hsl(var(--chart-amber)/0.1)] text-[hsl(var(--chart-amber))]",
  rose: "bg-[hsl(var(--chart-rose)/0.1)] text-[hsl(var(--chart-rose))]",
  violet: "bg-[hsl(var(--chart-violet)/0.1)] text-[hsl(var(--chart-violet))]",
};

export function KPICard({ title, value, subtitle, icon: Icon, color = "blue" }: KPICardProps) {
  return (
    <div className="rounded-xl border bg-card p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold tracking-tight text-card-foreground">{value}</p>
          {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
        </div>
        <div className={`rounded-lg p-2.5 ${colorMap[color]}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}
