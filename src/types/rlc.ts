/**
 * Dominio de tipos para el simulador RLC en AC.
 * Todos los valores físicos se expresan en unidades del SI.
 */

/** Parámetros físicos del circuito RLC serie */
export interface CircuitParams {
  /** Resistencia en Ohmios (Ω) — debe ser > 0 */
  R: number;
  /** Inductancia en Henrios (H) — debe ser > 0 */
  L: number;
  /** Capacitancia en Faradios (F) — debe ser > 0 */
  C: number;
  /** Amplitud de la fuente de voltaje en Voltios (V) — debe ser > 0 */
  V0: number;
  /** Frecuencia angular en rad/s — debe ser > 0 */
  omega: number;
}

/** Régimen de amortiguamiento del sistema */
export type DampingRegime = "overdamped" | "critically_damped" | "underdamped";

/** Clasificación pedagógica de la ecuación diferencial */
export interface OdeClassification {
  order: number;
  linearity: "linear";
  homogeneity: "non_homogeneous";
  coefficients: "constant";
  forcingType: "sinusoidal";
  discriminant: number;
  dampingRegime: DampingRegime;
  tags: string[];
  standardFormLatex: string;
  generalSolutionStructureLatex: string;
}

/** Resultado del análisis de impedancia */
export interface ImpedanceAnalysis {
  Z: number;
  XL: number;
  XC: number;
  phi: number;
  omega0: number;
  alpha: number;
  zeta: number;
  dampingRegime: DampingRegime;
  isResonant: boolean;
  I0: number;
}

/** Un punto de la solución temporal [t, i(t)] */
export interface TimePoint {
  t: number;
  i: number;
}

/** Punto de la curva de impedancia en función de frecuencia */
export interface ImpedanceCurvePoint {
  omega: number;
  Z: number;
  phi: number;
}

/** Resultado completo de la simulación */
export interface SimulationResult {
  params: CircuitParams;
  impedance: ImpedanceAnalysis;
  timeSeries: TimePoint[];
  impedanceCurve: ImpedanceCurvePoint[];
  equationLatex: string;
  solutionLatex: string;
  odeClassification: OdeClassification;
  homogeneousLatex: string;
  completeSolutionLatex: string;
  deductionStepsLatex: string[];
}

/** Insight por dominio de ingeniería para un preset */
export interface PresetDomainInsight {
  field: string;
  relevance: string;
}

/** Preset de un caso de aplicación real */
export interface RealCasePreset {
  id: string;
  name: string;
  description: string;
  phenomenon: string;
  params: CircuitParams;
  contextExplanation: string;
  deductionSummary: string;
  domainInsights: PresetDomainInsight[];
  softwareConnection: string;
  edoTakeaway: string;
}

/** Body del request POST /api/simulate */
export interface SimulateRequest {
  params: CircuitParams;
}

/** Response del endpoint POST /api/simulate */
export interface SimulateResponse {
  success: boolean;
  data?: SimulationResult;
  error?: string;
}

/** Pestañas principales de la aplicación */
export type AppTab = "simulator" | "cases" | "edo";
