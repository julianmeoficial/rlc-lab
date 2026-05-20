"use client";

import { Spinner } from "@/components/ui/Spinner";
import { cn } from "@/lib/utils/cn";

interface SimulationOverlayProps {
  show: boolean;
  className?: string;
}

export function SimulationOverlay({ show, className }: SimulationOverlayProps) {
  if (!show) return null;
  return (
    <div
      className={cn(
        "absolute inset-0 z-20 flex items-center justify-center rounded-xl bg-white/75 backdrop-blur-sm",
        className
      )}
      aria-live="polite"
    >
      <div className="flex flex-col items-center gap-3">
        <Spinner size="lg" />
        <p className="text-sm text-[var(--color-text-secondary)]">Recalculando…</p>
      </div>
    </div>
  );
}
