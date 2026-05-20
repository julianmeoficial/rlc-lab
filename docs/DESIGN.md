# DESIGN — Interfaz y sistema visual

## Principios de diseño

- **Modo oscuro** por defecto: fondo profundo, contraste alto para lectura prolongada y gráficas.
- **Minimalismo funcional**: tarjetas con bordes sutiles, jerarquía tipográfica clara, sin ornamentos que distraigan de las ecuaciones y curvas.
- **Semántica por color**: cada magnitud física o señal tiene un color consistente en gráficas, fasores y alertas.

## Modo y layout global

Definido en `src/app/layout.tsx` y `src/app/globals.css`:

| Elemento | Implementación |
|----------|----------------|
| Modo | `html.dark` |
| Fondo página | `bg-slate-950` |
| Texto base | `text-slate-100` |
| Contenedor principal | `max-w-6xl mx-auto px-4 py-10` |
| Tipografía UI | Geist Sans (`font-sans`, variable `--font-geist-sans`) |
| Tipografía mono | Geist Mono (`--font-geist-mono`, métricas numéricas) |
| Matemáticas | KaTeX (`katex/dist/katex.min.css`) |

## Paleta semántica (Tailwind)

| Rol | Clases | Uso |
|-----|--------|-----|
| Fondo página | `slate-950` | `body` |
| Tarjeta / panel | `slate-800/60`, `slate-900/50` | secciones, métricas |
| Borde | `slate-700`, `slate-600` | contenedores, inputs |
| Texto primario | `slate-100`, `slate-200` | títulos, valores |
| Texto secundario | `slate-400`, `slate-500`, `slate-600` | labels, hints |
| Acción primaria | `blue-600`, `hover:blue-500` | botón «Simular Circuito» |
| Preset activo | `border-blue-500`, `bg-blue-500/10` | selector de casos |
| Resonancia | `blue-500/20`, `text-blue-300/400` | alertas y badge |
| Corriente \(i(t)\) | `cyan-400` (`#22d3ee`) | línea ResponseChart |
| Voltaje fasor | `blue-400` (`#3b82f6`) | fasor V, referencia I₀ |
| Impedancia \(\|Z\|\) | `orange-400` (`#f97316`) | ImpedanceChart |
| ω₀ resonancia | `amber-500` (`#f59e0b`) | ReferenceLine en gráfica |
| ω actual | `violet-400` (`#a78bfa`) | ReferenceLine |
| Error | `red-500/30`, `text-red-400` | validación y errores API |
| Régimen subamortiguado | `green-400` | ζ < 1 |
| Régimen crítico | `yellow-400` | \|ζ − 1\| < 1e−6 |
| Régimen sobreamortiguado | `orange-400` | ζ > 1 |

## Patrones de componente

### Tarjeta estándar

```text
rounded-xl border border-slate-700 bg-slate-800/60 p-5
```

### Encabezado de sección

```text
text-xs font-semibold uppercase tracking-widest text-slate-500
```

### Grid responsivo

- Formulario: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`
- Resultados: `grid-cols-1 lg:grid-cols-2` (gráficas y análisis en pares)

### Inputs

```text
rounded-lg border bg-slate-800 px-3 py-2 text-sm
focus:ring-2 focus:ring-blue-500/40  (válido)
border-red-500 focus:ring-red-500/40 (inválido)
```

## Mapa componente → responsabilidad

| Componente | Archivo | Función |
|------------|---------|---------|
| Página principal | `src/app/page.tsx` | Tabs, hook, delegación a vistas |
| SimulatorView | `src/views/SimulatorView.tsx` | Formulario, resultados, loading GSAP |
| TabNav | `src/components/layout/TabNav.tsx` | Pestañas con Lucide + indicador |
| ParameterForm | `ParameterForm.tsx` | Entrada R, L, C, V₀, ω con validación |
| PresetSelector | `PresetSelector.tsx` | 5 casos industriales precargados |
| EquationDisplay | `EquationDisplay.tsx` | LaTeX EDO + solución + métricas rápidas |
| ResponseChart | `ResponseChart.tsx` | Gráfica \(i(t)\), línea I₀ |
| ImpedanceChart | `ImpedanceChart.tsx` | Gráfica \(\|Z\|(\omega)\), ω₀ y ω |
| PhasorDiagram | `PhasorDiagram.tsx` | SVG fasorial V vs I |
| AnalysisPanel | `AnalysisPanel.tsx` | α, ω₀, ζ, resonancia, contexto preset |

## Gráficas (Recharts)

- Altura fija: `280px` en `ResponsiveContainer`.
- Grid: `stroke="#334155"`, dash `3 3`.
- Tooltip: fondo `#1e293b`, borde `#475569`.
- Ejes: ticks `#94a3b8`, labels `#64748b`.
- ResponseChart submuestrea a ~400 puntos para rendimiento DOM.

