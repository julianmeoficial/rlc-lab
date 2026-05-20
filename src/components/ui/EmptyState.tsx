"use client";
import { FlaskConical } from "lucide-react";
import { Button } from "./Button";

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  title = "Sin resultados aún",
  description = "Ingresa parámetros o elige un caso real para simular.",
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center rounded-xl border border-dashed border-slate-700 py-16 text-center">
      <FlaskConical className="mb-4 h-10 w-10 text-slate-600" />
      <p className="text-sm font-medium text-slate-400">{title}</p>
      <p className="mt-1 max-w-sm text-sm text-slate-600">{description}</p>
      {actionLabel && onAction && (
        <Button variant="outline" className="mt-6 !w-auto" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
