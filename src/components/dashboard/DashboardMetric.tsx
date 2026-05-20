"use client";

import { cn } from "@/lib/utils/cn";

interface DashboardMetricProps {
  value: string;
  label: string;
  highlight?: "amber" | "orange" | "green" | "red" | "default";
  className?: string;
}

const highlightClass = {
  amber: "text-amber-700",
  orange: "text-orange-600",
  green: "text-lime-700",
  red: "text-red-600",
  default: "text-[var(--color-text-primary)]",
};

export function DashboardMetric({
  value,
  label,
  highlight = "default",
  className,
}: DashboardMetricProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center text-center", className)}>
      <div className={cn("font-mono text-2xl font-semibold tracking-tight", highlightClass[highlight])}>
        {value}
      </div>
      <p className="mt-1.5 text-xs font-medium text-[var(--color-text-muted)]">{label}</p>
    </div>
  );
}
