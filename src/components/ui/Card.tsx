"use client";

import { cn } from "@/lib/utils/cn";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  id?: string;
}

export function Card({ children, className, hover, id }: CardProps) {
  return (
    <div
      id={id}
      className={cn(
        "card",
        hover &&
          "transition-all duration-300 hover:border-[var(--color-border-strong)] hover:shadow-[var(--shadow-card-hover)]",
        className
      )}
    >
      {children}
    </div>
  );
}
