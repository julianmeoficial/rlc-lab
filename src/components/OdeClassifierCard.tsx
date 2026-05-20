"use client";

import type { OdeClassification } from "@/types/rlc";
import { dampingRegimeLabel } from "@/lib/rlc/classification";
import { MathBlock } from "@/components/MathBlock";
import { typeCaption } from "@/lib/design/typography";

interface OdeClassifierCardProps {
  classification: OdeClassification;
}

const ROWS: { key: keyof OdeClassification; label: string }[] = [
  { key: "order", label: "Orden" },
  { key: "linearity", label: "Linealidad" },
  { key: "homogeneity", label: "Homogeneidad" },
  { key: "coefficients", label: "Coeficientes" },
  { key: "forcingType", label: "Forzante" },
];

const VALUE_LABELS: Record<string, string> = {
  linear: "Lineal",
  non_homogeneous: "No homogénea",
  constant: "Constantes",
  sinusoidal: "Sinusoidal periódico",
};

export function OdeClassifierCard({ classification }: OdeClassifierCardProps) {
  return (
    <section className="space-y-4 border-b border-[var(--color-border-subtle)] pb-6">
      <h3 className="dashboard-card-label">Clasificación de la EDO</h3>

      <div className="flex flex-wrap gap-2">
        {classification.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-900"
          >
            {tag}
          </span>
        ))}
      </div>

      <table className="w-full text-sm">
        <tbody>
          {ROWS.map(({ key, label }) => (
            <tr key={key} className="border-b border-[var(--color-border-subtle)]">
              <td className="py-2.5 pr-4 text-[var(--color-text-muted)]">{label}</td>
              <td className="py-2.5 font-medium text-[var(--color-text-primary)]">
                {key === "order"
                  ? `${classification.order}.º orden`
                  : VALUE_LABELS[String(classification[key])] ??
                    String(classification[key])}
              </td>
            </tr>
          ))}
          <tr className="border-b border-[var(--color-border-subtle)]">
            <td className="py-2.5 pr-4 text-[var(--color-text-muted)]">Discriminante Δ</td>
            <td className="py-2.5 font-mono text-[var(--color-text-primary)]">
              {classification.discriminant.toExponential(3)} —{" "}
              {dampingRegimeLabel(classification.dampingRegime)}
            </td>
          </tr>
          <tr>
            <td className="py-2.5 pr-4 text-[var(--color-text-muted)]">Estructura general</td>
            <td className="py-2.5 font-mono text-amber-800">
              {classification.generalSolutionStructureLatex}
            </td>
          </tr>
        </tbody>
      </table>

      <div>
        <p className={`mb-2 ${typeCaption}`}>Forma estándar (parámetros α, ω₀)</p>
        <MathBlock math={classification.standardFormLatex} />
      </div>
    </section>
  );
}
