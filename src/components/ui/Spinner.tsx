"use client";

import { cn } from "@/lib/utils/cn";

interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  variant?: "default" | "ring";
  className?: string;
}

const sizes = {
  sm: "h-4 w-4",
  md: "h-8 w-8",
  lg: "h-12 w-12",
};

export function Spinner({ size = "md", variant = "default", className }: SpinnerProps) {
  if (variant === "ring") {
    const dim = size === "sm" ? "h-5 w-5" : size === "lg" ? "h-12 w-12" : "h-8 w-8";
    return (
      <span
        role="status"
        aria-label="Cargando"
        className={cn("relative inline-flex items-center justify-center", dim, className)}
      >
        <span
          className="absolute inset-0 rounded-full border border-amber-400/60"
          style={{ animation: "ring-pulse 1.5s ease-in-out infinite" }}
        />
        <span
          className="absolute inset-1 rounded-full border border-amber-300/40"
          style={{ animation: "ring-pulse 1.5s ease-in-out infinite 0.2s" }}
        />
        <span className="absolute inset-2 rounded-full border border-white/20" />
      </span>
    );
  }

  return (
    <div
      role="status"
      aria-label="Cargando"
      className={cn(
        "animate-spin rounded-full border-slate-600 border-t-amber-400",
        size === "sm" ? "border-2" : size === "lg" ? "border-4" : "border-[3px]",
        sizes[size],
        className
      )}
    ></div>
  );
}
