"use client";

import type { RealCasePreset, SimulationResult } from "@/types/rlc";
import { InfoCard } from "@/components/ui/InfoCard";
import { Button } from "@/components/ui/Button";
import { BookOpen, Cpu, Lightbulb } from "lucide-react";
import { typeBody, typeCaption } from "@/lib/design/typography";

interface PresetDetailPanelProps {
  preset: RealCasePreset;
  result?: SimulationResult | null;
  onSimulate: () => void;
  isLoading?: boolean;
}

function DetailSection({
  title,
  action,
  children,
  className,
}: {
  title?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`space-y-3 border-b border-[var(--color-border-subtle)] pb-6 last:border-0 ${className ?? ""}`}>
      {(title || action) && (
        <div className="flex items-center justify-between gap-2">
          {title && <h3 className="dashboard-card-label">{title}</h3>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function PresetDetailPanel({
  preset,
  result,
  onSimulate,
  isLoading,
}: PresetDetailPanelProps) {
  const f0 = 1 / (2 * Math.PI * Math.sqrt(preset.params.L * preset.params.C));

  return (
    <article className="space-y-6">
      <header className="border-b border-[var(--color-border-subtle)] pb-6">
        <h2 className="text-lg font-semibold text-[var(--color-text-primary)]">{preset.name}</h2>
        <p className="mt-1 text-sm text-[var(--color-text-secondary)]">{preset.description}</p>
        <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-amber-700">
          {preset.phenomenon}
        </p>
      </header>

      <DetailSection
        title="Deducción en este caso"
        action={<BookOpen className="h-4 w-4 text-amber-600" aria-hidden />}
      >
        <p className={typeBody}>{preset.deductionSummary}</p>
      </DetailSection>

      <DetailSection
        title="Qué enseña la EDO aquí"
        action={<Lightbulb className="h-4 w-4 text-amber-600" aria-hidden />}
      >
        <p className="text-sm leading-relaxed text-amber-900">{preset.edoTakeaway}</p>
      </DetailSection>

      <DetailSection title="Aplicaciones por área">
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {preset.domainInsights.map((d) => (
            <li key={d.field}>
              <InfoCard title={d.field} subtitle={d.relevance} variant="compact" />
            </li>
          ))}
        </ul>
      </DetailSection>

      <DetailSection
        title="Conexión con Ingeniería de Software"
        className="rounded-xl border border-violet-200 bg-violet-50/80 p-4"
        action={<Cpu className="h-4 w-4 text-violet-700" aria-hidden />}
      >
        <p className={typeBody}>{preset.softwareConnection}</p>
      </DetailSection>

      <DetailSection>
        <p className={typeCaption}>
          f₀ teórica ≈ {f0.toLocaleString("es", { maximumFractionDigits: 0 })} Hz
        </p>
        {result && (
          <p className="mt-1 font-mono text-xs text-[var(--color-text-secondary)]">
            Última simulación: ζ = {result.impedance.zeta.toFixed(4)}, |Z| ={" "}
            {result.impedance.Z.toFixed(4)} Ω
            {result.impedance.isResonant ? " — en resonancia" : ""}
          </p>
        )}
        <Button
          type="button"
          variant="primary"
          loading={isLoading}
          className="mt-4 h-11 w-full rounded-xl"
          onClick={onSimulate}
        >
          Simular este caso
        </Button>
      </DetailSection>
    </article>
  );
}
