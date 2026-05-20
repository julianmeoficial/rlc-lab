/**
 * Hook principal del simulador RLC.
 * Gestiona el estado de los parámetros, ejecuta la simulación
 * contra el API Route y expone los resultados al árbol de componentes.
 */

"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import type {
  CircuitParams,
  SimulationResult,
  SimulateResponse,
} from "@/types/rlc";

const DEFAULT_PARAMS: CircuitParams = {
  R: 10,
  L: 0.1,
  C: 0.001,
  V0: 120,
  omega: 314.16,
};

export interface SimulatorState {
  params: CircuitParams;
  result: SimulationResult | null;
  isLoading: boolean;
  error: string | null;
}

export interface SimulatorActions {
  setParams: (params: CircuitParams) => void;
  simulate: (params?: CircuitParams) => Promise<void>;
  reset: () => void;
}

export function useSimulator(): SimulatorState & SimulatorActions {
  const [params, setParams] = useState<CircuitParams>(DEFAULT_PARAMS);
  const [result, setResult] = useState<SimulationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const simulate = useCallback(async (overrideParams?: CircuitParams) => {
    const targetParams = overrideParams ?? params;
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/simulate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ params: targetParams }),
      });

      const data: SimulateResponse = await response.json();

      if (!data.success || !data.data) {
        throw new Error(data.error ?? "Error desconocido en la simulación.");
      }

      setResult(data.data);
      if (overrideParams) setParams(overrideParams);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error de red.");
    } finally {
      setIsLoading(false);
    }
  }, [params]);

  const reset = useCallback(() => {
    setParams(DEFAULT_PARAMS);
    setResult(null);
    setError(null);
  }, []);

  const initialRun = useRef(false);
  useEffect(() => {
    if (initialRun.current) return;
    initialRun.current = true;
    void simulate(DEFAULT_PARAMS);
  }, [simulate]);

  return { params, result, isLoading, error, setParams, simulate, reset };
}