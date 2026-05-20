"use client";

/**
 * Decoración 3D tipo "carpeta de casos" — solo visual, pestaña Casos reales.
 */
export function CaseFilesDecor() {
  return (
    <section className="flex flex-col items-center justify-center py-6" aria-hidden>
      <div className="file relative h-32 w-48 cursor-default [perspective:1200px]">
        <div className="absolute inset-0 origin-top rounded-2xl rounded-tl-none bg-amber-600/90 shadow-lg transition-transform duration-300 after:absolute after:bottom-[99%] after:left-0 after:h-3 after:w-16 after:rounded-t-xl after:bg-amber-600/90" />
        <div className="work-layer absolute inset-1 origin-bottom rounded-2xl bg-zinc-500/80" style={{ transform: "rotateX(-12deg)" }} />
        <div className="work-layer absolute inset-1 origin-bottom rounded-2xl bg-zinc-400/70" style={{ transform: "rotateX(-22deg)" }} />
        <div className="work-layer absolute inset-1 origin-bottom rounded-2xl bg-zinc-300/60" style={{ transform: "rotateX(-30deg)" }} />
        <div
          className="absolute bottom-0 h-[120px] w-full rounded-2xl rounded-tr-none bg-gradient-to-t from-amber-600 to-amber-500 shadow-inner"
          style={{ transform: "rotateX(-38deg)" }}
        />
      </div>
      <p className="mt-3 text-xs text-slate-600">Casos de aplicación industrial</p>
    </section>
  );
}
