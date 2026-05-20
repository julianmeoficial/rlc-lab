"use client";

import { cn } from "@/lib/utils/cn";
import {
  dashboardColSpanClass,
  type DashboardColSpan,
} from "@/lib/design/dashboard-design-tokens";

interface DashboardCardProps {
  title?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  colSpan?: DashboardColSpan;
  className?: string;
  bodyClassName?: string;
  id?: string;
  noPadding?: boolean;
  compact?: boolean;
  /** No estira el cuerpo para rellenar altura de fila del grid */
  fitContent?: boolean;
}

export function DashboardCard({
  title,
  action,
  children,
  footer,
  colSpan = 12,
  className,
  bodyClassName,
  id,
  noPadding,
  compact,
  fitContent,
}: DashboardCardProps) {
  return (
    <article
      id={id}
      className={cn(
        "dashboard-card flex flex-col overflow-hidden",
        fitContent && "h-fit self-start",
        dashboardColSpanClass[colSpan],
        className
      )}
    >
      {(title || action) && (
        <header
          className={cn(
            "flex items-center justify-between gap-3 border-b border-[var(--color-border-subtle)]",
            compact ? "px-5 py-3.5" : "px-6 py-4"
          )}
        >
          {title && <h2 className="dashboard-card-label">{title}</h2>}
          {action}
        </header>
      )}
      <div
        className={cn(
          !noPadding && (compact ? "p-4" : "p-6"),
          "min-w-0",
          !fitContent && "flex-1",
          bodyClassName
        )}
      >
        {children}
      </div>
      {footer && (
        <footer className="border-t border-[var(--color-border-subtle)] px-6 py-4 text-xs text-[var(--color-text-muted)]">
          {footer}
        </footer>
      )}
    </article>
  );
}
