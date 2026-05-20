"use client";

import { cn } from "@/lib/utils/cn";

export type DashboardStatus = "ready" | "loading" | "error" | "resonant";

const statusClass: Record<DashboardStatus, string> = {
  ready: "bg-amber-500 shadow-[0_0_6px_rgba(217,119,6,0.4)]",
  loading: "bg-amber-300 animate-pulse",
  error: "bg-red-500",
  resonant: "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]",
};

interface DashboardStatusDotProps {
  status: DashboardStatus;
  className?: string;
}

export function DashboardStatusDot({ status, className }: DashboardStatusDotProps) {
  return (
    <span
      className={cn("inline-block h-2 w-2 shrink-0 rounded-full", statusClass[status], className)}
      aria-hidden
    />
  );
}