## Diagrama fasorial (SVG)

- Canvas 240×240, centro (120, 120).
- Escala fija `SCALE = 90` para longitud de fasores (no proporcional a |Z|).
- V en eje real; I desfasado \(-\varphi\).
- Arco discontinuo ámbar para el ángulo φ.

## v0.3 — Primitivos, iconografía y motion

### Tokens (`globals.css` `@theme`)

| Token | Uso |
|-------|-----|
| `--color-surface` | Fondo de tarjetas |
| `--color-accent` | Acentos cyan/blue |
| `--color-signal-current` | Línea i(t) en gráficas |

Clases utilitarias: `.card`, `.section-label`, `.btn-focus-ring`, `.skeleton-shimmer`.

### Capa `components/ui/`

| Primitivo | Variantes / notas |
|-----------|-------------------|
| `Button` | `primary`, `primaryAnimated`, `ghost`, `outline`, `loading` |
| `NumberStepper` | Lucide `Minus` / `Plus` |
| `InfoCard` | Hover scale, gradiente sutil, preset activo cyan |
| `SectionCard` | Composición sobre `Card` + `section-label` |
| `Tooltip` | Ayuda en parámetros y resonancia |
| `Spinner` / `Skeleton` | Carga y placeholders |

### Iconografía (Lucide)

- Pestañas: `Cpu`, `FolderOpen`, `BookOpen`
- Presets: `Radio`, `AudioLines`, `Factory`, `Car`, `Smartphone`
- Header: `Zap` / `Activity`

### Animación (GSAP + `@gsap/react`)

- Solo en Client Components; `scope` con `useGSAP`.
- `gsap.matchMedia` vía `prefersReducedMotion()` / `motionDuration()`.
- Transición de pestañas, stagger de bloques `.result-block`, acordeón deducción, rotación fasor I.
- No animar nodos KaTeX; animar contenedores padre.
- ScrollTrigger en landing (v1.0): `landingPreviewScroll` con `scrub` en el preview.

### Layout y vistas

| Ruta lógica | Archivo |
|-------------|---------|
| Landing | `src/app/page.tsx` → `LandingView` |
| Dashboard | `src/app/app/page.tsx` |
| Simulador | `src/views/SimulatorView.tsx` |
| Casos reales | `src/views/CasesView.tsx` |
| EDO | `src/views/EdoView.tsx` |
| Cabecera / tabs | `src/components/layout/` |

`PageContainer`: `max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10`.

## v0.4 — Landing, fondo shader y glass

### Rutas

| Ruta | Contenido |
|------|-----------|
| `/` | Landing (`LandingView`) — siempre accesible |
| `/app` | Dashboard del simulador (`AppShell` + tabs) |

### Fondo (`GrainGradient`)

- `GradientBackground` + `AppBackground` con variantes `landing` (intensidad alta) y `app` (overlay oscuro para legibilidad).
- Colores RLC: `hsl(187–210)` cyan/teal sobre `hsl(222, 47%, 4%)`.
- `prefers-reduced-motion`: `speed: 0` en shader.

### Landing

- Partículas: `AnimatedChips` con keyframes `chip-floating` / `chip-shimmer`.
- Mouse: capa `.mouse-glow` con CSS vars `--mouse-x`, `--mouse-y`.
- Audio: Web Audio API (`landingSounds.ts`) — tonos UI + **loop ambiente** hasta «Empezar»; toggle en `sessionStorage`.
- Preview: `ContainerScroll` + `simulator-preview.png` (sustituye al SVG en v1.0).

### Tokens glass (v0.4)

| Token | Uso |
|-------|-----|
| `--color-bg-deep` | Fondo body |
| `--color-surface-glass` | Paneles `bg-white/[0.04]` |
| `--color-border-subtle` | Bordes `white/10` |
| `--shadow-glow` | Hover cards y CTAs |
| `--font-display` | Syne en hero landing |

## v0.5 — Dashboard shell

| Elemento | Implementación |
|----------|----------------|
| Layout | Sidebar `17.5rem` + topbar `4rem` + main scroll |
| Móvil | Drawer con backdrop |
| Cards | `.dashboard-card` + `.liquid-glass` |
| Nav | Indicador GSAP vertical en sidebar |
| Estado | `CircuitStatusPanel` (ω, ζ, \|Z\|, resonancia) |

Tokens en `src/lib/design/dashboard-design-tokens.ts`.

## v0.6 — Paleta matemática cálida (ámbar / hueso)

### Tokens globales (`design-tokens.ts` + `globals.css`)

