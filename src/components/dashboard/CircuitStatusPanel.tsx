"use client";

import type { SimulationResult } from "@/types/rlc";
import { dampingRegimeLabel } from "@/lib/rlc/classification";
import { DashboardStatusDot } from "./DashboardStatusDot";

interface CircuitStatusPanelProps {
  result: SimulationResult | null;
  isLoading: boolean;
  error: string | null;
}

export function CircuitStatusPanel({ result, isLoading, error }: CircuitStatusPanelProps) {
  const status = error ? "error" : isLoading ? "loading" : result?.impedance.isResonant ? "resonant" : "ready";
  const statusLabel = error
    ? "Error en simulación"
    : isLoading
      ? "Simulando…"
      : result?.impedance.isResonant
        ? "Resonancia activa"
        : result
          ? "Circuito calculado"
          : "Listo para simular";

  return (
    <div className="metric-tile mt-auto rounded-xl p-4">
      <div className="mb-3 flex items-center gap-2">
        <DashboardStatusDot status={status} />
        <span className="text-xs font-semibold text-[var(--color-text-secondary)]">
          {statusLabel}
        </span>
      </div>
      {result && !error ? (
        <dl className="space-y-1.5 font-mono text-xs text-[var(--color-text-muted)]">
          <div className="flex justify-between gap-2">
            <dt>ω</dt>
            <dd className="font-medium text-amber-700">{result.params.omega.toFixed(2)} rad/s</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt>f</dt>
            <dd className="text-[var(--color-text-primary)]">
              {(result.params.omega / (2 * Math.PI)).toFixed(2)} Hz
            </dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt>ζ</dt>
            <dd className="text-[var(--color-text-primary)]">{result.impedance.zeta.toFixed(4)}</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt>|Z|</dt>
            <dd className="font-medium text-orange-600">{result.impedance.Z.toFixed(4)} Ω</dd>
          </div>
          <div className="border-t border-[var(--color-border-subtle)] pt-1.5 text-[0.65rem]">
            {dampingRegimeLabel(result.impedance.dampingRegime)}
          </div>
        </dl>
      ) : (
        <p className="text-xs leading-relaxed text-[var(--color-text-muted)]">
          {error
            ? "Revisa los parámetros e intenta de nuevo."
            : "Configura R, L, C y ω, luego pulsa Simular circuito."}
        </p>
      )}
    </div>
  );
}
