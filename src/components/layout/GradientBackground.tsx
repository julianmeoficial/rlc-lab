"use client";

import type { CSSProperties } from "react";
import { GrainGradient } from "@paper-design/shaders-react";

export interface GradientBackgroundProps {
  className?: string;
  style?: CSSProperties;
  colorBack?: string;
  softness?: number;
  intensity?: number;
  noise?: number;
  shape?: "corners" | "wave" | "dots" | "truchet" | "ripple" | "blob" | "sphere";
  offsetX?: number;
  offsetY?: number;
  scale?: number;
  rotation?: number;
  speed?: number;
  colors?: string[];
  overlayColor?: string;
}

export function GradientBackground({
  className = "",
  style,
  colorBack = "hsl(222, 47%, 4%)",
  softness = 0.76,
  intensity = 0.45,
  noise = 0,
  shape = "corners",
  offsetX = 0,
  offsetY = 0,
  scale = 1,
  rotation = 0,
  speed = 1,
  colors = ["hsl(187, 85%, 55%)", "hsl(199, 90%, 65%)", "hsl(210, 100%, 45%)"],
  overlayColor = "rgba(2, 6, 23, 0.55)",
}: GradientBackgroundProps) {
  return (
    <div className={`absolute inset-0 -z-10 ${className}`} style={style} aria-hidden>
      <GrainGradient
        style={{ height: "100%", width: "100%" }}
        colorBack={colorBack}
        softness={softness}
        intensity={intensity}
        noise={noise}
        shape={shape}
        offsetX={offsetX}
        offsetY={offsetY}
        scale={scale}
        rotation={rotation}
        speed={speed}
        colors={colors}
      />
      <div className="absolute inset-0" style={{ background: overlayColor }} />
    </div>
  );
}
