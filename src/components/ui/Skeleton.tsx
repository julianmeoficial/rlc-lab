"use client";
import { cn } from "@/lib/utils/cn";
export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("rounded-lg skeleton-shimmer", className)} aria-hidden />;
}
