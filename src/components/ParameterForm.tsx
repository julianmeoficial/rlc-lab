"use client";

import { useState } from "react";
import type { CircuitParams } from "@/types/rlc";
import { NumberStepper } from "@/components/ui/NumberStepper";
import { Button } from "@/components/ui/Button";
import { Tooltip } from "@/components/ui/Tooltip";
import { cn } from "@/lib/utils/cn";

interface ParameterFormProps {
  initialParams: CircuitParams;
  isLoading: boolean;
  onSimulate: (params: CircuitParams) => void;
  layout?: "default" | "compact" | "dashboard";
}

interface FieldConfig {
  key: keyof CircuitParams;
  label: string;
  unit: string;
  step: number;
  hint: string;
  tooltip?: string;
}

const FIELDS: FieldConfig[] = [
  {
    key: "R",
    label: "Resistencia",
    unit: "Ω",
    step: 0.1,
    hint: "R > 0",
    tooltip: "Resistencia eléctrica en ohmios. Disipa energía como calor.",
  },
  {
    key: "L",
    label: "Inductancia",
    unit: "H",
    step: 0.001,
    hint: "L > 0",
    tooltip: "Almacena energía en el campo magnético.",
  },
  {
    key: "C",
    label: "Capacitancia",
    unit: "F",
    step: 0.0001,
    hint: "C > 0",
    tooltip: "Almacena energía en el campo eléctrico.",
  },
  {
    key: "V0",
    label: "Amplitud V₀",
    unit: "V",
    step: 1,
    hint: "V₀ > 0",
    tooltip: "Amplitud de la fuente de voltaje alterna.",
  },
  {
    key: "omega",
    label: "Frec. angular ω",
    unit: "rad/s",
    step: 1,
    hint: "ω > 0",
    tooltip: "Frecuencia angular ω = 2πf. Determina reactancias XL y XC.",
  },
];

export function ParameterForm({
  initialParams,
  isLoading,
  onSimulate,
  layout = "default",
}: ParameterFormProps) {
  const [values, setValues] = useState<CircuitParams>(initialParams);
  const [errors, setErrors] = useState<Partial<Record<keyof CircuitParams, string>>>({});

  const compact = layout === "compact" || layout === "dashboard";
  const dashboard = layout === "dashboard";

  function update(key: keyof CircuitParams, num: number) {
    setValues((prev) => ({ ...prev, [key]: num }));
    if (num <= 0 || Number.isNaN(num)) {
      setErrors((prev) => ({ ...prev, [key]: "Debe ser un número positivo." }));
    } else {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (Object.keys(errors).length > 0 || Object.values(values).some((v) => v <= 0)) return;
    onSimulate(values);
  }

  const isValid = Object.keys(errors).length === 0 && Object.values(values).every((v) => v > 0);

  return (
    <form
      onSubmit={handleSubmit}
      className={cn("space-y-5", dashboard && "lg:space-y-6")}
    >
      <div
        className={cn(
          "grid gap-4",
          dashboard
            ? "grid-cols-1 gap-5 sm:grid-cols-2"
            : compact
              ? "grid-cols-1 gap-4"
              : "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"
        )}
      >
        {FIELDS.map(({ key, label, unit, step, hint, tooltip }) => (
          <div key={key} className="flex flex-col gap-1">
            <div className="flex items-center gap-1">
              <label
                htmlFor={key}
                className="text-sm font-medium text-[var(--color-text-primary)]"
              >
                {label}
                <span className="ml-1 text-xs text-[var(--color-text-muted)]">({unit})</span>
              </label>
              {tooltip && <Tooltip content={tooltip} />}
            </div>
            <NumberStepper
              id={key}
              label={label}
              value={values[key]}
              onChange={(v) => update(key, v)}
              step={step}
              min={0}
              compact={compact}
              error={errors[key]}
              unit={
                key === "omega"
                  ? `f = ${(values.omega / (2 * Math.PI)).toFixed(2)} Hz · ${hint}`
                  : hint
              }
            />
          </div>
        ))}
      </div>

      <Button
        type="submit"
        variant="glassPrimary"
        loading={isLoading}
        disabled={!isValid || isLoading}
        className={cn("mt-2 w-full rounded-xl", dashboard && "mt-4")}
      >
        Simular circuito
      </Button>
    </form>
  );
}
