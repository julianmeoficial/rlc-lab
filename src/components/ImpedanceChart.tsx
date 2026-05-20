/**
 * Gráfica de la curva de impedancia |Z|(ω) con marca de resonancia.
 */

"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import type { ImpedanceCurvePoint } from "@/types/rlc";
import { SectionCard } from "@/components/ui/SectionCard";
import { Spinner } from "@/components/ui/Spinner";

interface ImpedanceChartProps {
  data: ImpedanceCurvePoint[];
  omega0: number;
  currentOmega: number;
  isLoading?: boolean;
  embedded?: boolean;
}

export function ImpedanceChart({
  data,
  omega0,
  currentOmega,
  isLoading,
  embedded,
}: ImpedanceChartProps) {
  const chart = (
    <div className="relative min-h-[220px]">
        {isLoading && (
          <div className="absolute inset-0 z-10 flex items-center justify-center rounded-lg bg-white/80 backdrop-blur-sm">
            <Spinner />
          </div>
        )}
        <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data} margin={{ top: 4, right: 16, bottom: 4, left: 8 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
          <XAxis
            dataKey="omega"
            tickFormatter={(v: number) => v.toExponential(1)}
            tick={{ fill: "#78716c", fontSize: 11 }}
            label={{ value: "ω (rad/s)", position: "insideBottomRight", fill: "#57534e", fontSize: 11 }}
          />
          <YAxis
            tickFormatter={(v: number) => v.toFixed(1)}
            tick={{ fill: "#78716c", fontSize: 11 }}
            label={{ value: "|Z| (Ω)", angle: -90, position: "insideLeft", fill: "#57534e", fontSize: 11 }}
          />
          <Tooltip
            contentStyle={{ background: "#ffffff", border: "1px solid #e7e5e4", borderRadius: 10, boxShadow: "0 4px 16px rgba(0,0,0,0.08)" }}
            labelStyle={{ color: "#57534e", fontSize: 11 }}
            formatter={(v) => [
              typeof v === "number" ? v.toFixed(4) + " Ω" : String(v),
              "|Z|",
            ]}
            labelFormatter={(v) =>
              `ω = ${typeof v === "number" ? v.toExponential(3) : v} rad/s`
            }
          />
          <ReferenceLine
            x={omega0}
            stroke="#f59e0b"
            strokeDasharray="4 2"
            label={{ value: "ω₀", fill: "#f59e0b", fontSize: 11 }}
          />
          <ReferenceLine
            x={currentOmega}
            stroke="#fbbf24"
            strokeDasharray="4 2"
            label={{ value: "ω", fill: "#fbbf24", fontSize: 11 }}
          />
          <Line
            type="monotone"
            dataKey="Z"
            stroke="#ea580c"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 3, fill: "#ea580c" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );

  if (embedded) return chart;
  return <SectionCard title="Curva de impedancia |Z|(ω)">{chart}</SectionCard>;
}