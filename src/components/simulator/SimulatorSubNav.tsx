"use client";

import { cn } from "@/lib/utils/cn";

const SECTIONS = [
  { id: "equations", label: "Ecuaciones" },
  { id: "charts", label: "Gráficas" },
  { id: "analysis", label: "Análisis" },
] as const;

interface SimulatorSubNavProps {
  className?: string;
}

export function SimulatorSubNav({ className }: SimulatorSubNavProps) {
  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <nav
      className={cn(
        "sticky top-0 z-30 -mx-4 flex gap-2 overflow-x-auto border-b border-slate-800 bg-slate-950/90 px-4 py-2 backdrop-blur-md xl:hidden",
        className
      )}
    >
      {SECTIONS.map(({ id, label }) => (
        <button
          key={id}
          type="button"
          onClick={() => scrollTo(id)}
          className="btn-focus-ring shrink-0 rounded-full border border-slate-700 bg-slate-800/80 px-3 py-1 text-xs font-medium text-slate-300 hover:border-amber-500/50 hover:text-amber-300"
        >
          {label}
        </button>
      ))}
    </nav>
  );
}
