"use client";

import { useState, useCallback, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { registerGsap, dashboardCardStagger } from "@/lib/animations/gsap";
import { useSimulator } from "@/hooks/useSimulator";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { SimulatorView } from "@/views/SimulatorView";
import { CasesView } from "@/views/CasesView";
import { EdoView } from "@/views/EdoView";
import { REAL_CASE_PRESETS, getPresetById } from "@/lib/rlc/presets";
import type { AppTab } from "@/types/rlc";

registerGsap();

export default function DashboardPage() {
  const { params, result, isLoading, error, simulate } = useSimulator();
  const [activeTab, setActiveTab] = useState<AppTab>("simulator");
  const [activePresetId, setActivePresetId] = useState<string | undefined>();
  const [selectedCaseId, setSelectedCaseId] = useState(REAL_CASE_PRESETS[0].id);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const omegaDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const selectedPreset = getPresetById(selectedCaseId);

  useGSAP(
    () => {
      dashboardCardStagger(contentRef.current);
    },
    { dependencies: [activeTab], scope: contentRef, revertOnUpdate: true }
  );

  const runSimulate = useCallback(
    async (overrideParams?: typeof params) => {
      await simulate(overrideParams);
      setLastUpdated(new Date());
    },
    [simulate]
  );

  async function handlePresetSelect(presetParams: typeof params, id: string) {
    setActivePresetId(id);
    setSelectedCaseId(id);
    setActiveTab("simulator");
    await runSimulate(presetParams);
  }

  const handleOmegaLive = useCallback(
    (omega: number) => {
      setActivePresetId(undefined);
      if (omegaDebounceRef.current) clearTimeout(omegaDebounceRef.current);
      omegaDebounceRef.current = setTimeout(() => {
        void runSimulate({ ...params, omega });
      }, 300);
    },
    [params, runSimulate]
  );

  return (
    <DashboardShell
      activeTab={activeTab}
      onTabChange={setActiveTab}
      isLoading={isLoading}
      result={result}
      error={error}
      lastUpdated={lastUpdated}
      onRefresh={() => void runSimulate(params)}
    >
      <div ref={contentRef}>
        {activeTab === "simulator" && (
          <SimulatorView
            params={params}
            result={result}
            isLoading={isLoading}
            error={error}
            activePresetId={activePresetId}
            onSimulate={runSimulate}
            onPresetSelect={handlePresetSelect}
            onOmegaLive={handleOmegaLive}
            onClearPreset={() => setActivePresetId(undefined)}
          />
        )}

        {activeTab === "cases" && (
          <CasesView
            selectedCaseId={selectedCaseId}
            selectedPreset={selectedPreset}
            result={result}
            isLoading={isLoading}
            onSelectCase={setSelectedCaseId}
            onSimulateCase={() => handlePresetSelect(selectedPreset.params, selectedCaseId)}
          />
        )}

        {activeTab === "edo" && <EdoView />}
      </div>
    </DashboardShell>
  );
}
