/**
 * Gráfica de la respuesta temporal i(t) del circuito RLC.
 * Muestra la corriente en función del tiempo usando Recharts.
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
import type { TimePoint } from "@/types/rlc";
import { SectionCard } from "@/components/ui/SectionCard";
import { Spinner } from "@/components/ui/Spinner";

interface ResponseChartProps {
  data: TimePoint[];
  I0: number;
  omega: number;
  phi: number;
  isLoading?: boolean;
  embedded?: boolean;
}

export function ResponseChart({ data, I0, omega, phi, isLoading, embedded }: ResponseChartProps) {
  const sampled = data
    .filter((_, i) => i % Math.max(1, Math.floor(data.length / 400)) === 0)
    .map((p) => ({
      ...p,
      ip: I0 * Math.cos(omega * p.t - phi),
    }));

  const chart = (
    <div className="relative min-h-[280px]">
        {isLoading && (
          <div className="absolute inset-0 z-10 flex items-center justify-center rounded-lg bg-white/80 backdrop-blur-sm">
            <Spinner />
          </div>
        )}
        <ResponsiveContainer width="100%" height={280}>
        <LineChart data={sampled} margin={{ top: 4, right: 16, bottom: 4, left: 8 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e7e5e4" />
          <XAxis
            dataKey="t"
            tickFormatter={(v: number) => v.toExponential(1)}
            tick={{ fill: "#78716c", fontSize: 11 }}
            label={{ value: "t (s)", position: "insideBottomRight", fill: "#57534e", fontSize: 11 }}
          />
          <YAxis
            tickFormatter={(v: number) => v.toFixed(3)}
            tick={{ fill: "#78716c", fontSize: 11 }}
            label={{ value: "i(t) (A)", angle: -90, position: "insideLeft", fill: "#57534e", fontSize: 11 }}
          />
          <Tooltip
            contentStyle={{ background: "#ffffff", border: "1px solid #e7e5e4", borderRadius: 10, boxShadow: "0 4px 16px rgba(0,0,0,0.08)" }}
            labelStyle={{ color: "#57534e", fontSize: 11 }}
            formatter={(v) => [
              typeof v === "number" ? v.toFixed(6) + " A" : String(v),
              "i(t)",
            ]}
            labelFormatter={(v) =>
              `t = ${typeof v === "number" ? v.toExponential(3) : v} s`
            }
          />
          <ReferenceLine y={I0} stroke="#44403c" strokeDasharray="4 2" label={{ value: "I₀", fill: "#44403c", fontSize: 11 }} />
          <ReferenceLine y={-I0} stroke="#44403c" strokeDasharray="4 2" />
          <ReferenceLine y={0} stroke="#57534e" />
          <Line
            type="monotone"
            dataKey="i"
            stroke="#fbbf24"
            strokeWidth={1.5}
            dot={false}
            activeDot={{ r: 3, fill: "#fbbf24" }}
          />
          <Line
            type="monotone"
            dataKey="ip"
            stroke="#57534e"
            strokeWidth={1}
            strokeDasharray="6 4"
            dot={false}
            name="i_p (estado estable)"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );

  if (embedded) return chart;
  return <SectionCard title="Respuesta temporal i(t)">{chart}</SectionCard>;
}