"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useGSAP } from "@gsap/react";
import { registerGsap, heroEntrance, pageExitToApp } from "@/lib/animations/gsap";
import { useLandingAudio } from "@/hooks/useLandingAudio";
import { AppBackground } from "@/components/layout/AppBackground";
import { MouseGlow } from "@/components/layout/MouseGlow";
import AnimatedChips from "@/components/landing/AnimatedChips";
import { LandingHero } from "@/components/landing/LandingHero";
import { LandingPreview } from "@/components/landing/LandingPreview";
import { StartButton } from "@/components/landing/StartButton";
import { AudioToggle } from "@/components/landing/AudioToggle";

registerGsap();

export function LandingView() {
  const router = useRouter();
  const scopeRef = useRef<HTMLDivElement>(null);
  const [exiting, setExiting] = useState(false);
  const gestureHandled = useRef(false);
  const {
    muted,
    hydrated,
    unlocked,
    toggleMute,
    playHover,
    playClick,
    playTransition,
    startAmbient,
    stopAmbient,
  } = useLandingAudio();

  useGSAP(
    () => {
      heroEntrance(scopeRef.current);
    },
    { scope: scopeRef }
  );

  useEffect(() => {
    if (!hydrated) return;
    const onPointerDown = () => {
      if (gestureHandled.current || muted) return;
      gestureHandled.current = true;
      void startAmbient();
    };
    const el = scopeRef.current;
    if (!el) return;
    el.addEventListener("pointerdown", onPointerDown, { once: true });
    return () => el.removeEventListener("pointerdown", onPointerDown);
  }, [hydrated, muted, startAmbient]);

  async function handleStart() {
    if (exiting) return;
    setExiting(true);
    stopAmbient();
    await playTransition();
    pageExitToApp(scopeRef.current, () => router.push("/app"));
  }

  return (
    <div ref={scopeRef} className="relative min-h-screen overflow-x-hidden">
      <AppBackground variant="landing" />
      <AnimatedChips count={14} seed={123} />
      <MouseGlow />

      <div className="relative z-10">
        <header className="flex items-center justify-between gap-4 px-4 py-6 sm:px-8">
          <div className="flex items-center gap-2.5">
            <span
              data-hero-item
              className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight text-stone-900"
            >
              RLC LAB
            </span>
            <span
              data-hero-item
              className="rounded-full border border-amber-200/80 bg-amber-50 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-amber-800"
            >
              v1.0.2
            </span>
          </div>
          <AudioToggle muted={muted} onToggle={toggleMute} />
        </header>

        <section className="px-4 pb-8 pt-4 sm:px-8 sm:pt-12">
          <LandingHero />
          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
            <StartButton
              disabled={exiting}
              onHover={() => void playHover()}
              onClick={() => {
                void playClick();
                void handleStart();
              }}
            />
            {hydrated && muted && (
              <p
                data-hero-item
                className="max-w-xs text-center text-xs text-[var(--color-text-muted)] sm:text-left"
                aria-live="polite"
              >
                Activa el sonido para la experiencia completa
              </p>
            )}
            {hydrated && !muted && !unlocked && (
              <p
                data-hero-item
                className="max-w-xs text-center text-xs text-[var(--color-text-muted)] sm:text-left"
              >
                Haz clic en la página para iniciar el audio ambiente
              </p>
            )}
          </div>
        </section>

        <LandingPreview />

        <footer className="px-4 py-12 text-center text-xs text-[var(--color-text-muted)]">
          Ingeniería de Software · Ecuaciones Diferenciales · UDEC
        </footer>
      </div>
    </div>
  );
}
