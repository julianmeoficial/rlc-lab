# CONTRIBUTING — Historial y guía de avances

Este documento registra la evolución del **RLC-Simulator** (Simulador Interactivo de Circuito RLC en AC). Cada versión debe describir qué se añadió, corrigió o documentó.

## Cómo contribuir al registro

Al cerrar una versión, añade una sección con el formato:

```markdown
## vX.Y.Z — Título breve (AAAA-MM-DD)

### Added
- ...

### Fixed
- ...

### Docs
- ...
```

## Comandos locales

```bash
npm install      # Instalar dependencias
npm run dev      # Servidor de desarrollo (http://localhost:3000)
npm run build    # Build de producción + verificación TypeScript
npm run lint     # ESLint
npm start        # Servir build de producción
```

---

## v1.0.2 — Preview card 3D + mouse tilt (2026-05-20)

### Changed

- Animación de scroll del preview mucho más marcada (`rotateX` 38°→−4°, `scale` 0.72→1.04, `y` 160→−24).
- Capas separadas: scroll + **tilt** al mover el mouse (±22° `rotateY`, ±16° `rotateX`), brillo que sigue el cursor, sombra ámbar al hover.
- `setupLandingPreviewMotion` en `gsap.ts`; sección preview más alta (`80rem`).

---

## v1.0.1 — Landing: audio, scroll preview, hidratación (2026-05-20)

### Fixed

- Hydration mismatch en `AudioToggle`: estado `muted` inicial fijo en SSR y sincronización con `sessionStorage` tras montar.
- Preview del simulador con animación GSAP `scrub` visible (tween + `ScrollTrigger.refresh` al cargar imagen).

### Changed

- Audio ambiente más suave (pad filtrado, sin ruido bandpass agresivo; tonos UI más bajos).
- Sección scroll más alta (`72rem`) y `will-change-transform` en la card.

---

## v1.0.0 — Landing stable (2026-05-20)

Primera versión estable del producto.

### Added

- **Audio ambiente** en la landing (Web Audio API): loop continuo estilo Perplexity hasta «Empezar» o silenciar; tonos de hover/click/transición.
- **Preview real** del simulador: `public/simulator-preview.png` con scroll GSAP **ScrollTrigger** (`scrub`) en `ContainerScroll`.
- Indicaciones UX: activar sonido / primer clic para desbloquear audio (política de autoplay).

### Changed

- Header landing **RLC LAB** + badge `v1.0`; `AudioToggle` y marco del preview alineados al modo día.
- `pageExitToApp` destruye triggers de scroll de la landing al navegar a `/app`.

### Docs

- README, DESIGN, SCHEMA, INFOPROYECTO y changelog actualizados a v1.0.

---

## v0.1.0 — RLC-Simulator (inicial) (2026-05-19)

Primera versión funcional del simulador para el TCC de Ecuaciones Diferenciales (Universidad de Cartagena).

### Added

- **Núcleo matemático** (`src/lib/rlc/`):
  - Deducción LaTeX de la EDO del circuito RLC serie en AC
  - Solver Runge-Kutta 4 para \(i(t)\)
  - Análisis de impedancia: \(Z\), \(\varphi\), \(\omega_0\), \(\alpha\), \(\zeta\), régimen de amortiguamiento y detección de resonancia
  - Curva \(|Z|(\omega)\) con 300 puntos
- **API** `POST /api/simulate` con validación de parámetros positivos
- **Interfaz web**:
  - Formulario de parámetros con validación en cliente
  - Render LaTeX (KaTeX) de ecuación y solución particular
  - Gráfica de respuesta temporal \(i(t)\)
  - Gráfica de impedancia vs frecuencia
  - Diagrama fasorial SVG
  - Selector de 5 casos de aplicación real (radio AM, audio, factor de potencia, encendido automotriz, carga Qi)
  - Panel de análisis automático
- **Hook** `useSimulator` para estado y comunicación con el API
- **Tipos** de dominio en `src/types/rlc.ts`

### Fixed (iteración de documentación y correcciones)

- Declaración de tipos para `react-katex` (`src/types/react-katex.d.ts`)
- Tipos de formatters en Recharts 3 (`ResponseChart`, `ImpedanceChart`)
- Flujo de presets: emisión de `presetId` desde `PresetSelector`; `AnalysisPanel` usa `activePresetId` en lugar de adivinar por \(\omega\)
- Sincronización de `ParameterForm` cuando cambian `initialParams` (tras elegir preset)
- Comparación de \(\zeta\) con tolerancia numérica para régimen crítico
- Aplicación de `font-sans` (Geist) en el layout
- Eliminación de prop `Z` no usada en `PhasorDiagram`

