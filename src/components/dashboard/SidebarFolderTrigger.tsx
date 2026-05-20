"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, registerGsap, sidebarFolderOpen } from "@/lib/animations/gsap";
import { cn } from "@/lib/utils/cn";

registerGsap();

interface SidebarFolderTriggerProps {
  active: boolean;
  onNavigate: () => void;
}

export function SidebarFolderTrigger({ active, onNavigate }: SidebarFolderTriggerProps) {
  const rootRef = useRef<HTMLButtonElement>(null);
  const layerRefs = useRef<HTMLDivElement[]>([]);

  useGSAP(
    () => {
      const root = rootRef.current;
      if (!root) return;
      const onEnter = () => {
        gsap.to(root, { rotateX: -6, duration: 0.25, ease: "power2.out" });
      };
      const onLeave = () => {
        gsap.to(root, { rotateX: 0, duration: 0.25, ease: "power2.out" });
      };
      root.addEventListener("mouseenter", onEnter);
      root.addEventListener("mouseleave", onLeave);
      return () => {
        root.removeEventListener("mouseenter", onEnter);
        root.removeEventListener("mouseleave", onLeave);
      };
    },
    { scope: rootRef }
  );

  function handleClick() {
    const layers = layerRefs.current.filter(Boolean);
    sidebarFolderOpen(layers, onNavigate);
    if (layers.length === 0) onNavigate();
  }

  return (
    <button
      ref={rootRef}
      type="button"
      onClick={handleClick}
      className={cn(
        "btn-focus-ring mb-3 flex w-full flex-col items-center gap-1 rounded-xl border px-3 py-2.5 transition-colors",
        active
          ? "border-amber-300/80 bg-[var(--color-accent-muted)]"
          : "border-[var(--color-border-subtle)] bg-[var(--color-surface-muted)] hover:bg-stone-100"
      )}
      aria-label="Abrir casos reales"
    >
      <div className="file relative h-8 w-11 [perspective:800px]" style={{ transformStyle: "preserve-3d" }}>
        <div
          className="absolute inset-0 origin-top rounded-md rounded-tl-none bg-amber-500 shadow-sm after:absolute after:bottom-[99%] after:left-0 after:h-1.5 after:w-9 after:rounded-t-sm after:bg-amber-500"
          aria-hidden
        />
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            ref={(el) => {
              if (el) layerRefs.current[i] = el;
            }}
            className="work-layer absolute inset-0.5 origin-bottom rounded-md bg-stone-300"
            style={{ transform: `rotateX(${-10 - i * 6}deg)` }}
            aria-hidden
          />
        ))}
        <div
          ref={(el) => {
            if (el) layerRefs.current[3] = el;
          }}
          className="absolute bottom-0 h-7 w-full rounded-md rounded-tr-none bg-gradient-to-t from-amber-500 to-amber-400"
          style={{ transform: "rotateX(-28deg)" }}
          aria-hidden
        />
      </div>
      <span className="text-[11px] font-medium text-[var(--color-text-muted)]">Casos reales</span>
    </button>
  );
}
