"use client";

import { Gauge } from "lucide-react";
import { typeCaption } from "@/lib/design/typography";

interface OmegaSliderProps {
  omega: number;
  omega0: number;
  disabled?: boolean;
  onChange: (omega: number) => void;
}

export function OmegaSlider({ omega, omega0, disabled, onChange }: OmegaSliderProps) {
  const min = Math.max(omega0 / 10, 1);
  const max = omega0 * 10;
  const fHz = omega / (2 * Math.PI);

  return (
    <div className="space-y-3">
      <label
        htmlFor="omega-slider"
        className="flex items-center gap-2 font-mono text-xs text-[var(--color-text-secondary)]"
      >
        <Gauge className="h-4 w-4 text-amber-600" aria-hidden />
        ω = {omega.toFixed(2)} rad/s · f = {fHz.toFixed(2)} Hz
      </label>
      <input
        id="omega-slider"
        type="range"
        min={min}
        max={max}
        step={(max - min) / 500}
        value={omega}
        disabled={disabled}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="h-2 w-full accent-amber-600"
      />
      <p className={typeCaption}>
        Arrastra para actualizar |Z|(ω) y la simulación (debounce 300 ms). ω₀ ≈{" "}
        {omega0.toFixed(2)} rad/s
      </p>
    </div>
  );
}
