"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { registerGsap, motionDuration, gsap } from "@/lib/animations/gsap";
import { SectionCard } from "@/components/ui/SectionCard";

registerGsap();

interface PhasorDiagramProps {
  phi: number;
  I0: number;
  V0: number;
}

const CX = 120;
const CY = 120;
const SCALE = 90;

export function PhasorDiagram({ phi, I0, V0 }: PhasorDiagramProps) {
  const iGroupRef = useRef<SVGGElement>(null);
  const vx = CX + SCALE;
  const vy = CY;
  const deg = (-phi * 180) / Math.PI;

  useGSAP(
    () => {
      const el = iGroupRef.current;
      if (!el) return;
      const duration = motionDuration(0.4);
      gsap.to(el, {
        attr: { transform: `rotate(${deg} ${CX} ${CY})` },
        duration,
        ease: "power2.out",
      });
    },
    { dependencies: [phi] }
  );

  return (
    <SectionCard title="Diagrama fasorial">
      <div className="flex flex-col items-center gap-4 sm:flex-row">
        <svg width={240} height={240} className="shrink-0">
          <line x1={30} y1={CY} x2={210} y2={CY} stroke="#334155" strokeWidth={1} />
          <line x1={CX} y1={20} x2={CX} y2={220} stroke="#334155" strokeWidth={1} />
          <Arc cx={CX} cy={CY} r={30} startAngle={0} endAngle={-phi} />
          <Phasor x1={CX} y1={CY} x2={vx} y2={vy} color="#3b82f6" />
          <text x={vx + 6} y={vy + 4} fill="#3b82f6" fontSize={12} fontWeight="600">
            V
          </text>
          <g ref={iGroupRef} transform={`rotate(${deg} ${CX} ${CY})`}>
            <Phasor x1={CX} y1={CY} x2={CX + SCALE} y2={CY} color="#22d3ee" />
            <text x={CX + SCALE + 6} y={CY + 4} fill="#22d3ee" fontSize={12} fontWeight="600">
              I
            </text>
          </g>
          <text x={CX + 36} y={CY - 6} fill="#f59e0b" fontSize={10}>
            φ={((phi * 180) / Math.PI).toFixed(1)}°
          </text>
        </svg>
        <div className="space-y-2 text-sm">
          <InfoRow label="V₀" value={`${V0} V`} color="text-amber-400" />
          <InfoRow label="I₀" value={`${I0.toFixed(6)} A`} color="text-amber-400" />
          <InfoRow
            label="Desfase φ"
            value={`${((phi * 180) / Math.PI).toFixed(2)}°`}
            color="text-yellow-400"
          />
          <InfoRow
            label="Régimen"
            value={
              phi > 0 ? "Inductivo (I atrasa V)" : phi < 0 ? "Capacitivo (I adelanta V)" : "Resistivo"
            }
            color="text-[var(--color-text-secondary)]"
          />
        </div>
      </div>
    </SectionCard>
  );
}

function Phasor({
  x1,
  y1,
  x2,
  y2,
  color,
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
}) {
  const angle = Math.atan2(y2 - y1, x2 - x1) * (180 / Math.PI);
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={2} />
      <polygon
        points="-6,-3 0,0 -6,3"
        transform={`translate(${x2},${y2}) rotate(${angle})`}
        fill={color}
      />
    </g>
  );
}

function Arc({
  cx,
  cy,
  r,
  startAngle,
  endAngle,
}: {
  cx: number;
  cy: number;
  r: number;
  startAngle: number;
  endAngle: number;
}) {
  const start = {
    x: cx + r * Math.cos(startAngle),
    y: cy - r * Math.sin(startAngle),
  };
  const end = {
    x: cx + r * Math.cos(endAngle),
    y: cy - r * Math.sin(endAngle),
  };
  const largeArc = Math.abs(endAngle - startAngle) > Math.PI ? 1 : 0;
  const sweep = endAngle < startAngle ? 0 : 1;
  return (
    <path
      d={`M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} ${sweep} ${end.x} ${end.y}`}
      fill="none"
      stroke="#f59e0b"
      strokeWidth={1.5}
      strokeDasharray="3 2"
    />
  );
}

function InfoRow({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="flex gap-2">
      <span className="w-16 text-[var(--color-text-muted)]">{label}</span>
      <span className={`font-mono font-semibold ${color}`}>{value}</span>
    </div>
  );
}
