# INFOPROYECTO — Simulador RLC en AC

## Contexto

Proyecto académico de **Ecuaciones Diferenciales** (Universidad de Cartagena), desarrollado por estudiantes de **Ingeniería de Software**. El entregable principal es una aplicación web interactiva que modela un circuito **RLC serie** alimentado por corriente alterna (AC), integrando deducción matemática, cálculo numérico y visualización en tiempo real.

Especificación de producto: [TCC ED (Notion)](https://www.notion.so/julianmeoficial/TCC-ED-34f8b2d8659c80b59e29c37e8180e770).

## ¿Qué hace el simulador?

El usuario ingresa los parámetros físicos del circuito:

| Parámetro | Símbolo | Unidad | Restricción |
|-----------|---------|--------|-------------|
| Resistencia | R | Ω | > 0 |
| Inductancia | L | H | > 0 |
| Capacitancia | C | F | > 0 |
| Amplitud de la fuente | V₀ | V | > 0 |
| Frecuencia angular | ω | rad/s | > 0 |

El sistema devuelve:

1. **Ecuación diferencial deducida** — renderizada en LaTeX (LVK + relaciones constitutivas).
2. **Solución particular en estado estable** — \(i_p(t) = \frac{V_0}{Z}\cos(\omega t - \varphi)\).
3. **Respuesta temporal** \(i(t)\) — integración numérica RK4 (transitorio + régimen permanente).
4. **Curva de impedancia** \(|Z|(\omega)\) — con marcas en \(\omega_0\) (resonancia) y \(\omega\) actual.
5. **Diagrama fasorial** — relación de desfase entre \(V\) e \(I\).
6. **Análisis automático** — régimen de amortiguamiento (\(\alpha\), \(\omega_0\), \(\zeta\)), resonancia y contexto de casos reales.
7. **Clasificación de la EDO** — tipo, discriminante, forma estándar e i = i_h + i_p.
8. **Contexto interdisciplinario** — pestañas con aplicaciones por área e ingeniería de software.

## Casos de uso

| ID | Descripción |
|----|-------------|
| CU-01 | El usuario ingresa R, L, C, V₀, ω → el sistema deduce y muestra la EDO. |
| CU-02 | El sistema grafica \(i(t)\) con componente transitoria y estado estable. |
| CU-03 | Al cambiar parámetros y re-simular, la curva \(\|Z\|(\omega)\) se actualiza. |
| CU-04 | El sistema detecta resonancia (\(\|\omega - \omega_0\|/\omega_0 < 1\%\)) y la resalta. |
| CU-05 | El usuario elige un preset industrial → parámetros, gráficas y explicación se cargan automáticamente. |

## Cinco casos de aplicación real

| # | Caso | Fenómeno | Parámetros típicos (preset) |
|---|------|----------|----------------------------|
| 1 | Sintonizador de radio AM | Resonancia para selección de frecuencia | L ≈ 250 µH, C ≈ 100 pF, R ≈ 10 Ω, f ≈ 1 MHz |
| 2 | Filtro paso-banda en audio | Selectividad de frecuencias | L ≈ 10 mH, C ≈ 1 µF, R ≈ 50 Ω, f ≈ 1.6 kHz |
| 3 | Corrección de factor de potencia | Compensación de desfase inductivo | L ≈ 100 mH, C ≈ 70 µF, f = 60 Hz |
| 4 | Bobina de encendido automotriz | Respuesta transitoria subamortiguada | L ≈ 5 mH, C ≈ 0.22 µF, R ≈ 1 Ω |
| 5 | Carga inalámbrica resonante | Máxima transferencia en resonancia | L ≈ 24 µH, C ≈ 100 nF, f ≈ 100 kHz |

Los presets están definidos en `src/lib/rlc/presets.ts` y se seleccionan desde la interfaz principal.

## Stack tecnológico

| Capa | Tecnología |
|------|------------|
| Framework | Next.js 16 (App Router) |
| UI | React 19, Tailwind CSS 4 |
| Matemáticas | KaTeX (`react-katex`) |
| Gráficas | Recharts 3 |
| Cálculo | TypeScript nativo (RK4 propio) |
| Tipado | TypeScript 5 |
| Despliegue previsto | Vercel |

## Arquitectura resumida

Aplicación **monolítica** sin base de datos ni autenticación:

1. **Landing** (`/`) — presentación, preview del simulador, audio ambiente opcional, CTA «Empezar».
2. **Dashboard** (`/app`) — simulador, casos reales, EDO; cálculo vía `POST /api/simulate` → visualización en cliente.

Los presets son datos estáticos tipados en TypeScript.

## Limitaciones conocidas

- No hay persistencia de sesiones ni historial de simulaciones.
- El slider de \(\omega\) re-simula en vivo (debounce); no es un osciloscopio hardware.
- El solver RK4 usa condiciones iniciales \(i(0) = i'(0) = 0\) (no configurables desde la UI).
- La dependencia `mathjs` está en `package.json` pero no se usa en el código actual.

## Documentación relacionada

- [DESIGN.md](./DESIGN.md) — interfaz, colores y tipografías
- [API.md](./API.md) — endpoint, tipos y flujo matemático
- [SCHEMA.md](./SCHEMA.md) — estructura del repositorio
- [CONTRIBUTING.md](./CONTRIBUTING.md) — historial de versiones
