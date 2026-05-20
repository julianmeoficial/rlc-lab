"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import { Cpu, FolderOpen, BookOpen, Home, Activity, X } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { gsap, registerGsap } from "@/lib/animations/gsap";
import { cn } from "@/lib/utils/cn";
import { DotLoader } from "@/components/ui/DotLoader";
import { CircuitStatusPanel } from "./CircuitStatusPanel";
import { SidebarFolderTrigger } from "./SidebarFolderTrigger";
import type { AppTab } from "@/types/rlc";
import type { SimulationResult } from "@/types/rlc";

registerGsap();

const NAV: { id: AppTab; label: string; icon: typeof Cpu }[] = [
  { id: "simulator", label: "Simulador", icon: Cpu },
  { id: "cases", label: "Casos reales", icon: FolderOpen },
  { id: "edo", label: "EDO y circuitos", icon: BookOpen },
];

interface DashboardSidebarProps {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
  isLoading: boolean;
  result: SimulationResult | null;
  error: string | null;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

export function DashboardSidebar({
  activeTab,
  onTabChange,
  isLoading,
  result,
  error,
  mobileOpen,
  onMobileClose,
}: DashboardSidebarProps) {
  const navRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const [tabRects, setTabRects] = useState<Record<AppTab, { top: number; height: number }>>(
    {} as Record<AppTab, { top: number; height: number }>
  );

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const buttons = nav.querySelectorAll<HTMLButtonElement>("[data-nav-tab]");
    const rects = {} as Record<AppTab, { top: number; height: number }>;
    buttons.forEach((btn) => {
      const id = btn.dataset.navTab as AppTab;
      rects[id] = { top: btn.offsetTop, height: btn.offsetHeight };
    });
    setTabRects(rects);
  }, [activeTab, mobileOpen]);

  useGSAP(
    () => {
      const r = tabRects[activeTab];
      if (!r || !indicatorRef.current) return;
      gsap.to(indicatorRef.current, {
        y: r.top,
        height: r.height,
        duration: 0.35,
        ease: "power3.out",
      });
    },
    { dependencies: [activeTab, tabRects], scope: navRef }
  );

  const sidebarContent = (
    <div className="flex h-full flex-col px-4 py-5">
      <div className="mb-5 flex items-start justify-between gap-2 px-1">
        <div>
          <div className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-amber-600" strokeWidth={2.25} />
            <span className="text-[15px] font-semibold tracking-tight text-stone-900">RLC LAB</span>
          </div>
          <p className="mt-0.5 text-xs text-[var(--color-text-muted)]">Simulador · UDEC · v1.0.2</p>
        </div>
        <button
          type="button"
          className="btn-focus-ring rounded-lg p-1.5 text-stone-500 hover:bg-stone-100 hover:text-stone-800 lg:hidden"
          onClick={onMobileClose}
          aria-label="Cerrar menú"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <SidebarFolderTrigger
        active={activeTab === "cases"}
        onNavigate={() => {
          onTabChange("cases");
          onMobileClose();
        }}
      />

      <nav ref={navRef} className="relative mt-2 space-y-0.5">
        <div
          ref={indicatorRef}
          className="pointer-events-none absolute left-0 w-full rounded-[10px] bg-[var(--color-accent-muted)]"
          style={{ height: 0, top: 0 }}
        />
        {NAV.map(({ id, label, icon: Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              data-nav-tab={id}
              disabled={isLoading}
              onClick={() => {
                onTabChange(id);
                onMobileClose();
              }}
              className={cn(
                "btn-focus-ring relative z-10 flex w-full items-center gap-3 rounded-[10px] px-3 py-2.5 text-left text-[15px] font-medium transition-colors",
                active
                  ? "text-amber-900"
                  : "text-stone-600 hover:bg-stone-100/80 hover:text-stone-900",
                isLoading && !active && "opacity-50"
              )}
            >
              <Icon className="h-[18px] w-[18px] shrink-0" strokeWidth={2} />
              <span className="flex-1">{label}</span>
              {isLoading && active && <DotLoader />}
            </button>
          );
        })}
      </nav>

      <Link
        href="/"
        className="btn-focus-ring mx-1 mt-5 flex items-center gap-2 rounded-[10px] px-3 py-2.5 text-sm text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-800"
      >
        <Home className="h-4 w-4" />
        Inicio
      </Link>

      <CircuitStatusPanel result={result} isLoading={isLoading} error={error} />
    </div>
  );

  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-stone-900/20 backdrop-blur-[2px] lg:hidden"
          onClick={onMobileClose}
          aria-label="Cerrar menú"
        />
      )}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[var(--dashboard-sidebar-width)] flex-col border-r border-[var(--color-border-subtle)] bg-[var(--color-surface)]/95 shadow-[4px_0_24px_rgba(28,25,23,0.04)] backdrop-blur-xl transition-transform duration-300 lg:sticky lg:top-0 lg:z-auto lg:h-screen lg:self-start lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {sidebarContent}
      </aside>
    </>
  );
}
