"use client";

import type { ImpedanceAnalysis } from "@/types/rlc";
import { dampingRegimeLabel } from "@/lib/rlc/classification";
import { Tooltip } from "@/components/ui/Tooltip";
import { typeCaption } from "@/lib/design/typography";

interface AnalysisPanelProps {
  impedance: ImpedanceAnalysis;
  frequencyHz?: number;
}

export function AnalysisPanel({ impedance, frequencyHz }: AnalysisPanelProps) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <AnalysisMetric
          label="α (amortiguamiento)"
          value={impedance.alpha.toExponential(3)}
          unit="s⁻¹"
        />
        <AnalysisMetric
          label="ω₀ (natural)"
          value={impedance.omega0.toExponential(3)}
          unit="rad/s"
        />
        <AnalysisMetric
          label="ζ (factor)"
          value={impedance.zeta.toFixed(4)}
          unit=""
          highlight={
            impedance.zeta < 1
              ? "green"
              : Math.abs(impedance.zeta - 1) < 1e-6
                ? "yellow"
                : "orange"
          }
        />
        <AnalysisMetric label="XL" value={impedance.XL.toFixed(4)} unit="Ω" />
        <AnalysisMetric label="XC" value={impedance.XC.toFixed(4)} unit="Ω" />
        <AnalysisMetric label="I₀" value={impedance.I0.toFixed(6)} unit="A" />
        {frequencyHz !== undefined && (
          <AnalysisMetric label="f" value={frequencyHz.toFixed(2)} unit="Hz" />
        )}
      </div>

      <p className={typeCaption}>{dampingRegimeLabel(impedance.dampingRegime)}</p>

      {impedance.isResonant && (
        <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <span>
            <span className="font-semibold">Resonancia activa:</span> ω ≈ ω₀. Impedancia mínima
            (Z ≈ R), corriente máxima I₀ = V₀/R.
          </span>
          <Tooltip content="En resonancia serie, XL = XC y el voltaje se reparte principalmente en R." />
        </div>
      )}
    </div>
  );
}

function AnalysisMetric({
  label,
  value,
  unit,
  highlight,
}: {
  label: string;
  value: string;
  unit: string;
  highlight?: "green" | "yellow" | "orange";
}) {
  const colors = {
    green: "text-lime-700",
    yellow: "text-amber-700",
    orange: "text-orange-700",
  };

  return (
    <div className="metric-tile p-3">
      <div className="text-xs text-[var(--color-text-muted)]">{label}</div>
      <div
        className={`mt-0.5 font-mono text-sm font-semibold ${
          highlight ? colors[highlight] : "text-[var(--color-text-primary)]"
        }`}
      >
        {value}{" "}
        {unit && (
          <span className="text-xs font-normal text-[var(--color-text-muted)]">{unit}</span>
        )}
      </div>
    </div>
  );
}
