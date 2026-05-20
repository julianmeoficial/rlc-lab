/**
 * Clasificación pedagógica de la EDO del circuito RLC en AC.
 */

import type { DampingRegime, ImpedanceAnalysis, OdeClassification } from "@/types/rlc";
import { buildStandardFormLatex } from "@/lib/rlc/equations";

export function classifyOde(impedance: ImpedanceAnalysis): OdeClassification {
  const { alpha, omega0, dampingRegime } = impedance;
  const discriminant = alpha ** 2 - omega0 ** 2;

  return {
    order: 2,
    linearity: "linear",
    homogeneity: "non_homogeneous",
    coefficients: "constant",
    forcingType: "sinusoidal",
    discriminant,
    dampingRegime,
    tags: [
      "2.º orden",
      "Lineal",
      "No homogénea",
      "Coeficientes constantes",
      "Forzante sinusoidal",
    ],
    standardFormLatex: buildStandardFormLatex(alpha, omega0),
    generalSolutionStructureLatex: "i(t) = i_h(t) + i_p(t)",
  };
}

export function dampingRegimeLabel(regime: DampingRegime): string {
  const labels: Record<DampingRegime, string> = {
    underdamped: "Subamortiguado (Δ < 0)",
    critically_damped: "Críticamente amortiguado (Δ = 0)",
    overdamped: "Sobreamortiguado (Δ > 0)",
  };
  return labels[regime];
}
