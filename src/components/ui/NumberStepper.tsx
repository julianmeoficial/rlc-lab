"use client";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { typeCaption } from "@/lib/design/typography";

interface NumberStepperProps {
  value: number;
  onChange: (value: number) => void;
  /** Nombre accesible del campo (requerido para lectores de pantalla y linters a11y). */
  label: string;
  step?: number;
  min?: number;
  unit?: string;
  error?: string;
  id?: string;
  compact?: boolean;
}

export function NumberStepper({
  value,
  onChange,
  label,
  step = 1,
  min = 0,
  unit,
  error,
  id,
}: NumberStepperProps) {
  const btnClass =
    "btn-focus-ring flex h-11 w-11 shrink-0 items-center justify-center bg-[var(--color-surface-muted)] text-stone-600 transition-colors hover:bg-stone-200/60";

  function decrement() {
    const next = Math.max(min, parseFloat((value - step).toPrecision(10)));
    onChange(next);
  }
  function increment() {
    onChange(parseFloat((value + step).toPrecision(10)));
  }
  return (
    <div className="w-full">
      <div className="relative flex w-full items-stretch overflow-hidden rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface)] shadow-sm">
        <button
          type="button"
          onClick={decrement}
          className={cn(btnClass, "rounded-none border-0 border-r border-[var(--color-border-subtle)]")}
          aria-label="Disminuir"
        >
          <Minus className="h-4 w-4" />
        </button>
        <input
          id={id}
          type="number"
          step={step}
          value={value}
          aria-label={label}
          onChange={(e) => onChange(parseFloat(e.target.value) || min)}
          className={cn(
            "h-11 min-w-0 flex-1 border-0 bg-transparent px-2 text-center text-sm font-medium text-[var(--color-text-primary)] focus:ring-2 focus:ring-amber-500/30 focus:outline-none",
            error && "text-red-600"
          )}
        />
        <button
          type="button"
          onClick={increment}
          className={cn(btnClass, "rounded-none border-0 border-l border-[var(--color-border-subtle)]")}
          aria-label="Aumentar"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
      {unit && <span className={`mt-1.5 block text-left ${typeCaption}`}>{unit}</span>}
      {error && <span className="mt-1 block text-left text-xs text-red-600">{error}</span>}
    </div>
  );
}
