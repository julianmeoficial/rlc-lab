# RLC LAB — Simulador interactivo de circuito RLC en AC

**Versión estable:** `1.0.2`

Aplicación web para el TCC de **Ecuaciones Diferenciales**, Universidad de Cartagena — programa de **Ingeniería de Software**. Permite modelar un circuito **RLC serie** alimentado por corriente alterna (AC), deducir su ecuación diferencial, resolverla numéricamente y visualizar la física y la matemática en tiempo real, conectando el modelo con **cinco casos industriales** reales.

---

## Objetivo del proyecto

El objetivo es que estudiantes y docentes puedan **experimentar** con un circuito RLC sin solo ver fórmulas en un libro:

- Comprender cómo la Ley de Voltajes de Kirchhoff y las relaciones constitutivas conducen a una **EDO lineal de segundo orden**.
- Observar la respuesta \(i(t)\) con transitorio y régimen permanente, la curva de **impedancia** \(|Z|(\omega)\), el **diagrama fasorial** y magnitudes como \(\omega_0\), \(\zeta\) y el desfase \(\varphi\).
- Relacionar el mismo modelo matemático con aplicaciones en **radio, audio, factor de potencia, automoción y carga inalámbrica**, incluyendo un enfoque explícito de **ingeniería de software** (simuladores, DSP, pruebas, etc.).

No sustituye un laboratorio físico ni un osciloscopio; es una herramienta pedagógica e interactiva en el navegador.

---

## ¿Qué hace la aplicación?

### Entrada del usuario

| Parámetro | Símbolo | Unidad | Restricción |
|-----------|---------|--------|-------------|
| Resistencia | R | Ω | > 0 |
| Inductancia | L | H | > 0 |
| Capacitancia | C | F | > 0 |
| Amplitud de la fuente | V₀ | V | > 0 |
| Frecuencia angular | ω | rad/s | > 0 |

También puede elegir uno de los **cinco presets** (casos reales) para cargar parámetros y contexto automáticamente.

### Salida del sistema

1. **EDO deducida** en LaTeX (deducción paso a paso desde LVK).
2. **Solución en régimen permanente** — \(i_p(t) = \frac{V_0}{Z}\cos(\omega t - \varphi)\).
3. **Respuesta temporal** \(i(t)\) — integración numérica **Runge–Kutta 4** (transitorio + estado estable).
4. **Curva** \(|Z|(\omega)\) con marcas en \(\omega_0\) y en la \(\omega\) actual.
5. **Diagrama fasorial** — relación de fase entre tensión y corriente.
6. **Análisis automático** — \(\alpha\), \(\omega_0\), \(\zeta\), régimen de amortiguamiento, detección de resonancia.
7. **Clasificación pedagógica de la EDO** — tipo, discriminante, \(i = i_h + i_p\).
8. **Hub interdisciplinario** — aplicaciones por área y vínculos con software.

### Casos industriales (presets)

| Caso | Fenómeno principal |
|------|-------------------|
| Sintonizador de radio AM | Resonancia y selección de frecuencia |
| Filtro paso-banda en audio | Selectividad en frecuencia |
| Corrección de factor de potencia | Compensación de desfase inductivo |
| Bobina de encendido automotriz | Transitorio subamortiguado |
| Carga inalámbrica resonante | Máxima transferencia en resonancia |

Definidos en código en `src/lib/rlc/presets.ts`.

---

## Experiencia de uso

```text
/  (Landing)
   Presentación, preview del simulador (PNG + animación GSAP),
   audio ambiente opcional → botón «Empezar»

/app  (Dashboard)
   ├── Simulador — formulario, gráficas, slider de ω en vivo
   ├── Casos reales — fichas de los cinco presets
   └── EDO y circuitos — clasificación y teoría enlazada
```

La simulación se ejecuta en el servidor mediante `POST /api/simulate`; el núcleo matemático vive en `src/lib/rlc/` (sin base de datos ni autenticación).