| Rol | Valor | Uso |
|-----|-------|-----|
| Fondo profundo | `#0c0a09` | body, sidebar |
| Superficie glass | `rgba(255, 252, 240, 0.05)` | cards `.liquid-glass` |
| Texto primario | `#fafaf9` | títulos, valores |
| Texto secundario | `#d6d3d1` | párrafos |
| Acento UI | `#f59e0b` | nav, CTAs, focus |
| Acento suave | `#fbbf24` | glow, partículas |
| Señal i(t) | `#fbbf24` | ResponseChart |
| Señal V / I₀ | `#fafaf9` | referencias |
| Señal \|Z\| | `#ea580c` | ImpedanceChart |

### Tipografía

- Escala ampliada: `--text-xs` 0.8125rem, `--text-sm` 0.9375rem, `--text-base` 1.0625rem.
- Utilidades en `src/lib/design/typography.ts` (`typeLabel`, `typeBody`, `typeMetric`).

### Presets (lista compacta)

- `PresetSelector` `variant="list"`: columna única, iconos 16px, `max-h-[280px]` con scroll.
- `InfoCard` `variant="compact"`: fila horizontal, `truncate` en subtítulo.

### Layout simulador (fila superior, `lg+`)

| Card | Columnas |
|------|----------|
| Casos rápidos | 4 |
| Parámetros | 5 |
| Métricas rápidas | 3 |

### Sidebar — carpeta animada

- `SidebarFolderTrigger` debajo del logo; GSAP `sidebarFolderOpen` al pulsar.
- Resaltado ámbar cuando `activeTab === "cases"`.

### GSAP funcional

| Función | Uso |
|---------|-----|
| `presetListStagger` | Entrada lista presets |
| `sidebarFolderOpen` | Click carpeta sidebar |
| `dashboardCardStagger` | Tabs y resultados |

## v0.8 — Modo día: legibilidad y scroll global

### Scroll

- Sin scroll interno en listas de presets ni en `<main>` del dashboard.
- Sidebar `lg:sticky lg:top-0`; el documento hace scroll completo.

### Contraste (modo día)

| Token | Valor |
|-------|-------|
| `--color-text-primary` | `#1c1917` |
| `--color-text-secondary` | `#44403c` |
| `--color-text-muted` | `#57534e` |
| Fondo canvas | `#faf8f5` |

Usar `typeBody`, `typeCaption`, `typeTableHeader` de `typography.ts` en lugar de `text-slate-300/400`.

### Layout simulador (`lg+`) — v0.9

| Card | Columnas | Notas |
|------|----------|--------|
| Casos rápidos | 3 | `fitContent`, altura según lista |
| Parámetros | 6 | `ParameterForm` layout `dashboard`, grid 2× en `sm+` |
| Métricas rápidas | 3 | `fitContent`, grid 2×2 compacto |

`DashboardGrid` usa `items-start`; cards de fila superior con `fitContent` para evitar estiramiento vertical.

Métricas: grid 2×2 con `gap-3`, tiles `metric-tile` sin altura mínima forzada.

### Cards internas

- Secciones planas con `border-b` (sin `SectionCard` anidado en EDO/ecuaciones).
- Pills EDO: `bg-amber-50 border-amber-200 text-amber-900`.

## v1.0 — Landing stable

### Audio ambiente

| Evento | Comportamiento |
|--------|----------------|
| Primer `pointerdown` (si sonido on) | `unlockAudio` + `startAmbientLoop` |
| Desmutear | Inicia loop |
| Mutear / «Empezar» / unmount | `stopAmbientLoop` con fade |
| `prefers-reduced-motion` | Sin loop ni scrub |

Ganancia del pad ~0.16; capas sine/triangle + ruido bandpass. Toggle: `AudioToggle` + `sessionStorage` `rlc-landing-muted`.

### Preview scroll (GSAP) — v1.0.2

- `setupLandingPreviewMotion`: capa **scroll** (tilt fuerte + escala al hacer scroll) y capa **tilt** (mouse ±22°/±16°).
- Brillo radial que sigue el cursor; sombra ámbar al hover (`.preview-card--hover`).
- Imagen: `public/simulator-preview.png` (1778×884).
- Salida a `/app`: `killLandingScrollTriggers()` en `pageExitToApp`.

### Header landing

- Marca **RLC LAB**, badge `v1.0`, tokens modo día en CTA y toggle de sonido.

## Tecnologías de UI

- Tailwind 4 vía `@import "tailwindcss"` en CSS (sin `tailwind.config.ts`).
- Primitivos propios en `components/ui/` (no shadcn/Radix completo).
- `mathjs` instalado pero sin uso — candidato a eliminar en una versión futura.

## Referencias

- [INFOPROYECTO.md](./INFOPROYECTO.md)
- [API.md](./API.md)
