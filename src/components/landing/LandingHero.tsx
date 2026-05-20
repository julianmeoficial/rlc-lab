"use client";

export function LandingHero() {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p
        data-hero-item
        className="mb-4 text-sm font-semibold tracking-wide text-amber-700"
      >
        Universidad de Cartagena · TCC Ecuaciones Diferenciales
      </p>
      <h1 data-hero-item className="text-hero">
        Simula un circuito RLC en corriente alterna
      </h1>
      <p data-hero-item className="text-lead mx-auto mt-6 max-w-2xl">
        Deduce la ecuación diferencial de segundo orden, resuelve la respuesta con Runge-Kutta,
        explora impedancia y resonancia, y conecta el modelo con casos reales de ingeniería.
      </p>
      <ul
        data-hero-item
        className="mx-auto mt-8 flex max-w-xl flex-col gap-2 text-left text-sm text-stone-600 sm:text-center"
      >
        <li>• EDO lineal no homogénea con forzante sinusoidal</li>
        <li>• Gráficas i(t), |Z|(ω) y diagrama fasorial</li>
        <li>• Clasificación ζ, ω₀ y cinco casos industriales</li>
      </ul>
    </div>
  );
}
