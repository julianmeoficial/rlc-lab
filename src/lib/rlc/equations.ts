/**
 * Módulo de deducción simbólica de la EDO del circuito RLC en AC.
 * Genera los strings LaTeX de la ecuación diferencial y su solución.
 */

import type { CircuitParams, DampingRegime } from "@/types/rlc";

export function buildEquationLatex(params: CircuitParams): string {
  const { R, L, C, V0, omega } = params;

  const rOverL = formatCoeff(R / L);
  const oneOverLC = formatCoeff(1 / (L * C));
  const rhs = formatCoeff((V0 * omega) / L);

  return String.raw`
    \frac{d^2 i}{dt^2} + ${rOverL}\,\frac{di}{dt} + ${oneOverLC}\,i(t)
    = -${rhs}\sin(${formatCoeff(omega)} t)
  `.trim();
}

export function buildSolutionLatex(
  I0: number,
  omega: number,
  phi: number
): string {
  const phiStr = phi >= 0 ? `+${formatCoeff(phi)}` : `${formatCoeff(phi)}`;
  return String.raw`
    i_p(t) = ${formatCoeff(I0)}\cos\!\left(${formatCoeff(omega)}\,t ${phiStr}\right)
  `.trim();
}

export function buildStandardFormLatex(
  alpha: number,
  omega0: number
): string {
  return String.raw`
    \frac{d^2 i}{dt^2}
    + \underbrace{2 \cdot ${formatCoeff(alpha)}}_{2\alpha}\,\frac{di}{dt}
    + \underbrace{${formatCoeff(omega0 ** 2)}}_{\omega_0^2}\,i = f(t)
  `.trim();
}

export function buildHomogeneousSolutionLatex(
  alpha: number,
  omega0: number,
  regime: DampingRegime
): string {
  const a = formatCoeff(alpha);

  if (regime === "underdamped") {
    const omegaD = Math.sqrt(omega0 ** 2 - alpha ** 2);
    return String.raw`
      i_h(t) = e^{-${a} t}\left(C_1\cos(${formatCoeff(omegaD)}\,t)
      + C_2\sin(${formatCoeff(omegaD)}\,t)\right)
    `.trim();
  }

  if (regime === "critically_damped") {
    return String.raw`
      i_h(t) = \left(C_1 + C_2\,t\right) e^{-${a} t}
    `.trim();
  }

  const lambda1 = -alpha + Math.sqrt(alpha ** 2 - omega0 ** 2);
  const lambda2 = -alpha - Math.sqrt(alpha ** 2 - omega0 ** 2);
  return String.raw`
    i_h(t) = C_1 e^{${formatCoeff(lambda1)} t} + C_2 e^{${formatCoeff(lambda2)} t}
  `.trim();
}

export function buildCompleteSolutionLatex(
  homogeneousLatex: string,
  particularLatex: string
): string {
  const ih = homogeneousLatex.replace(/^i_h\(t\)\s*=\s*/, "");
  const ip = particularLatex.replace(/^i_p\(t\)\s*=\s*/, "");
  return String.raw`i(t) = \underbrace{${ih}}_{i_h(t)} + \underbrace{${ip}}_{i_p(t)}`.trim();
}

export function buildDeductionStepsLatex(params: CircuitParams): string[] {
  const { R, L, C, V0, omega } = params;

  const step1 = String.raw`
    v_R(t) + v_L(t) + v_C(t) = V_0\cos(\omega t)
    \quad\Rightarrow\quad
    ${formatCoeff(R)}\,i + ${formatCoeff(L)}\,\frac{di}{dt}
    + \frac{1}{${formatCoeff(C)}}\int i\,dt = ${formatCoeff(V0)}\cos(${formatCoeff(omega)} t)
  `.trim();

  const step2 = String.raw`
    ${formatCoeff(L)}\,\frac{d^2 i}{dt^2} + ${formatCoeff(R)}\,\frac{di}{dt}
    + \frac{1}{${formatCoeff(C)}}\,i(t)
    = -${formatCoeff(V0)}\,\omega\,\sin(\omega t)
  `.trim();

  const step3 = buildEquationLatex(params);

  return [step1, step2, step3];
}

export function formatCoeff(value: number): string {
  if (Number.isInteger(value)) return value.toString();
  return value.toPrecision(4).replace(/\.?0+$/, "");
}
