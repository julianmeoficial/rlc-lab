"use client";
import { Info } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface TooltipProps {
  content: React.ReactNode;
  label?: string;
  className?: string;
}

export function Tooltip({ content, label = "Más información", className }: TooltipProps) {
  return (
    <div className={cn("group relative inline-flex", className)}>
      <button
        type="button"
        className="btn-focus-ring rounded-full p-0.5 text-[var(--color-text-muted)] hover:text-amber-700"
        aria-label={label}
      >
        <Info className="h-4 w-4" />
      </button>
      <div className="pointer-events-none invisible absolute bottom-full left-1/2 z-50 mb-2 w-64 -translate-x-1/2 translate-y-2 opacity-0 transition-all duration-300 group-hover:pointer-events-auto group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
        <div className="relative rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface)] p-3 text-xs leading-relaxed text-[var(--color-text-secondary)] shadow-lg">
          {content}
          <div className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-[var(--color-border-subtle)] bg-[var(--color-surface)]" />
        </div>
      </div>
    </div>
  );
}
