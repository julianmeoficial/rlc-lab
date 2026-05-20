# API — Proceso matemático e interconexión

## Visión general

El flujo de datos sigue un patrón **cliente → API Route → núcleo `lib/rlc` → respuesta JSON → visualización**.

```mermaid
sequenceDiagram
  participant User as Usuario
  participant Page as page.tsx
  participant Hook as useSimulator
  participant API as POST_api_simulate
  participant Imp as impedance.ts
  participant Sol as solver.ts
  participant Eq as equations.ts

  User->>Page: Parámetros o preset
  Page->>Hook: simulate(params)
  Hook->>API: JSON body params
  API->>Imp: computeImpedance
  API->>Sol: solveRK4
  API->>Imp: buildImpedanceCurve
  API->>Eq: buildEquationLatex
  API->>Eq: buildSolutionLatex
  API-->>Hook: SimulationResult
  Hook-->>Page: result state
  Page-->>User: Gráficas y LaTeX
```

## Endpoint REST

### `POST /api/simulate`

**Archivo:** `src/app/api/simulate/route.ts`

#### Request

```json
{
  "params": {
    "R": 10,
    "L": 0.1,
    "C": 0.001,
    "V0": 120,
    "omega": 314.16
  }
}
```

#### Response exitosa (200)

```json
{
  "success": true,
  "data": {
    "params": { "...": "..." },
    "impedance": { "Z": 0, "XL": 0, "XC": 0, "phi": 0, "omega0": 0, "alpha": 0, "zeta": 0, "dampingRegime": "underdamped", "isResonant": false, "I0": 0 },
    "timeSeries": [{ "t": 0, "i": 0 }],
    "impedanceCurve": [{ "omega": 0, "Z": 0, "phi": 0 }],
    "equationLatex": "...",
    "solutionLatex": "...",
    "odeClassification": { "order": 2, "tags": [], "...": "..." },
    "homogeneousLatex": "...",
    "completeSolutionLatex": "...",
    "deductionStepsLatex": ["...", "...", "..."]
  }
}
```

#### Errores

| Código | Condición | `error` ejemplo |
|--------|-----------|-----------------|
| 400 | Falta `params` | `El campo 'params' es requerido.` |
| 422 | Validación física | `R debe ser un número positivo.` |
| 500 | Excepción interna | `Error interno del servidor.` |

## Tipos del dominio

**Archivo:** `src/types/rlc.ts`

| Tipo | Descripción |
|------|-------------|
| `CircuitParams` | Entrada: R, L, C, V0, omega |
| `ImpedanceAnalysis` | Z, XL, XC, phi, omega0, alpha, zeta, dampingRegime, isResonant, I0 |
| `TimePoint` | Punto { t, i } de la serie temporal |
| `ImpedanceCurvePoint` | Punto { omega, Z, phi } de la curva Bode |
| `SimulationResult` | Agregado completo de la simulación |
| `SimulateRequest` / `SimulateResponse` | Contrato HTTP |

## Módulos del núcleo matemático

### `src/lib/rlc/equations.ts`

Genera strings LaTeX (no evalúa simbólicamente):

- **EDO:** \( \frac{d^2 i}{dt^2} + \frac{R}{L}\frac{di}{dt} + \frac{1}{LC}i = -\frac{V_0\omega}{L}\sin(\omega t) \)
- **Solución particular:** \( i_p(t) = I_0 \cos(\omega t - \varphi) \) con \(I_0 = V_0/Z\)

### `src/lib/rlc/impedance.ts`

| Función | Fórmula / lógica |
|---------|------------------|
| `computeImpedance` | \(X_L = \omega L\), \(X_C = 1/(\omega C)\), \(Z = \sqrt{R^2 + (X_L - X_C)^2}\), \(\varphi = \atan2(X_L - X_C, R)\) |
| | \(\omega_0 = 1/\sqrt{LC}\), \(\alpha = R/(2L)\), \(\zeta = \alpha/\omega_0\) |
| | Resonancia si \(\|\omega - \omega_0\|/\omega_0 < 0.01\) |
| `classifyDamping` | \(\Delta = \alpha^2 - \omega_0^2\) → overdamped / critically_damped / underdamped |
| `buildImpedanceCurve` | 300 puntos en \([\omega_0/5,\, 5\omega_0]\) |

### `src/lib/rlc/solver.ts`

**EDO de segundo orden** (estado \([i, i']\)):

\[
i'' = -\frac{R}{L} i' - \frac{1}{LC} i - \frac{V_0 \omega}{L} \sin(\omega t)
\]

**Método:** Runge-Kutta de 4º orden (`rk4Step`).

| Parámetro solver | Default |
|------------------|---------|
| `t0` | 0 |
| `tEnd` | 10 períodos (\(10 \cdot 2\pi/\omega\)) |
| `stepSize` | período / 200 |
| `i0`, `di0` | 0 |

Retorna arreglo `TimePoint[]` con ~2000 puntos típicos.

### `src/lib/rlc/presets.ts`

Catálogo `REAL_CASE_PRESETS` (5 entradas) y helper `getPresetById(id)`.

### `src/lib/math/latex.ts`

Helpers opcionales (`formatLatexNumber`, `formatDampingLatex`) — no usados por el pipeline principal; `equations.ts` tiene su propio `formatCoeff`.

## Cliente: hook y componentes

### `src/hooks/useSimulator.ts`

- Estado: `params`, `result`, `isLoading`, `error`
- `simulate(overrideParams?)` → `fetch('/api/simulate')` → actualiza `result` y opcionalmente `params`
- Defaults: R=10, L=0.1, C=0.001, V0=120, ω≈314.16 rad/s (50 Hz)

### Propagación de datos a UI

| Campo `SimulationResult` | Componente |
|--------------------------|------------|
| `equationLatex`, `solutionLatex`, `impedance` | EquationDisplay |
| `timeSeries`, `impedance.I0` | ResponseChart |
| `impedanceCurve`, `impedance.omega0`, `params.omega` | ImpedanceChart |
| `impedance.phi`, `impedance.I0`, `params.V0` | PhasorDiagram |
| `impedance`, `activePresetId` (page) | AnalysisPanel |

## Deducción física (referencia)

LVK en malla serie:

\[
R\,i + L\,\frac{di}{dt} + \frac{1}{C}\int i\,dt = V_0\cos(\omega t)
\]

Derivando y reordenando se obtiene la EDO implementada en el solver. La solución en estado estable usa impedancia compleja equivalente en régimen sinusoidal.

## Referencias

- [SCHEMA.md](./SCHEMA.md) — ubicación de archivos
- [INFOPROYECTO.md](./INFOPROYECTO.md) — casos de uso
