/**
 * Solver numérico de la EDO del circuito RLC en AC.
 * Implementa Runge-Kutta de 4to orden (RK4) con estado de vector [i, di/dt].
 *
 * La EDO a resolver es:
 *   i'' = -(R/L)·i' - (1/LC)·i - (V₀·ω/L)·sin(ωt)
 */

import type { CircuitParams, TimePoint } from "@/types/rlc";

/** Estado del sistema: [corriente i(t), derivada i'(t)] */
type State = [number, number];

/**
 * Genera la función de la derivada del estado del sistema.
 *
 * @param params - Parámetros físicos del circuito
 * @returns Función f(t, state) → dState/dt
 */
function buildDerivative(
  params: CircuitParams
): (t: number, state: State) => State {
  const { R, L, C, V0, omega } = params;
  const rOverL = R / L;
  const oneOverLC = 1 / (L * C);
  const forcing = (V0 * omega) / L;

  return (t: number, [i, di]: State): State => {
    const d2i = -rOverL * di - oneOverLC * i - forcing * Math.sin(omega * t);
    return [di, d2i];
  };
}

/**
 * Aplica un paso del método RK4 sobre un sistema de EDOs de primer orden.
 *
 * @param f     - Función de derivadas f(t, state)
 * @param t     - Tiempo actual
 * @param state - Estado actual
 * @param h     - Tamaño del paso
 * @returns Nuevo estado en t + h
 */
function rk4Step(
  f: (t: number, state: State) => State,
  t: number,
  state: State,
  h: number
): State {
  const k1 = f(t, state);
  const k2 = f(t + h / 2, addStates(state, scaleState(k1, h / 2)));
  const k3 = f(t + h / 2, addStates(state, scaleState(k2, h / 2)));
  const k4 = f(t + h, addStates(state, scaleState(k3, h)));

  return [
    state[0] + (h / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]),
    state[1] + (h / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]),
  ];
}

/** Suma dos estados */
function addStates(a: State, b: State): State {
  return [a[0] + b[0], a[1] + b[1]];
}

/** Escala un estado por un escalar */
function scaleState(state: State, scalar: number): State {
  return [state[0] * scalar, state[1] * scalar];
}

/** Opciones del solver */
export interface SolverOptions {
  /** Tiempo inicial (default: 0) */
  t0?: number;
  /** Tiempo final en segundos (default: auto basado en 10 ciclos) */
  tEnd?: number;
  /** Tamaño del paso de integración (default: auto) */
  stepSize?: number;
  /** Condición inicial i(0) (default: 0) */
  i0?: number;
  /** Condición inicial i'(0) (default: 0) */
  di0?: number;
}

/**
 * Resuelve la EDO del circuito RLC usando RK4.
 *
 * @param params  - Parámetros físicos del circuito
 * @param options - Opciones del solver
 * @returns Arreglo de puntos {t, i} con la respuesta temporal
 */
export function solveRK4(
  params: CircuitParams,
  options: SolverOptions = {}
): TimePoint[] {
  const { omega } = params;

  const period = (2 * Math.PI) / omega;
  const t0 = options.t0 ?? 0;
  const tEnd = options.tEnd ?? period * 10;
  const stepSize = options.stepSize ?? period / 200;
  const i0 = options.i0 ?? 0;
  const di0 = options.di0 ?? 0;

  const f = buildDerivative(params);
  const points: TimePoint[] = [];
  let t = t0;
  let state: State = [i0, di0];

  while (t <= tEnd) {
    points.push({ t: parseFloat(t.toPrecision(10)), i: state[0] });
    state = rk4Step(f, t, state, stepSize);
    t += stepSize;
  }

  return points;
}