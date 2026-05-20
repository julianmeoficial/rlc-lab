"use client";

import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface StartButtonProps {
  onClick: () => void;
  onHover?: () => void;
  disabled?: boolean;
  className?: string;
}

export function StartButton({ onClick, onHover, disabled, className }: StartButtonProps) {
  return (
    <button
      type="button"
      data-hero-item
      disabled={disabled}
      {...(disabled ? { "aria-busy": "true" as const } : {})}
      onClick={onClick}
      onMouseEnter={onHover}
      className={cn(
        "btn-focus-ring group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-amber-600 px-8 py-4 text-base font-semibold text-white shadow-[0_4px_20px_rgba(217,119,6,0.35)] transition-all hover:bg-amber-700 hover:shadow-[0_6px_28px_rgba(217,119,6,0.4)] disabled:opacity-50",
        className
      )}
    >
      <span className="relative z-10">Empezar</span>
      <ArrowRight className="relative z-10 h-5 w-5 transition-transform group-hover:translate-x-1" />
      <span className="absolute inset-0 -z-0 bg-gradient-to-r from-amber-500/0 via-amber-400/20 to-orange-500/0 opacity-0 transition-opacity group-hover:opacity-100" />
    </button>
  );
}
