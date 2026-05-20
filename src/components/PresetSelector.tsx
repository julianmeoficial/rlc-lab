"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { Radio, AudioLines, Factory, Car, Smartphone } from "lucide-react";
import { REAL_CASE_PRESETS } from "@/lib/rlc/presets";
import type { CircuitParams } from "@/types/rlc";
import { InfoCard } from "@/components/ui/InfoCard";
import { registerGsap, presetListStagger } from "@/lib/animations/gsap";
import { cn } from "@/lib/utils/cn";

registerGsap();

const PRESET_ICONS = {
  "am-radio-tuner": Radio,
  "audio-bandpass-filter": AudioLines,
  "power-factor-correction": Factory,
  "automotive-ignition": Car,
  "wireless-charging": Smartphone,
} as const;

interface PresetSelectorProps {
  mode?: "simulate" | "select";
  variant?: "grid" | "list";
  hideTitle?: boolean;
  onSelect: (presetId: string, params: CircuitParams) => void;
  activePresetId?: string;
}

export function PresetSelector({
  mode = "simulate",
  variant = "list",
  hideTitle = false,
  onSelect,
  activePresetId,
}: PresetSelectorProps) {
  const listRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      presetListStagger(listRef.current);
    },
    { scope: listRef, dependencies: [activePresetId], revertOnUpdate: true }
  );

  const title =
    mode === "select" ? "Selecciona un caso" : "Casos de aplicación real";

  return (
    <div className="space-y-3">
      {!hideTitle && <h3 className="section-label">{title}</h3>}
      <div
        ref={listRef}
        className={cn(
          variant === "list"
            ? "preset-list-group"
            : "grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
        )}
      >
        {REAL_CASE_PRESETS.map((preset) => {
          const Icon = PRESET_ICONS[preset.id as keyof typeof PRESET_ICONS];
          const isActive = activePresetId === preset.id;
          return (
            <InfoCard
              key={preset.id}
              className={cn(
                "preset-list-item",
                isActive && "preset-list-item--active"
              )}
              variant={variant === "list" ? "compact" : "default"}
              title={preset.name}
              subtitle={preset.phenomenon}
              icon={Icon}
              active={isActive}
              onClick={() => onSelect(preset.id, preset.params)}
            />
          );
        })}
      </div>
    </div>
  );
}
