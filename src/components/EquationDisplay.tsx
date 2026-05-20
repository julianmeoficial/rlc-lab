"use client";

import { forwardRef, useState, useRef } from "react";
import { useGSAP } from "@gsap/react";
import { registerGsap, motionDuration, gsap } from "@/lib/animations/gsap";
import type { SimulationResult } from "@/types/rlc";
import { MathBlock } from "@/components/MathBlock";
import { OdeClassifierCard } from "@/components/OdeClassifierCard";
import { Tooltip } from "@/components/ui/Tooltip";
import { typeCaption } from "@/lib/design/typography";

registerGsap();

interface EquationDisplayProps {
  result: SimulationResult;
}

const REGIME_LABELS: Record<string, { label: string; color: string }> = {
  overdamped: { label: "Sobreamortiguado", color: "text-orange-700" },
  critically_damped: { label: "Críticamente amortiguado", color: "text-amber-700" },
  underdamped: { label: "Subamortiguado", color: "text-lime-700" },
};

function EqBlock({
  title,
  action,
  children,
}: {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-3 border-b border-[var(--color-border-subtle)] pb-6 last:border-0">
      <div className="flex items-center justify-between gap-2">
        <h3 className="dashboard-card-label">{title}</h3>
        {action}
      </div>
      {children}
    </section>
  );
}

const deductionPanelClassName =
  "mb-4 space-y-4 border-b border-[var(--color-border-subtle)] pb-4";
const deductionPanelStyle = { height: 0, opacity: 0, overflow: "hidden" as const };

const DeductionStepsPanel = forwardRef<
  HTMLDivElement,
  { hiddenFromAssistiveTech: boolean; steps: string[] }
>(function DeductionStepsPanel({ hiddenFromAssistiveTech, steps }, ref) {
  const content = steps.map((step, i) => (
    <div key={i}>
      <p className={`mb-1 ${typeCaption}`}>Paso {i + 1}</p>
      <MathBlock math={step} />
    </div>
  ));

  if (hiddenFromAssistiveTech) {
    return (
      <div
        ref={ref}
        id="deduction-steps"
        className={deductionPanelClassName}
        style={deductionPanelStyle}
        aria-hidden="true"
      >
        {content}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      id="deduction-steps"
      className={deductionPanelClassName}
      style={deductionPanelStyle}
    >
      {content}
    </div>
  );
});

function DeductionToggleButton({
  expanded,
  onClick,
}: {
  expanded: boolean;
  onClick: () => void;
}) {
  const label = expanded ? "Ocultar deducción" : "Ver deducción paso a paso";
  const common = {
    type: "button" as const,
    onClick,
    className: "text-xs font-medium text-amber-700 hover:text-amber-800",
    "aria-controls": "deduction-steps",
    children: label,
  };

  if (expanded) {
    return <button {...common} aria-expanded="true" />;
  }

  return <button {...common} aria-expanded="false" />;
}

export function EquationDisplay({ result }: EquationDisplayProps) {
  const [showDeduction, setShowDeduction] = useState(false);
  const deductionRef = useRef<HTMLDivElement>(null);
  const {
    impedance,
    equationLatex,
    solutionLatex,
    homogeneousLatex,
    completeSolutionLatex,
    deductionStepsLatex,
    odeClassification,
  } = result;
  const regime = REGIME_LABELS[impedance.dampingRegime];

  useGSAP(
    () => {
      const el = deductionRef.current;
      if (!el) return;
      const duration = motionDuration(0.35);
      if (duration === 0) {
        el.style.height = showDeduction ? "auto" : "0";
        el.style.opacity = showDeduction ? "1" : "0";
        el.style.overflow = "hidden";
        return;
      }
      if (showDeduction) {
        el.style.overflow = "hidden";
        const targetHeight = el.scrollHeight;
        gsap.fromTo(
          el,
          { height: 0, opacity: 0 },
          {
            height: targetHeight,
            opacity: 1,
            duration,
            ease: "power2.out",
            onComplete: () => {
              el.style.height = "auto";
            },
          }
        );
      } else {
        gsap.to(el, {
          height: 0,
          opacity: 0,
          duration: duration * 0.85,
          ease: "power2.in",
          overflow: "hidden",
        });
      }
    },
    { dependencies: [showDeduction] }
  );

  return (
    <div className="space-y-6">
      <OdeClassifierCard classification={odeClassification} />

      <EqBlock
        title="Ecuación diferencial deducida"
        action={
          <DeductionToggleButton
            expanded={showDeduction}
            onClick={() => setShowDeduction((v) => !v)}
          />
        }
      >
        <DeductionStepsPanel
          ref={deductionRef}
          hiddenFromAssistiveTech={!showDeduction}
          steps={deductionStepsLatex}
        />
        <MathBlock math={equationLatex} />
      </EqBlock>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <EqBlock title="Solución homogénea i_h(t)">
          <MathBlock math={homogeneousLatex} />
        </EqBlock>
        <EqBlock title="Solución particular i_p(t) — estado estable">
          <MathBlock math={solutionLatex} />
        </EqBlock>
      </div>

      <EqBlock title="Solución general i(t) = i_h + i_p">
        <MathBlock math={completeSolutionLatex} />
      </EqBlock>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Metric label="Impedancia |Z|" value={`${impedance.Z.toFixed(4)} Ω`} />
        <Metric label="Frec. natural ω₀" value={`${impedance.omega0.toFixed(2)} rad/s`} />
        <Metric label="Desfase φ" value={`${((impedance.phi * 180) / Math.PI).toFixed(2)}°`} />
        <Metric label="Factor ζ" value={impedance.zeta.toFixed(4)} />
      </div>

      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-[var(--color-border-subtle)] bg-[var(--color-surface-muted)] px-5 py-3">
        <span className="text-sm text-[var(--color-text-secondary)]">Régimen:</span>
        <span className={`text-sm font-semibold ${regime.color}`}>{regime.label}</span>
        {impedance.isResonant && (
          <span className="ml-auto flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-3 py-0.5 text-xs font-semibold text-amber-800">
            Resonancia detectada
            <Tooltip content="Cuando ω ≈ ω₀, XL ≈ XC y la impedancia es mínima (Z ≈ R)." />
          </span>
        )}
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="metric-tile p-3 text-center">
      <div className="text-xs text-[var(--color-text-muted)]">{label}</div>
      <div className="mt-1 font-mono text-sm font-semibold text-[var(--color-text-primary)]">
        {value}
      </div>
    </div>
  );
}
