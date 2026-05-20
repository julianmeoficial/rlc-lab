"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { registerGsap, dashboardCardStagger } from "@/lib/animations/gsap";
import { ApplicationHub } from "@/components/ApplicationHub";
import { DashboardGrid } from "@/components/dashboard/DashboardGrid";
import { DashboardCard } from "@/components/dashboard/DashboardCard";

registerGsap();

export function EdoView() {
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      dashboardCardStagger(gridRef.current);
    },
    { scope: gridRef }
  );

  return (
    <DashboardGrid ref={gridRef}>
      <DashboardCard title="EDO y circuitos en la ingeniería" colSpan={12} compact>
        <ApplicationHub />
      </DashboardCard>
    </DashboardGrid>
  );
}
