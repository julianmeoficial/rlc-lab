"use client";

import { useMemo } from "react";

type Chip = {
  id: number;
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
  gradient: string;
  opacity: number;
  blur: number;
};

export type AnimatedChipsProps = {
  count?: number;
  seed?: number;
  palette?: string[];
  className?: string;
};

function rand(seed: number) {
  let t = seed + 0x6d2b79f5;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967295;
  };
}

const DEFAULT_PALETTE = [
  "linear-gradient(90deg, hsl(38,92%,55%), hsl(45,96%,62%))",
  "linear-gradient(90deg, hsl(25,95%,48%), hsl(45,96%,62%))",
  "linear-gradient(90deg, hsl(32,85%,42%), hsl(38,90%,50%))",
  "linear-gradient(90deg, hsl(48,100%,68%), hsl(38,92%,55%))",
  "linear-gradient(90deg, hsl(28,90%,52%), hsl(38,85%,45%))",
];

export default function AnimatedChips({
  count = 12,
  seed = 42,
  palette,
  className = "",
}: AnimatedChipsProps) {
  const gradients = palette ?? DEFAULT_PALETTE;

  const chips: Chip[] = useMemo(() => {
    const rng = rand(seed);
    return new Array(count).fill(0).map((_, i) => {
      const left = `${Math.floor(rng() * 120) - 10}%`;
      const top = `${Math.floor(rng() * 120) - 10}%`;
      const size = Math.floor(40 + rng() * 160);
      const duration = +(6 + rng() * 12).toFixed(2);
      const delay = +(rng() * 6).toFixed(2);
      const gradient = gradients[i % gradients.length];
      const opacity = +(0.35 + rng() * 0.45).toFixed(2);
      const blur = Math.floor(6 + rng() * 18);
      return { id: i, left, top, size, duration, delay, gradient, opacity, blur };
    });
  }, [count, gradients, seed]);

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {chips.map((c) => (
        <div
          key={c.id}
          className="animate-chip-floating chip-gradient absolute rounded-full"
          style={{
            left: c.left,
            top: c.top,
            width: c.size,
            height: c.size,
            background: c.gradient,
            opacity: c.opacity,
            filter: `blur(${c.blur}px)`,
            zIndex: 0,
            ["--chip-duration" as string]: `${c.duration}s`,
            ["--chip-shimmer-duration" as string]: `${Math.max(4, c.duration / 1.2)}s`,
            animationDelay: `${c.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
