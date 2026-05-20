"use client";

import { Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface AudioToggleProps {
  muted: boolean;
  onToggle: () => void;
  className?: string;
}

export function AudioToggle({ muted, onToggle, className }: AudioToggleProps) {
  const pressedProps = muted
    ? ({ "aria-pressed": "false" } as const)
    : ({ "aria-pressed": "true" } as const);

  return (
    <button
      type="button"
      data-hero-item
      onClick={onToggle}
      {...pressedProps}
      aria-label={muted ? "Activar sonidos" : "Silenciar sonidos"}
      className={cn(
        "btn-focus-ring flex items-center gap-2 rounded-full border border-[var(--color-border-subtle)] bg-[var(--color-surface)] px-4 py-2 text-sm font-medium text-[var(--color-text-secondary)] shadow-sm transition-colors hover:border-amber-300/60 hover:text-amber-800",
        !muted && "border-amber-200/80 text-amber-900",
        className
      )}
    >
      {muted ? <VolumeX className="h-4 w-4 shrink-0" /> : <Volume2 className="h-4 w-4 shrink-0" />}
      {muted ? "Sonido off" : "Sonido on"}
    </button>
  );
}
