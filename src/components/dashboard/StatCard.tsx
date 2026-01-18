import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
}

export function StatCard({ title, value, icon: Icon, trend, className }: StatCardProps) {
  return (
    <div className={cn("lamp-stat-card group", className)}>
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 rounded-xl bg-lamp-olive/10 flex items-center justify-center group-hover:bg-lamp-mustard/20 transition-colors duration-300">
          <Icon className="w-6 h-6 text-lamp-olive" />
        </div>
        {trend && (
          <span
            className={cn(
              "text-sm font-medium px-2 py-0.5 rounded-full",
              trend.isPositive
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-600"
            )}
          >
            {trend.isPositive ? "+" : "-"}{Math.abs(trend.value)}%
          </span>
        )}
      </div>
      
      <h3 className="font-heading text-3xl font-bold text-lamp-olive mb-1">
        {value}
      </h3>
      <p className="text-sm text-muted-foreground font-medium">{title}</p>
    </div>
  );
}
