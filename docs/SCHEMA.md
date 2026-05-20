# SCHEMA — Estructura del repositorio

## Árbol del proyecto

```text
rlc-simulator/
├── docs/                          → Documentación del proyecto
│   ├── INFOPROYECTO.md            → Capacidades y contexto
│   ├── DESIGN.md                  → UI, colores, tipografías
│   ├── API.md                     → Endpoint y flujo matemático
│   ├── SCHEMA.md                  → Este archivo
│   └── CONTRIBUTING.md            → Historial de versiones
├── public/                        → Assets estáticos (simulator-preview.png, …)
├── src/
│   ├── app/                       → Capa de rutas Next.js (App Router)
│   │   ├── api/
│   │   │   └── simulate/
│   │   │       └── route.ts       → POST /api/simulate
│   │   ├── app/
│   │   │   ├── layout.tsx         → AppShell + metadata dashboard
│   │   │   └── page.tsx           → Dashboard (tabs + useSimulator)
│   │   ├── globals.css            → Tailwind 4 + tokens glass + KaTeX
│   │   ├── layout.tsx             → Layout raíz, Geist + Syne
│   │   └── page.tsx               → Landing (LandingView)
│   ├── views/
│   │   ├── LandingView.tsx        → Landing pública (v0.4)
│   │   ├── SimulatorView.tsx
│   │   ├── CasesView.tsx
│   │   └── EdoView.tsx
│   ├── components/
│   │   ├── dashboard/             → Shell, sidebar, cards, métricas (v0.5)
│   │   ├── ui/                    → Primitivos + container-scroll-animation
│   │   ├── layout/                → GradientBackground, AppBackground, …
│   │   ├── landing/               → AnimatedChips, LandingHero, StartButton, …
│   ├── lib/design/
│   │   └── dashboard-design-tokens.ts
│   │   ├── simulator/             → Skeleton, overlay, sub-nav
│   │   ├── cases/                 → CaseFilesDecor
│   │   ├── AnalysisPanel.tsx
│   │   ├── ApplicationHub.tsx
│   │   ├── OdeClassifierCard.tsx
│   │   ├── PresetDetailPanel.tsx
│   │   ├── OmegaSlider.tsx
│   │   ├── MathBlock.tsx
│   │   ├── EquationDisplay.tsx
│   │   ├── ImpedanceChart.tsx
│   │   ├── ParameterForm.tsx
│   │   ├── PhasorDiagram.tsx
│   │   ├── PresetSelector.tsx
│   │   └── ResponseChart.tsx
│   ├── hooks/
│   │   ├── useSimulator.ts        → Estado cliente + fetch al API
│   │   └── useLandingAudio.ts     → Audio landing (Web Audio API)
│   ├── lib/
│   │   ├── audio/
│   │   │   └── landingSounds.ts   → Tonos UI + loop ambiente landing
│   │   ├── animations/
│   │   │   └── gsap.ts            → GSAP, ScrollTrigger, landingPreviewScroll
│   │   ├── utils/
│   │   │   └── cn.ts              → clsx + tailwind-merge
│   │   ├── math/
│   │   │   └── latex.ts           → Helpers LaTeX (uso opcional)
│   │   └── rlc/
│   │       ├── classification.ts  → Clasificación pedagógica de la EDO
│   │       ├── equations.ts       → LaTeX EDO, ih, ip, deducción
│   │       ├── impedance.ts       → Z(ω), φ, ω₀, ζ, curva de impedancia
│   │       ├── presets.ts         → Catálogo enriquecido de casos industriales
│   │       └── solver.ts          → Integración RK4 de la EDO
│   └── types/
│       ├── rlc.ts                 → Tipos del dominio matemático
│       └── react-katex.d.ts       → Declaraciones de tipos para react-katex
├── package.json
├── tsconfig.json
├── next.config.ts
├── postcss.config.mjs
├── eslint.config.mjs
├── README.md
├── AGENTS.md / CLAUDE.md          → Reglas para agentes de código
└── (sin tailwind.config.ts)       → Tailwind 4 configurado vía CSS
```

## Responsabilidad por carpeta

| Carpeta | Rol |
|---------|-----|
| `src/app/` | Rutas, layout global, API Route del simulador |
| `src/components/` | UI interactiva; solo presentación y validación local |
| `src/hooks/` | Lógica de estado del cliente (fetch, loading, errores) |
| `src/lib/rlc/` | **Dominio:** toda la física y matemática del circuito |
| `src/lib/math/` | Utilidades LaTeX auxiliares |
| `src/types/` | Contratos TypeScript compartidos cliente/servidor |
| `docs/` | Documentación para desarrolladores y TCC |
| `public/` | Archivos servidos tal cual |

## Dependencias entre módulos

```mermaid
flowchart TB
  subgraph app [app]
    page[page.tsx]
    route[api/simulate/route.ts]
    layout[layout.tsx]
  end

  subgraph hooks [hooks]
    useSim[useSimulator.ts]
  end

  subgraph components [components]
    PF[ParameterForm]
    PS[PresetSelector]
    ED[EquationDisplay]
    RC[ResponseChart]
    IC[ImpedanceChart]
    PD[PhasorDiagram]
    AP[AnalysisPanel]
  end

  subgraph lib [lib/rlc]
    eq[equations.ts]
    imp[impedance.ts]
    sol[solver.ts]
    pre[presets.ts]
  end

  subgraph types [types]
    rlc[rlc.ts]
  end

  page --> useSim
  page --> PF
  page --> PS
  page --> ED
  page --> RC
  page --> IC
  page --> PD
  page --> AP

  useSim --> rlc
  useSim --> route

  route --> eq
  route --> imp
  route --> sol
  route --> rlc

  PS --> pre
  AP --> pre

  PF --> rlc
  ED --> rlc
  RC --> rlc
  IC --> rlc
```

## Reglas de acoplamiento

1. **`lib/rlc` no importa React** — reutilizable en tests o scripts.
2. **Componentes no calculan física** — solo consumen `SimulationResult`.
3. **Tipos en `types/rlc.ts`** — fuente única de verdad para cliente y servidor.
4. **Presets solo en `presets.ts`** — la UI no hardcodea parámetros industriales.

## Archivos de configuración

| Archivo | Función |
|---------|---------|
| `tsconfig.json` | Path alias `@/*` → `src/*`, strict mode |
| `next.config.ts` | Configuración Next.js |
| `postcss.config.mjs` | Pipeline PostCSS para Tailwind 4 |
| `eslint.config.mjs` | Lint con eslint-config-next |

## Referencias

- [API.md](./API.md)
- [INFOPROYECTO.md](./INFOPROYECTO.md)
