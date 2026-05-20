/**
 * Endpoint POST /api/simulate
 *
 * Recibe los parámetros del circuito RLC y devuelve el resultado completo
 * de la simulación: análisis de impedancia, serie temporal i(t),
 * curva de impedancia |Z|(ω) y strings LaTeX de la EDO.
 */

import { NextRequest, NextResponse } from "next/server";
import { computeImpedance, buildImpedanceCurve } from "@/lib/rlc/impedance";
import { solveRK4 } from "@/lib/rlc/solver";
import { classifyOde } from "@/lib/rlc/classification";
import {
  buildEquationLatex,
  buildSolutionLatex,
  buildHomogeneousSolutionLatex,
  buildCompleteSolutionLatex,
  buildDeductionStepsLatex,
} from "@/lib/rlc/equations";
import type {
  CircuitParams,
  SimulateRequest,
  SimulateResponse,
  SimulationResult,
} from "@/types/rlc";

/**
 * Valida que los parámetros del circuito cumplan las restricciones físicas.
 * Retorna un mensaje de error o null si todo es válido.
 */
function validateParams(params: CircuitParams): string | null {
  const { R, L, C, V0, omega } = params;

  if (typeof R !== "number" || R <= 0) return "R debe ser un número positivo.";
  if (typeof L !== "number" || L <= 0) return "L debe ser un número positivo.";
  if (typeof C !== "number" || C <= 0) return "C debe ser un número positivo.";
  if (typeof V0 !== "number" || V0 <= 0) return "V0 debe ser un número positivo.";
  if (typeof omega !== "number" || omega <= 0) return "omega debe ser un número positivo.";

  return null;
}

/**
 * Handler principal del endpoint POST /api/simulate.
 */
export async function POST(request: NextRequest): Promise<NextResponse<SimulateResponse>> {
  try {
    const body: SimulateRequest = await request.json();
    const { params } = body;

    if (!params) {
      return NextResponse.json(
        { success: false, error: "El campo 'params' es requerido." },
        { status: 400 }
      );
    }

    const validationError = validateParams(params);
    if (validationError) {
      return NextResponse.json(
        { success: false, error: validationError },
        { status: 422 }
      );
    }

    // Ejecutar todos los módulos del núcleo matemático
    const impedance = computeImpedance(params);
    const timeSeries = solveRK4(params);
    const impedanceCurve = buildImpedanceCurve(params);
    const equationLatex = buildEquationLatex(params);
    const solutionLatex = buildSolutionLatex(
      impedance.I0,
      params.omega,
      impedance.phi
    );
    const homogeneousLatex = buildHomogeneousSolutionLatex(
      impedance.alpha,
      impedance.omega0,
      impedance.dampingRegime
    );
    const completeSolutionLatex = buildCompleteSolutionLatex(
      homogeneousLatex,
      solutionLatex
    );
    const deductionStepsLatex = buildDeductionStepsLatex(params);
    const odeClassification = classifyOde(impedance);

    const result: SimulationResult = {
      params,
      impedance,
      timeSeries,
      impedanceCurve,
      equationLatex,
      solutionLatex,
      odeClassification,
      homogeneousLatex,
      completeSolutionLatex,
      deductionStepsLatex,
    };

    return NextResponse.json({ success: true, data: result }, { status: 200 });
  } catch (error) {
    console.error("[/api/simulate] Error interno:", error);
    return NextResponse.json(
      { success: false, error: "Error interno del servidor." },
      { status: 500 }
    );
  }
}