"use client";

import { cn } from "@/lib/utils/cn";

interface DotLoaderProps {
  className?: string;
  size?: "sm" | "md";
}

const sizeClass = {
  sm: "h-1 w-1",
  md: "h-1.5 w-1.5",
};

export function DotLoader({ className, size = "sm" }: DotLoaderProps) {
  return (
    <span
      className={cn("dot-loader inline-flex items-center gap-0.5", className)}
      role="status"
      aria-label="Cargando"
    >
      <span className={cn("rounded-full bg-amber-400", sizeClass[size])} />
      <span className={cn("rounded-full bg-amber-400", sizeClass[size])} />
      <span className={cn("rounded-full bg-amber-400", sizeClass[size])} />
    </span>
  );
}
