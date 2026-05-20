"use client";

import { useState } from "react";
import { AppBackground } from "@/components/layout/AppBackground";
import { DashboardSidebar } from "./DashboardSidebar";
import { DashboardTopbar } from "./DashboardTopbar";
import type { AppTab } from "@/types/rlc";
import type { SimulationResult } from "@/types/rlc";

interface DashboardShellProps {
  children: React.ReactNode;
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
  isLoading: boolean;
  result: SimulationResult | null;
  error: string | null;
  lastUpdated: Date | null;
  onRefresh: () => void;
}

export function DashboardShell({
  children,
  activeTab,
  onTabChange,
  isLoading,
  result,
  error,
  lastUpdated,
  onRefresh,
}: DashboardShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="relative flex min-h-screen bg-[var(--color-bg-canvas)] text-[var(--color-text-primary)]">
      <AppBackground variant="app" />
      <DashboardSidebar
        activeTab={activeTab}
        onTabChange={onTabChange}
        isLoading={isLoading}
        result={result}
        error={error}
        mobileOpen={mobileOpen}
        onMobileClose={() => setMobileOpen(false)}
      />
      <div className="relative z-10 flex min-w-0 flex-1 flex-col lg:ml-0">
        <DashboardTopbar
          activeTab={activeTab}
          lastUpdated={lastUpdated}
          isLoading={isLoading}
          onRefresh={onRefresh}
          onMenuOpen={() => setMobileOpen(true)}
        />
        <main className="p-5 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
