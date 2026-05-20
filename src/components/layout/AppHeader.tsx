"use client";

import { useRef } from "react";
import { Activity } from "lucide-react";
import { useGSAP } from "@gsap/react";
import { registerGsap, fadeInUp } from "@/lib/animations/gsap";

registerGsap();

export function AppHeader() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      fadeInUp(ref.current);
    },
    { scope: ref }
  );

  return (
    <header ref={ref} className="mb-4 space-y-1">
      <div className="flex flex-wrap items-center gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-400">
          <Activity className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <h1 className="text-lg font-bold tracking-tight text-slate-100 sm:text-xl">
            Circuito RLC en corriente alterna
          </h1>
          <p className="text-xs text-slate-500 sm:text-sm">
            Ecuaciones Diferenciales · UDEC · Ingeniería de Software
          </p>
        </div>
      </div>
    </header>
  );
}
