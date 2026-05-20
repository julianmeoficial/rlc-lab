/**
 * Módulo de análisis de impedancia del circuito RLC en AC.
 * Calcula Z(ω), φ(ω), ω₀, ζ, α y determina el régimen de amortiguamiento.
 */

import type {
    CircuitParams,
    ImpedanceAnalysis,
    ImpedanceCurvePoint,
    DampingRegime,
  } from "@/types/rlc";
  
  /** Tolerancia relativa para detectar la condición de resonancia (1%) */
  const RESONANCE_TOLERANCE = 0.01;
  
  /**
   * Calcula el análisis completo de impedancia para los parámetros dados.
   *
   * @param params - Parámetros físicos del circuito
   * @returns Objeto ImpedanceAnalysis con todos los valores derivados
   */
  export function computeImpedance(params: CircuitParams): ImpedanceAnalysis {
    const { R, L, C, V0, omega } = params;
  
    const XL = omega * L;
    const XC = 1 / (omega * C);
    const Z = Math.sqrt(R ** 2 + (XL - XC) ** 2);
    const phi = Math.atan2(XL - XC, R);
  
    const omega0 = 1 / Math.sqrt(L * C);
    const alpha = R / (2 * L);
    const zeta = alpha / omega0;
  
    const dampingRegime = classifyDamping(alpha, omega0);
    const isResonant = Math.abs(omega - omega0) / omega0 < RESONANCE_TOLERANCE;
    const I0 = V0 / Z;
  
    return { Z, XL, XC, phi, omega0, alpha, zeta, dampingRegime, isResonant, I0 };
  }
  
  /**
   * Clasifica el régimen de amortiguamiento del circuito.
   *
   * @param alpha  - Coeficiente de amortiguamiento α = R/(2L)
   * @param omega0 - Frecuencia natural ω₀ = 1/√(LC)
   * @returns DampingRegime según el discriminante Δ = α² - ω₀²
   */
  export function classifyDamping(
    alpha: number,
    omega0: number
  ): DampingRegime {
    const delta = alpha ** 2 - omega0 ** 2;
    const tolerance = 1e-9;
  
    if (Math.abs(delta) < tolerance) return "critically_damped";
    if (delta > 0) return "overdamped";
    return "underdamped";
  }
  
  /**
   * Genera la curva de impedancia |Z|(ω) para un rango de frecuencias.
   * Centrada en ω₀ con un factor de rango configurable.
   *
   * @param params      - Parámetros físicos del circuito
   * @param points      - Número de puntos en la curva (default: 300)
   * @param rangefactor - Factor multiplicador del rango alrededor de ω₀ (default: 5)
   * @returns Arreglo de puntos {omega, Z, phi}
   */
  export function buildImpedanceCurve(
    params: CircuitParams,
    points = 300,
    rangeFactor = 5
  ): ImpedanceCurvePoint[] {
    const { R, L, C } = params;
    const omega0 = 1 / Math.sqrt(L * C);
    const omegaMin = omega0 / rangeFactor;
    const omegaMax = omega0 * rangeFactor;
    const step = (omegaMax - omegaMin) / points;
    const curve: ImpedanceCurvePoint[] = [];
  
    for (let w = omegaMin; w <= omegaMax; w += step) {
      const XL = w * L;
      const XC = 1 / (w * C);
      const Z = Math.sqrt(R ** 2 + (XL - XC) ** 2);
      const phi = Math.atan2(XL - XC, R);
      curve.push({ omega: w, Z, phi });
    }
  
    return curve;
  }
  
  /**
   * Calcula el desfase voltaje-corriente en grados (para display en UI).
   */
  export function computePhaseShiftDegrees(phi: number): number {
    return (phi * 180) / Math.PI;
  }