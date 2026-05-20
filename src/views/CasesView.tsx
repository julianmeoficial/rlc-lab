"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { registerGsap, dashboardCardStagger } from "@/lib/animations/gsap";
import type { SimulationResult, RealCasePreset } from "@/types/rlc";
import { PresetSelector } from "@/components/PresetSelector";
import { PresetDetailPanel } from "@/components/PresetDetailPanel";
import { DashboardGrid } from "@/components/dashboard/DashboardGrid";
import { DashboardCard } from "@/components/dashboard/DashboardCard";

registerGsap();

interface CasesViewProps {
  selectedCaseId: string;
  selectedPreset: RealCasePreset;
  result: SimulationResult | null;
  isLoading: boolean;
  onSelectCase: (id: string) => void;
  onSimulateCase: () => void;
}

export function CasesView({
  selectedCaseId,
  selectedPreset,
  result,
  isLoading,
  onSelectCase,
  onSimulateCase,
}: CasesViewProps) {
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      dashboardCardStagger(gridRef.current);
    },
    { scope: gridRef, revertOnUpdate: true }
  );

  return (
    <DashboardGrid ref={gridRef}>
      <DashboardCard title="Selecciona un caso" colSpan={5} noPadding>
        <div className="p-6">
          <PresetSelector
            mode="select"
            variant="list"
            hideTitle
            activePresetId={selectedCaseId}
            onSelect={(id) => onSelectCase(id)}
          />
        </div>
      </DashboardCard>

      <DashboardCard title="Ficha del caso" colSpan={7} noPadding>
        <div className="p-6">
          <PresetDetailPanel
            preset={selectedPreset}
            result={result}
            onSimulate={onSimulateCase}
            isLoading={isLoading}
          />
        </div>
      </DashboardCard>
    </DashboardGrid>
  );
}
