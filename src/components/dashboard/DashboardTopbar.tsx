"use client";

import { Menu, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { Spinner } from "@/components/ui/Spinner";
import type { AppTab } from "@/types/rlc";

const TAB_LABELS: Record<AppTab, string> = {
  simulator: "Simulador",
  cases: "Casos reales",
  edo: "EDO y circuitos",
};

interface DashboardTopbarProps {
  activeTab: AppTab;
  lastUpdated: Date | null;
  isLoading: boolean;
  onRefresh: () => void;
  onMenuOpen: () => void;
}

export function DashboardTopbar({
  activeTab,
  lastUpdated,
  isLoading,
  onRefresh,
  onMenuOpen,
}: DashboardTopbarProps) {
  const timeStr = lastUpdated
    ? lastUpdated.toLocaleString("es", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "—";

  return (
    <header className="flex h-[var(--dashboard-topbar-height)] shrink-0 items-center justify-between border-b border-[var(--color-border-subtle)] bg-[var(--color-surface)]/80 px-4 backdrop-blur-xl sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="btn-focus-ring rounded-lg p-2 text-stone-500 hover:bg-stone-100 hover:text-stone-800 lg:hidden"
          onClick={onMenuOpen}
          aria-label="Abrir menú"
        >
          <Menu className="h-5 w-5" />
        </button>
        <p className="text-sm text-[var(--color-text-muted)]">
          Panel RLC /{" "}
          <span className="font-medium text-amber-700">{TAB_LABELS[activeTab]}</span>
        </p>
      </div>
      <div className="flex items-center gap-3 text-stone-500">
        <span className="hidden text-xs text-[var(--color-text-muted)] sm:inline">
          Última sim.: {timeStr}
        </span>
        <button
          type="button"
          disabled={isLoading}
          onClick={onRefresh}
          className={cn(
            "btn-focus-ring rounded-lg p-2 transition-colors hover:bg-stone-100 hover:text-amber-700",
            isLoading && "pointer-events-none opacity-60"
          )}
          aria-label="Volver a simular"
        >
          {isLoading ? <Spinner size="sm" variant="ring" /> : <RefreshCw className="h-4 w-4" />}
        </button>
      </div>
    </header>
  );
}
