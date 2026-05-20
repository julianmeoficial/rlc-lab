"use client";

import { useRef, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils/cn";
import {
  gsap,
  prefersReducedMotion,
  refreshLandingScroll,
  registerGsap,
  setupLandingPreviewMotion,
} from "@/lib/animations/gsap";

registerGsap();

interface ContainerScrollProps {
  titleComponent: ReactNode;
  children: ReactNode;
}

export function ContainerScroll({ titleComponent, children }: ContainerScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollLayerRef = useRef<HTMLDivElement>(null);
  const tiltLayerRef = useRef<HTMLDivElement>(null);
  const shineRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      const scrollLayer = scrollLayerRef.current;
      const tiltLayer = tiltLayerRef.current;
      const shine = shineRef.current;
      if (!container || !scrollLayer || !tiltLayer) return;

      if (prefersReducedMotion()) {
        gsap.set(scrollLayer, { rotateX: 0, scale: 1, y: 0, z: 0 });
        gsap.set(tiltLayer, { rotateX: 0, rotateY: 0 });
        return;
      }

      const cleanup = setupLandingPreviewMotion(container, scrollLayer, tiltLayer, shine);

      const refresh = () => refreshLandingScroll();
      window.addEventListener("load", refresh);
      const t = window.setTimeout(refresh, 200);

      return () => {
        window.clearTimeout(t);
        window.removeEventListener("load", refresh);
        cleanup?.();
      };
    },
    { scope: containerRef, dependencies: [] }
  );

  return (
    <div
      ref={containerRef}
      className="relative flex h-[80rem] flex-col items-center justify-center p-2 md:p-16"
    >
      <div className="relative w-full py-10 md:py-28" style={{ perspective: "1600px" }}>
        <div className="mx-auto max-w-5xl text-center">{titleComponent}</div>

        <div
          ref={scrollLayerRef}
          className={cn(
            "preview-card-scroll mx-auto mt-8 max-w-5xl touch-pan-y will-change-transform md:mt-12",
            "cursor-grab active:cursor-grabbing"
          )}
          style={{ transformStyle: "preserve-3d" }}
        >
          <div
            ref={tiltLayerRef}
            className="preview-card-tilt relative will-change-transform"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div
              ref={shineRef}
              className="pointer-events-none absolute inset-0 z-10 rounded-2xl opacity-0"
              style={{
                background:
                  "radial-gradient(circle at 50% 50%, rgba(255,255,255,0.45) 0%, rgba(251,191,36,0.12) 35%, transparent 65%)",
                mixBlendMode: "soft-light",
              }}
              aria-hidden
            />
            <div
              className={cn(
                "preview-card-frame relative overflow-hidden rounded-2xl border border-[var(--color-border-subtle)] bg-[var(--color-surface)] p-2 md:p-3",
                "preview-card-frame-inner shadow-[0_20px_60px_rgba(28,25,23,0.14)] ring-1 ring-amber-200/50"
              )}
            >
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