---

## Arquitectura (resumen)

```text
Usuario → React (dashboard) → useSimulator → POST /api/simulate
                                              → lib/rlc (impedance, solver, equations)
                                              → JSON SimulationResult → gráficas + KaTeX
```

Monolito **Next.js**: landing pública + panel de simulación. Los presets son datos estáticos tipados en TypeScript. Detalle del árbol de carpetas y módulos en [docs/SCHEMA.md](docs/SCHEMA.md).

---

## Stack tecnológico

| Capa | Tecnología |
|------|------------|
| Framework | Next.js 16 (App Router) |
| UI | React 19, Tailwind CSS 4 |
| Animación | GSAP 3 + ScrollTrigger (`@gsap/react`) |
| Fondo landing | `@paper-design/shaders-react` |
| Matemáticas en pantalla | KaTeX (`react-katex`) |
| Gráficas | Recharts 3 |
| Cálculo | TypeScript (RK4 propio en `solver.ts`) |
| Audio landing | Web Audio API |
| Despliegue previsto | Vercel |

---

## Inicio rápido

Requisitos: **Node.js 20+** y npm.

```bash
git clone <url-del-repositorio>
cd rlc-simulator
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000):

1. En la **landing**, activa el sonido si lo deseas y pulsa **Empezar**.
2. En **`/app`**, ajusta R, L, C, V₀ y ω (o elige un preset) y pulsa **Simular circuito**.

### Scripts

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción + comprobación TypeScript |
| `npm run start` | Sirve el build local |
| `npm run lint` | ESLint |

---

## Documentación (`docs/`)

La documentación del repositorio está centralizada en la carpeta [`docs/`](docs/). Úsala como referencia según lo que necesites:

| Documento | Para qué sirve |
|-----------|----------------|
| [**INFOPROYECTO.md**](docs/INFOPROYECTO.md) | Visión del producto: capacidades, casos de uso (CU-01…CU-05), presets, arquitectura y limitaciones conocidas. **Empieza aquí** si quieres entender el alcance funcional. |
| [**API.md**](docs/API.md) | Contrato de `POST /api/simulate`, tipos JSON, flujo cliente → API → `lib/rlc` y descripción del pipeline matemático (impedancia, RK4, LaTeX). |
| [**DESIGN.md**](docs/DESIGN.md) | Sistema de diseño: paleta modo día (ámbar/hueso), tipografía, layout del dashboard, landing (audio, preview 3D), componentes y motion con GSAP. |
| [**SCHEMA.md**](docs/SCHEMA.md) | Estructura del repositorio: carpetas `src/app`, `views`, `components`, `lib/rlc`, hooks y convenciones de organización. |
| [**CONTRIBUTING.md**](docs/CONTRIBUTING.md) | Historial de versiones (v0.1 → v1.0.2), convención de changelog y comandos para desarrolladores que mantengan el registro de avances. |

Documentación de agentes / IDE en la raíz: [AGENTS.md](AGENTS.md) (reglas Next.js del proyecto).

---

## Limitaciones conocidas

- Sin persistencia de sesiones ni historial de simulaciones.
- Condiciones iniciales del RK4 fijas: \(i(0) = i'(0) = 0\) (no editables en la UI).
- El slider de \(\omega\) re-simula con debounce; no emula un osciloscopio en hardware.
- La dependencia `mathjs` está declarada pero **no se usa** en el código actual.

Más detalle en [docs/INFOPROYECTO.md](docs/INFOPROYECTO.md#limitaciones-conocidas).

---

## Autoría y contexto académico

Proyecto académico — **Universidad de Cartagena** · Ingeniería de Software · Ecuaciones Diferenciales (TCC).

---

## Licencia

Proyecto con fines académicos. Consulta con los autores del TCC antes de redistribuir o reutilizar el código fuera del contexto del curso.
E-mail de contacto: jmartineze@unicartagena.edu.co
