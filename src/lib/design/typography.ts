import { cn } from "@/lib/utils/cn";

export const typeLabel = cn(
  "text-sm font-semibold tracking-tight text-[var(--color-text-primary)]"
);

export const typeBody = cn(
  "text-base leading-relaxed text-[var(--color-text-secondary)]"
);

export const typeCaption = cn("text-xs leading-snug text-[var(--color-text-muted)]");

export const typeTableHeader = cn(
  "text-xs font-semibold uppercase tracking-wide text-[var(--color-text-muted)]"
);

export const typeMetric = cn(
  "font-mono text-2xl font-bold text-[var(--color-text-primary)]"
);

export const typeMetricLabel = cn("mt-1 text-xs font-medium text-[var(--color-text-muted)]");
