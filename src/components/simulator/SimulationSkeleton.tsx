"use client";

import { Skeleton } from "@/components/ui/Skeleton";
import { SectionCard } from "@/components/ui/SectionCard";

export function SimulationSkeleton() {
  return (
    <div className="space-y-6" aria-busy aria-label="Cargando resultados">
      <SectionCard>
        <Skeleton className="mb-4 h-6 w-48" />
        <Skeleton className="h-24 w-full" />
      </SectionCard>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <SectionCard>
          <Skeleton className="h-[280px] w-full" />
        </SectionCard>
        <SectionCard>
          <Skeleton className="h-[280px] w-full" />
        </SectionCard>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-16 w-full" />
        ))}
      </div>
    </div>
  );
}
