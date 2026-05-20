"use client";

import { cn } from "@/lib/utils/cn";
import { Spinner } from "./Spinner";

type ButtonVariant =
  | "primary"
  | "primaryAnimated"
  | "ghost"
  | "outline"
  | "glass"
  | "glassPrimary";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  loading?: boolean;
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  loading,
  disabled,
  className,
  children,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading;

  if (variant === "glass" || variant === "glassPrimary") {
    return (
      <button
        type="button"
        disabled={isDisabled}
        className={cn(
          "btn-focus-ring rounded-[var(--radius-control)] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] px-4 py-2.5 text-sm font-medium text-stone-700 shadow-sm transition-all hover:border-[var(--color-border-strong)] hover:shadow-md",
          variant === "glassPrimary" &&
            "h-11 border-amber-300/60 bg-amber-600 text-white shadow-[0_2px_8px_rgba(217,119,6,0.25)] hover:bg-amber-700 hover:text-white",
          isDisabled && "cursor-not-allowed opacity-50",
          className
        )}
        {...props}
      >
        <span className="flex items-center justify-center gap-2">
          {loading && <Spinner size="sm" />}
          {children}
        </span>
      </button>
    );
  }

  if (variant === "primaryAnimated") {
    return (
      <button
        type="button"
        disabled={isDisabled}
        className={cn(
          "btn-focus-ring group relative h-12 w-full overflow-hidden rounded-[var(--radius-control)] bg-amber-600 text-sm font-semibold text-white shadow-[0_2px_12px_rgba(217,119,6,0.3)] transition-all hover:bg-amber-700",
          isDisabled && "cursor-not-allowed opacity-60",
          className
        )}
        {...props}
      >
        <span className="relative z-10 flex items-center justify-center gap-2">
          {loading && <Spinner size="sm" />}
          {children}
        </span>
      </button>
    );
  }

  if (variant === "primary") {
    return (
      <button
        type="button"
        disabled={isDisabled}
        className={cn(
          "btn-focus-ring h-11 w-full rounded-xl bg-amber-600 px-6 text-sm font-semibold text-white shadow-[0_2px_12px_rgba(217,119,6,0.28)] transition-all hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        {...props}
      >
        <span className="flex items-center justify-center gap-2">
          {loading && <Spinner size="sm" />}
          {children}
        </span>
      </button>
    );
  }

  if (variant === "outline") {
    return (
      <button
        type="button"
        disabled={isDisabled}
        className={cn(
          "btn-focus-ring rounded-[var(--radius-control)] border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-4 py-2 text-sm font-medium text-stone-700 transition-colors hover:bg-stone-50 disabled:opacity-50",
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }

  return (
    <button
      type="button"
      disabled={isDisabled}
      className={cn(
        "btn-focus-ring rounded-[var(--radius-control)] px-4 py-2 text-sm font-medium text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-800 disabled:opacity-50",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
