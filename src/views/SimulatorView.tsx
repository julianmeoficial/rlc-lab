"use client";

import { useRef, useCallback } from "react";
import { useGSAP } from "@gsap/react";
import { registerGsap, dashboardCardStagger } from "@/lib/animations/gsap";
import type { CircuitParams, SimulationResult } from "@/types/rlc";
import { getPresetById } from "@/lib/rlc/presets";
import { ParameterForm } from "@/components/ParameterForm";
import { EquationDisplay } from "@/components/EquationDisplay";
import { ResponseChart } from "@/components/ResponseChart";
import { ImpedanceChart } from "@/components/ImpedanceChart";
import { PhasorDiagram } from "@/components/PhasorDiagram";
import { PresetSelector } from "@/components/PresetSelector";
import { AnalysisPanel } from "@/components/AnalysisPanel";
import { PresetDetailPanel } from "@/components/PresetDetailPanel";
import { OmegaSlider } from "@/components/OmegaSlider";
import { ErrorAlert } from "@/components/ui/ErrorAlert";
import { SimulationSkeleton } from "@/components/simulator/SimulationSkeleton";
import { SimulationOverlay } from "@/components/simulator/SimulationOverlay";
import { DashboardGrid } from "@/components/dashboard/DashboardGrid";
import { DashboardCard } from "@/components/dashboard/DashboardCard";
import { QuickMetricsCard } from "@/components/dashboard/QuickMetricsCard";

registerGsap();

interface SimulatorViewProps {
  params: CircuitParams;
  result: SimulationResult | null;
  isLoading: boolean;
  error: string | null;
  activePresetId?: string;
  onSimulate: (p?: CircuitParams) => Promise<void>;
  onPresetSelect: (params: CircuitParams, id: string) => Promise<void>;
  onOmegaLive: (omega: number) => void;
  onClearPreset: () => void;
}

export function SimulatorView({
  params,
  result,
  isLoading,
  error,
  activePresetId,
  onSimulate,
  onPresetSelect,
  onOmegaLive,
  onClearPreset,
}: SimulatorViewProps) {
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      dashboardCardStagger(gridRef.current);
    },
    { dependencies: [result, isLoading], scope: gridRef, revertOnUpdate: true }
  );

  const handleSimulate = useCallback(
    (p: CircuitParams) => {
      onClearPreset();
      void onSimulate(p);
    },
    [onSimulate, onClearPreset]
  );

  return (
    <DashboardGrid ref={gridRef}>
      <DashboardCard title="Casos rápidos" colSpan={3} compact noPadding fitContent>
        <div className="p-3">
          <PresetSelector
            mode="simulate"
            variant="list"
            hideTitle
            activePresetId={activePresetId}
            onSelect={(id, p) => void onPresetSelect(p, id)}
          />
        </div>
      </DashboardCard>

      <DashboardCard
        title="Parámetros del circuito"
        colSpan={6}
        compact
        fitContent
        bodyClassName="!p-5 lg:!p-6"
      >
        <ParameterForm
          key={`${params.R}-${params.L}-${params.C}-${params.V0}-${params.omega}`}
          initialParams={params}
          isLoading={isLoading}
          layout="dashboard"
          onSimulate={handleSimulate}
        />
      </DashboardCard>

      <QuickMetricsCard result={result} isLoading={isLoading} />

      {error && (
        <DashboardCard colSpan={12} noPadding>
          <div className="p-4">
            <ErrorAlert message={error} onRetry={() => onSimulate(params)} />
          </div>
        </DashboardCard>
      )}

      {isLoading && !result && (
        <DashboardCard colSpan={12} noPadding>
          <div className="p-6">
            <SimulationSkeleton />
          </div>
        </DashboardCard>
      )}

      {result && (
        <>
          <DashboardCard title="Ecuaciones y solución" colSpan={12} noPadding>
            <div className="relative p-6">
              <SimulationOverlay show={isLoading} />
              <EquationDisplay result={result} />
            </div>
          </DashboardCard>

          {result.impedance.omega0 > 0 && (
            <DashboardCard title="Explorar frecuencia" colSpan={12} noPadding>
              <div className="p-6">
                <OmegaSlider
                  omega={result.params.omega}
                  omega0={result.impedance.omega0}
                  disabled={isLoading}
                  onChange={onOmegaLive}
                />
              </div>
            </DashboardCard>
          )}

          <DashboardCard title="Respuesta temporal i(t)" colSpan={8} noPadding>
            <div className="p-6">
              <ResponseChart
                data={result.timeSeries}
                I0={result.impedance.I0}
                omega={result.params.omega}
                phi={result.impedance.phi}
                isLoading={isLoading}
                embedded
              />
            </div>
          </DashboardCard>

          <DashboardCard title="Impedancia y fasor" colSpan={4} noPadding>
            <div className="space-y-6 p-6">
              <ImpedanceChart
                data={result.impedanceCurve}
                omega0={result.impedance.omega0}
                currentOmega={result.params.omega}
                isLoading={isLoading}
                embedded
              />
              <PhasorDiagram
                phi={result.impedance.phi}
                I0={result.impedance.I0}
                V0={result.params.V0}
              />
            </div>
          </DashboardCard>

          <DashboardCard title="Análisis numérico" colSpan={12} noPadding>
            <div className="p-6">
              <AnalysisPanel
                impedance={result.impedance}
                frequencyHz={result.params.omega / (2 * Math.PI)}
              />
            </div>
          </DashboardCard>

          {activePresetId && (
            <DashboardCard title="Detalle del caso" colSpan={12} noPadding>
              <div className="p-6">
                <PresetDetailPanel
                  preset={getPresetById(activePresetId)}
                  result={result}
                  onSimulate={() => onSimulate(params)}
                  isLoading={isLoading}
                />
              </div>
            </DashboardCard>
          )}
        </>
      )}
    </DashboardGrid>
  );
}
