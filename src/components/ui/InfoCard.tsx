"use client";

import { cn } from "@/lib/utils/cn";
import type { LucideIcon } from "lucide-react";

interface InfoCardProps {
  title: string;
  subtitle?: string;
  icon?: LucideIcon;
  active?: boolean;
  onClick?: () => void;
  variant?: "default" | "compact";
  className?: string;
}

const cardClass = (
  active?: boolean,
  clickable?: boolean,
  variant: "default" | "compact" = "default",
  className?: string
) =>
  cn(
    "group relative w-full text-left transition-colors duration-200",
    variant === "compact"
      ? "rounded-[calc(var(--radius-control)+2px)] px-3 py-3"
      : "overflow-hidden rounded-[var(--radius-card)] border p-4 backdrop-blur-none",
    clickable && "cursor-pointer",
    variant === "compact"
      ? cn(
          active
            ? "preset-list-item--active bg-[var(--color-surface)] shadow-sm"
            : "bg-transparent hover:bg-white/70"
        )
      : cn(
          "border-[var(--color-border-subtle)] bg-[var(--color-surface)] shadow-[var(--shadow-card)]",
          active
            ? "ring-2 ring-amber-500/25 border-amber-200 bg-amber-50/50"
            : "hover:border-[var(--color-border-strong)] hover:shadow-[var(--shadow-card-hover)]"
        ),
    className
  );

export function InfoCard({
  title,
  subtitle,
  icon: Icon,
  active,
  onClick,
  variant = "default",
  className,
}: InfoCardProps) {
  const compact = variant === "compact";

  const inner = compact ? (
    <div className="relative flex items-center gap-3">
      {Icon && (
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--color-accent-muted)] text-amber-700">
          <Icon className="h-4 w-4 stroke-[2]" />
        </span>
      )}
      <div className="min-w-0 flex-1 pr-1">
        <p className="text-[15px] font-medium leading-snug text-[var(--color-text-primary)]">
          {title}
        </p>
        {subtitle && (
          <p className="mt-0.5 line-clamp-2 text-[13px] leading-snug text-[var(--color-text-muted)]">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  ) : (
    <div className="relative flex items-start gap-3">
      {Icon && (
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[var(--color-accent-muted)] text-amber-700">
          <Icon className="h-5 w-5" />
        </span>
      )}
      <div>
        <p className="text-sm font-semibold text-[var(--color-text-primary)]">{title}</p>
        {subtitle && (
          <p className="mt-0.5 text-xs text-[var(--color-text-muted)]">{subtitle}</p>
        )}
      </div>
    </div>
  );

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={cardClass(active, true, variant, className)}>
        {inner}
      </button>
    );
  }

  return <div className={cardClass(active, false, variant, className)}>{inner}</div>;
}
