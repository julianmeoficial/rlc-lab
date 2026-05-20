"use client";

import { GradientBackground, type GradientBackgroundProps } from "./GradientBackground";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { landingColorBack, landingGradientColors } from "@/lib/design/design-tokens";

const PRESETS: Record<"landing" | "app", Partial<GradientBackgroundProps>> = {
  landing: {
    intensity: 0.35,
    speed: 0.8,
    softness: 0.9,
    overlayColor: "rgba(250, 248, 245, 0.55)",
    colors: landingGradientColors,
    colorBack: landingColorBack,
  },
  app: {
    intensity: 0.12,
    speed: 0.2,
    softness: 0.95,
    overlayColor: "rgba(250, 248, 245, 0.88)",
    colors: landingGradientColors,
    colorBack: landingColorBack,
  },
};

interface AppBackgroundProps {
  variant: "landing" | "app";
  className?: string;
}

export function AppBackground({ variant, className }: AppBackgroundProps) {
  const preset = PRESETS[variant];
  const reduced = usePrefersReducedMotion();

  return (
    <GradientBackground
      className={className}
      {...preset}
      speed={reduced ? 0 : preset.speed}
    />
  );
}
