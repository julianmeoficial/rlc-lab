"use client";

import type { SimulationResult } from "@/types/rlc";
import { DashboardCard } from "./DashboardCard";
import { DashboardMetric } from "./DashboardMetric";
import { Skeleton } from "@/components/ui/Skeleton";

interface QuickMetricsCardProps {
  result: SimulationResult | null;
  isLoading: boolean;
}

export function QuickMetricsCard({ result, isLoading }: QuickMetricsCardProps) {
  return (
    <DashboardCard title="Métricas rápidas" colSpan={3} compact fitContent>
      {isLoading && !result ? (
        <div className="grid grid-cols-2 gap-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="metric-tile min-h-[64px]" />
          ))}
        </div>
      ) : result ? (
        <div className="grid grid-cols-2 gap-3">
          <DashboardMetric
            value={result.impedance.zeta.toFixed(3)}
            label="Factor ζ"
            highlight="amber"
            className="metric-tile p-3.5"
          />
          <DashboardMetric
            value={result.impedance.omega0.toFixed(1)}
            label="ω₀ rad/s"
            highlight="default"
            className="metric-tile p-3.5"
          />
          <DashboardMetric
            value={`${result.impedance.Z.toFixed(3)}`}
            label="|Z| Ω"
            highlight="orange"
            className="metric-tile p-3.5"
          />
          <DashboardMetric
            value={`${((result.impedance.phi * 180) / Math.PI).toFixed(1)}°`}
            label="Desfase φ"
            highlight="amber"
            className="metric-tile p-3.5"
          />
        </div>
      ) : (
        <p className="py-8 text-center text-sm text-[var(--color-text-muted)]">
          Ejecuta una simulación para ver ζ, ω₀, |Z| y φ.
        </p>
      )}
    </DashboardCard>
  );
}
