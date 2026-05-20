"use client";

import { BookOpen, Cpu, Radio, Waves, Zap } from "lucide-react";
import { typeBody, typeTableHeader } from "@/lib/design/typography";

const FIELDS_TABLE = [
  {
    field: "Circuitos eléctricos",
    system: "RLC serie en AC",
    edo: "i'' + (R/L)i' + (1/LC)i = f(t)",
    icon: Zap,
  },
  {
    field: "Mecánica (masa–resorte–amortiguador)",
    system: "Oscilador forzado",
    edo: "x'' + 2αx' + ω₀²x = F(t)/m",
    icon: Waves,
  },
  {
    field: "Control automático",
    system: "Planta de 2.º orden",
    edo: "Modelo transferencia ↔ EDO en tiempo",
    icon: Radio,
  },
  {
    field: "Ingeniería de software",
    system: "Simuladores, audio DSP, IoT energético",
    edo: "RK4 / solvers numéricos sobre la misma EDO",
    icon: Cpu,
  },
];

function HubSection({
  title,
  action,
  children,
  className,
}: {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={className}>
      <div className="mb-4 flex items-center justify-between gap-2 border-b border-[var(--color-border-subtle)] pb-3">
        <h3 className="dashboard-card-label">{title}</h3>
        {action}
      </div>
      {children}
    </section>
  );
}

export function ApplicationHub() {
  return (
    <div className="space-y-10">
      <HubSection
        title="Por qué las EDO de 2.º orden modelan el RLC"
        action={<BookOpen className="h-5 w-5 text-amber-600" aria-hidden />}
      >
        <p className={typeBody}>
          Un circuito RLC serie con fuente sinusoidal almacena energía en el inductor y el
          capacitor. La Ley de Voltajes de Kirchhoff relaciona tensiones con corriente y sus
          derivadas e integrales, lo que tras derivar una vez produce una{" "}
          <strong className="font-semibold text-[var(--color-text-primary)]">
            ecuación diferencial ordinaria de segundo orden
          </strong>
          . El orden 2 refleja dos elementos que acumulan energía (L y C); el término R
          introduce amortiguamiento; el forzante sinusoidal mantiene la solución periódica en
          estado estable.
        </p>
      </HubSection>

      <HubSection title="Campo → sistema → ecuación diferencial">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[480px] text-sm">
            <thead>
              <tr className="border-b border-[var(--color-border-subtle)] text-left">
                <th className={`pb-2 pr-4 ${typeTableHeader}`}>Campo</th>
                <th className={`pb-2 pr-4 ${typeTableHeader}`}>Sistema dinámico</th>
                <th className={`pb-2 ${typeTableHeader}`}>EDO / modelo</th>
              </tr>
            </thead>
            <tbody>
              {FIELDS_TABLE.map((row) => {
                const Icon = row.icon;
                return (
                  <tr key={row.field} className="border-b border-[var(--color-border-subtle)]">
                    <td className="py-3 pr-4">
                      <span className="flex items-center gap-2 font-medium text-[var(--color-text-primary)]">
                        <Icon className="h-4 w-4 shrink-0 text-amber-600" aria-hidden />
                        {row.field}
                      </span>
                    </td>
                    <td className="py-3 pr-4 text-[var(--color-text-secondary)]">{row.system}</td>
                    <td className="py-3 font-mono text-xs text-amber-800">{row.edo}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </HubSection>

      <HubSection
        title="EDO y desarrollo de software"
        action={<Cpu className="h-5 w-5 text-violet-600" aria-hidden />}
      >
        <ul className={`list-inside list-disc space-y-2 ${typeBody}`}>
          <li>
            <strong className="text-[var(--color-text-primary)]">Simulación numérica:</strong>{" "}
            métodos como RK4 implementan la solución de la EDO en código — mismo patrón que motores
            de física en juegos o gemelos digitales.
          </li>
          <li>
            <strong className="text-[var(--color-text-primary)]">Audio y DSP:</strong> filtros
            biquad en plugins corresponden a discretizaciones de sistemas de 2.º orden continuos.
          </li>
          <li>
            <strong className="text-[var(--color-text-primary)]">IoT y energía:</strong> monitoreo
            de factor de potencia y resonancia en cargadores Qi usa modelos equivalentes a la EDO
            del RLC.
          </li>
          <li>
            <strong className="text-[var(--color-text-primary)]">Pruebas automatizadas:</strong>{" "}
            conocer ih + ip y el discriminante permite casos de prueba con resultados esperados (ζ,
            ω₀, resonancia).
          </li>
        </ul>
        <p className="mt-4 text-sm text-[var(--color-text-muted)]">
          Usa la pestaña <em className="text-[var(--color-text-secondary)]">Simulador</em> para
          clasificar la EDO de tu circuito y la pestaña{" "}
          <em className="text-[var(--color-text-secondary)]">Casos reales</em> para ver cómo cinco
          industrias aplican el mismo modelo matemático.
        </p>
      </HubSection>
    </div>
  );
}