### Docs

- Carpeta `docs/` con INFOPROYECTO, DESIGN, API, SCHEMA y CONTRIBUTING
- README actualizado con índice a documentación

---

## v0.2.0 — Profundidad pedagógica y UX (2026-05-19)

### Added

- **Clasificador de EDO** (`classification.ts`, `OdeClassifierCard`): orden, linealidad, homogeneidad, coeficientes, forzante, discriminante Δ, forma estándar.
- **Matemáticas ampliadas**: solución homogénea i_h, solución general i = i_h + i_p, deducción paso a paso (LVK → EDO).
- **Presets enriquecidos**: `domainInsights`, `softwareConnection`, `edoTakeaway`, `deductionSummary` por cada caso industrial.
- **Pestañas**: Simulador | Casos reales | EDO y circuitos (`TabNav`, `ApplicationHub`, `PresetDetailPanel`).
- **Slider ω** con debounce 300 ms para explorar frecuencia (CU-03 aproximado).
- **Simulación automática** al cargar la aplicación.
- **Gráfica i(t)**: línea punteada de i_p (estado estable) superpuesta.
- **Frecuencia en Hz** en formulario y panel de análisis.

### Changed

- `EquationDisplay` recibe `SimulationResult` completo; `AnalysisPanel` solo métricas numéricas.
- API `/api/simulate` devuelve `odeClassification`, `homogeneousLatex`, `completeSolutionLatex`, `deductionStepsLatex`.

### Docs

- Actualizados INFOPROYECTO, DESIGN, API, SCHEMA y CONTRIBUTING.

---

## v0.3.0 — UI/UX con GSAP, Lucide y primitivos (2026-05-19)

### Added

- **Dependencias**: `gsap`, `@gsap/react`, `lucide-react`.
- **Capa `src/components/ui/`**: Button, Spinner, Skeleton, Card, SectionCard, Tooltip, NumberStepper, ErrorAlert, EmptyState, InfoCard, CircuitLoader.
- **Animaciones** (`src/lib/animations/gsap.ts`): `registerGsap`, presets `fadeInUp`, `staggerChildren`, `tabContentEnter`, respeto a `prefers-reduced-motion`.
- **Layout**: `AppHeader`, `PageContainer`, `TabNav` con iconos Lucide e indicador GSAP.
- **Vistas** (`src/views/`): `SimulatorView`, `CasesView`, `EdoView`; `page.tsx` como orquestador.
- **Estados de carga**: `SimulationSkeleton`, `SimulationOverlay`, `SimulatorSubNav` (anclas móvil).
- **Decoración**: `CaseFilesDecor` en pestaña Casos reales.
- **Tokens CSS** en `globals.css`: superficie, shimmer skeleton, clases `.card`, `.section-label`, `.btn-focus-ring`.

### Changed

- `ParameterForm`: `NumberStepper`, `Button` animado, tooltips en parámetros.
- `PresetSelector` / `PresetDetailPanel`: `InfoCard`, iconos por industria, `SectionCard`.
- `EquationDisplay`: acordeón de deducción con GSAP; resultados con stagger en `SimulatorView`.
- `PhasorDiagram`: rotación animada del fasor I al cambiar φ.
- Gráficas y paneles envueltos en `SectionCard`; spinner en recarga con datos previos.

### Docs

- Actualizados DESIGN.md, SCHEMA.md y CONTRIBUTING.md (esta entrada).

---

## v0.4.0 — Landing Perplexity, fondo shader y glass UI (2026-05-19)

### Added

- **Landing** en `/` con `LandingView`: hero, preview scroll (`ContainerScroll`), partículas (`AnimatedChips`), `MouseGlow`, audio Web API y CTA «Empezar».
- **Dashboard** en `/app` con `AppShell` (fondo shader suave, enlace «Inicio»).
- **Fondo animado**: `@paper-design/shaders-react` (`GrainGradient`) vía `GradientBackground` y presets `AppBackground` (landing / app).
- **Tipografía display**: Syne para landing; Geist para dashboard.
- **Tokens glass** ampliados en `globals.css` (`--color-bg-deep`, `--color-surface-glass`, etc.).
- **GSAP**: `heroEntrance`, `pageExitToApp`, easing `power3.out`.
- Asset `public/simulator-preview.svg` para preview del simulador (reemplazado por PNG en v1.0).

