"use client";

import { useRef, useEffect, useState } from "react";
import { Cpu, FolderOpen, BookOpen } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { gsap, registerGsap } from "@/lib/animations/gsap";
import { cn } from "@/lib/utils/cn";
import type { AppTab } from "@/types/rlc";

registerGsap();

const TABS: { id: AppTab; label: string; icon: typeof Cpu }[] = [
  { id: "simulator", label: "Simulador", icon: Cpu },
  { id: "cases", label: "Casos reales", icon: FolderOpen },
  { id: "edo", label: "EDO y circuitos", icon: BookOpen },
];

interface TabNavProps {
  active: AppTab;
  onChange: (tab: AppTab) => void;
}

export function TabNav({ active, onChange }: TabNavProps) {
  const navRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const [tabRects, setTabRects] = useState<Record<AppTab, { left: number; width: number }>>(
    {} as Record<AppTab, { left: number; width: number }>
  );

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const buttons = nav.querySelectorAll<HTMLButtonElement>("[data-tab]");
    const rects = {} as Record<AppTab, { left: number; width: number }>;
    buttons.forEach((btn) => {
      const id = btn.dataset.tab as AppTab;
      rects[id] = { left: btn.offsetLeft, width: btn.offsetWidth };
    });
    setTabRects(rects);
  }, [active]);

  useGSAP(
    () => {
      const r = tabRects[active];
      if (!r || !indicatorRef.current) return;
      gsap.to(indicatorRef.current, {
        x: r.left,
        width: r.width,
        duration: 0.35,
        ease: "power3.out",
      });
    },
    { dependencies: [active, tabRects], scope: navRef }
  );

  return (
    <nav
      ref={navRef}
      className="relative mb-2 flex gap-1 overflow-x-auto rounded-xl border border-white/10 bg-white/[0.03] p-1 snap-x snap-mandatory backdrop-blur-sm"
    >
      <div
        ref={indicatorRef}
        className="pointer-events-none absolute top-1 bottom-1 rounded-lg bg-amber-500/15 ring-1 ring-amber-500/30"
        style={{ width: 0, left: 0 }}
      />
      {TABS.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          type="button"
          data-tab={id}
          onClick={() => onChange(id)}
          className={cn(
            "btn-focus-ring relative z-10 flex shrink-0 snap-start items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors",
            active === id
              ? "text-amber-100"
              : "text-slate-400 hover:text-slate-200"
          )}
        >
          <Icon className="h-4 w-4" />
          {label}
        </button>
      ))}
    </nav>
  );
}
