"use client";

export function CircuitLoader() {
  return (
    <div
      className="flex min-h-[180px] items-center justify-center"
      aria-label="Cargando simulación"
      role="status"
    >
      <div className="relative h-28 w-28">
        <div className="absolute inset-0 animate-[spin_3s_linear_infinite] rounded-full border-2 border-slate-600 border-t-amber-400" />
        <div className="absolute inset-3 animate-[spin_2s_linear_infinite_reverse] rounded-full border-2 border-dashed border-amber-500/60" />
        <div className="absolute left-1/2 top-1/2 h-8 w-0.5 origin-bottom -translate-x-1/2 -translate-y-full bg-amber-400 animate-pulse" />
        <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-300" />
      </div>
    </div>
  );
}