### Changed

- Primitivos `Card`, `Button`, `InfoCard`, `TabNav` migrados a glass/blur y paleta cyan refinada.
- `AppHeader` más compacto en dashboard.

### Docs

- DESIGN.md, SCHEMA.md y CONTRIBUTING.md actualizados.

---

## v0.5.0 — Dashboard shell liquid glass (2026-05-19)

### Added

- **Shell lateral**: `DashboardShell`, `DashboardSidebar` (drawer móvil), `DashboardTopbar`, grid 12 columnas.
- **Primitivos dashboard**: `DashboardCard`, `DashboardGrid`, `DashboardMetric`, `CircuitStatusPanel`, `QuickMetricsCard`.
- **Tokens**: `src/lib/design/dashboard-design-tokens.ts`, clases `.liquid-glass` / `.liquid-glass-strong`.
- **UI**: variantes `Button` `glass` / `glassPrimary`, `Spinner` `ring`, `DotLoader`.
- **GSAP**: `dashboardCardStagger` para entrada de cards.

### Changed

- `/app` reorganizado: Simulador, Casos y EDO en layout tipo command center (sin `TabNav` horizontal).
- `SimulatorView` en grid de cards; gráficas con prop `embedded` dentro de `DashboardCard`.
- `app/layout` sin `AppShell` (fondo en `DashboardShell`).

### Docs

- DESIGN.md, SCHEMA.md, CONTRIBUTING.md actualizados.

---

## v0.8.0 — Scroll global, legibilidad y UX de cards (2026-05-20)

### Changed

- Scroll único del navegador: sin `overflow` en presets ni en `<main>` del dashboard.
- Contraste de texto en modo día: migración de `text-slate-*` oscuros en EDO, ecuaciones, análisis y formulario.
- Métricas rápidas en grid 2×2 con más espacio; fila superior del simulador 4+4+4.
- Cards internas aplanadas (`ApplicationHub`, `OdeClassifierCard`, `EquationDisplay`).
- Stepper y CTA con altura uniforme (`h-11`), hints alineados a la izquierda.

---

## v0.9.0 — Layout desktop fila superior (2026-05-20)

### Changed

- Fila superior del simulador **3 + 6 + 3** columnas; parámetros con más ancho y grid 2× en `sm+`.
- Cards de casos y métricas con `fitContent` + `items-start` en el grid (sin huecos verticales).
- Nuevo layout `dashboard` en `ParameterForm`; métricas sin `min-h` forzado.

---

## v0.7.0 — Modo día estilo Apple (2026-05-20)

### Changed

- Fondo hueso/blanco (`#faf8f5`) en lugar de tema oscuro; `html` sin clase `dark`.
- Cards blancas con sombra suave; lista de presets agrupada (`.preset-list-group`) tipo Settings.
- Sidebar y topbar claros; acento ámbar con contraste legible.
- Gráficas y tooltips adaptados a fondo claro.

---

## v0.6.0 — UX, design system ámbar/hueso (2026-05-19)

### Added

- **Design tokens globales**: `src/lib/design/design-tokens.ts`, `typography.ts`; paleta matemática cálida (ámbar, hueso, naranja).
- **PresetSelector** variante `list` + `InfoCard` `compact`; animación `presetListStagger`.
- **SidebarFolderTrigger**: mini carpeta GSAP en sidebar → pestaña Casos reales.
- **ParameterForm** layout `compact`; **QuickMetricsCard** con altura alineada (grid 4-5-3).

### Changed

- Migración de acentos cyan/azul a tokens ámbar en dashboard, landing y primitivos UI.
- Colores de trazo en gráficas: i(t) ámbar, V/I₀ hueso, |Z| naranja.
- `CasesView` sin decoración central de carpeta; selector en lista vertical.
- `package.json` → **0.6.0**.

### Docs

- DESIGN.md: paleta v0.6, tipografía, preset list, sidebar folder.

---

## Plantilla para próximas versiones

```markdown
## v0.2.0 — Título (fecha)

### Added
-

### Fixed
-

### Changed
-

### Docs
-
```

### Ideas post-1.0

- Tests unitarios del solver e impedancia
- Eliminar dependencia `mathjs` no utilizada
- Deploy en Vercel con URL pública
- Persistencia opcional de últimos parámetros (localStorage)

---

## Enlaces

- [INFOPROYECTO.md](./INFOPROYECTO.md)
- [README.md](../README.md)
