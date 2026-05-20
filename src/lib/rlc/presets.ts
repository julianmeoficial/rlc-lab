/**
 * Catálogo de los 5 casos de aplicación real del circuito RLC en AC.
 */

import type { RealCasePreset } from "@/types/rlc";

export const REAL_CASE_PRESETS: RealCasePreset[] = [
  {
    id: "am-radio-tuner",
    name: "Sintonizador de Radio AM",
    description: "Selección de frecuencia por resonancia en receptor de radio",
    phenomenon: "Resonancia para selección de frecuencia",
    params: {
      R: 10,
      L: 250e-6,
      C: 100e-12,
      V0: 1e-3,
      omega: 2 * Math.PI * 1e6,
    },
    contextExplanation:
      "En la resonancia ω₀ ≈ 2π·1 MHz, la impedancia cae a Z = R y la corriente es máxima solo para esa frecuencia.",
    deductionSummary:
      "La LVK en la malla LC de sintonía produce una EDO de 2.º orden cuya respuesta en frecuencia concentra la corriente en ω ≈ ω₀, filtrando el resto del espectro AM.",
    domainInsights: [
      {
        field: "Ingeniería eléctrica / telecomunicaciones",
        relevance:
          "Los receptores AM usan circuitos resonantes para aislar una portadora entre cientos de emisoras en el espectro de ondas medias.",
      },
      {
        field: "Ingeniería electrónica",
        relevance:
          "El diseño de inductores y capacitores fija el ancho de banda y la selectividad del canal sintonizado.",
      },
      {
        field: "Ingeniería de software",
        relevance:
          "Los algoritmos de sintonía digital (DSP) emulan este comportamiento con filtros IIR/FIR; comprender la EDO física valida parámetros de simulación y pruebas automatizadas del firmware.",
      },
    ],
    softwareConnection:
      "En software embebido de radio, la frecuencia central se ajusta por PLL o búsqueda automática; simuladores como este permiten validar respuestas antes de programar el filtro en C/C++ o en un SOC con DSP.",
    edoTakeaway:
      "Una EDO lineal de 2.º orden con forzante sinusoidal modela cómo un circuito «elige» una frecuencia del espectro — base del concepto de filtrado resonante.",
  },
  {
    id: "audio-bandpass-filter",
    name: "Filtro Paso-Banda en Audio",
    description: "Ecualizador y crossover de altavoces de alta fidelidad",
    phenomenon: "Selectividad de frecuencias",
    params: {
      R: 50,
      L: 10e-3,
      C: 1e-6,
      V0: 5,
      omega: 2 * Math.PI * 1592,
    },
    contextExplanation:
      "La frecuencia central del filtro es f₀ ≈ 1.6 kHz. El circuito atenúa frecuencias fuera de su banda de paso.",
    deductionSummary:
      "Al aplicar LVK al nodo de un filtro RLC serie, la EDO describe cómo la corriente responde de forma selectiva en una banda centrada en ω₀.",
    domainInsights: [
      {
        field: "Ingeniería de audio",
        relevance:
          "Crossovers y ecualizadores separan graves, medios y agudos usando bandas paso-banda análogas o digitales derivadas del mismo modelo.",
      },
      {
        field: "Procesamiento de señales",
        relevance:
          "La respuesta en frecuencia |Z(ω)| del RLC es el análogo continuo de un filtro biquad digital en audio profesional.",
      },
      {
        field: "Ingeniería de software",
        relevance:
          "Plugins de audio (VST) y pipelines de streaming implementan filtros en tiempo real; la EDO guía el diseño de coeficientes y pruebas unitarias de respuesta.",
      },
    ],
    softwareConnection:
      "Frameworks como Web Audio API o JUCE usan biquads; calibrar Q y f₀ equivale a elegir R, L, C en la EDO — este simulador conecta la teoría de ED con parámetros de código.",
    edoTakeaway:
      "La misma EDO de 2.º orden aparece en filtros de audio: el transitorio explica el «arranque» del filtro; el estado estable define la banda útil.",
  },
  {
    id: "power-factor-correction",
    name: "Corrección de Factor de Potencia",
    description: "Compensación de desfase inductivo en planta industrial",
    phenomenon: "Compensación de desfase inductivo",
    params: {
      R: 2,
      L: 100e-3,
      C: 70.4e-6,
      V0: 220,
      omega: 2 * Math.PI * 60,
    },
    contextExplanation:
      "A 60 Hz, la capacitancia compensa la reactancia inductiva de motores, acercando φ a cero y mejorando el factor de potencia.",
    deductionSummary:
      "La LVK en instalaciones industriales con carga inductiva lleva a una EDO cuya solución en estado estable muestra el desfase corriente–tensión que se corrige añadiendo C.",
    domainInsights: [
      {
        field: "Ingeniería eléctrica industrial",
        relevance:
          "Plantas con motores consumen potencia reactiva; los bancos de capacitores reducen multas y pérdidas en la red.",
      },
      {
        field: "Energía y sostenibilidad",
        relevance:
          "Un mejor factor de potencia disminuye corrientes innecesarias en líneas y transformadores.",
      },
      {
        field: "Ingeniería de software / SCADA",
        relevance:
          "Sistemas de monitoreo energético calculan φ y disparan compensación; modelar la EDO ayuda a simular escenarios antes de actuar sobre contactores.",
      },
    ],
    softwareConnection:
      "Dashboards IoT y SCADA miden φ en tiempo real; integrar un solver de la EDO permite predicción de ahorro y pruebas de lógica de control sin hardware.",
    edoTakeaway:
      "La EDO en AC cuantifica el desfase: i_p(t) desfasada respecto a v(t) explica por qué «sobra» corriente reactiva en la red.",
  },
  {
    id: "automotive-ignition",
    name: "Bobina de Encendido Automotriz",
    description: "Generación del pulso de alta tensión en motor de combustión",
    phenomenon: "Respuesta transitoria subamortiguada",
    params: {
      R: 1,
      L: 5e-3,
      C: 0.22e-6,
      V0: 12,
      omega: 2 * Math.PI * 100,
    },
    contextExplanation:
      "Sistema subamortiguado (ζ < 1): al interrumpir el circuito, la energía en L genera un pulso de alta tensión en la bujía.",
    deductionSummary:
      "La LVK en la bobina de encendido, con ruptura súbita, se modela con EDO subamortiguada: i_h(t) oscila y decae, superponiendo un pico transitorio.",
    domainInsights: [
      {
        field: "Ingeniería automotriz",
        relevance:
          "El encendido por chispa depende del sobrevoltaje transitorio en el secundario de la bobina.",
      },
      {
        field: "Ingeniería mecánica / térmica",
        relevance:
          "La sincronización del pulso con el ciclo Otto determina eficiencia y emisiones del motor.",
      },
      {
        field: "Ingeniería de software (ECU)",
        relevance:
          "Las ECU modernas controlan tiempos de dwell y diagnóstico de fallas de encendido; simular i(t) valida mapas de calibración.",
      },
    ],
    softwareConnection:
      "Herramientas de calibración y HIL (hardware-in-the-loop) usan modelos ODE simplificados; RK4 sobre la EDO RLC aproxima el pulso antes de probar en banco.",
    edoTakeaway:
      "El término transitorio i_h(t) de la EDO explica el pulso breve y de alta energía — no solo el estado estable sinusoidal.",
  },
  {
    id: "wireless-charging",
    name: "Carga Inalámbrica Resonante",
    description: "Cargadores Qi para smartphones y vehículos eléctricos",
    phenomenon: "Máxima transferencia de energía en resonancia",
    params: {
      R: 0.5,
      L: 24e-6,
      C: 100e-9,
      V0: 5,
      omega: 2 * Math.PI * 100e3,
    },
    contextExplanation:
      "Bobinas transmisora y receptora en ω₀ ≈ 2π·100 kHz (norma Qi). En resonancia la transferencia inductiva es máxima.",
    deductionSummary:
      "La LVK en el circuito resonante acoplado reduce a una EDO de 2.º orden; en ω = ω₀ la impedancia mínima maximiza i(t) y la potencia transferida.",
    domainInsights: [
      {
        field: "Ingeniería eléctrica / electromagnetismo",
        relevance:
          "El acoplamiento inductivo entre bobinas se optimiza cuando ambas redes oscilan en ω₀.",
      },
      {
        field: "Electrónica de potencia",
        relevance:
          "Inversores de alta frecuencia y control de resonancia definen eficiencia y seguridad térmica.",
      },
      {
        field: "Ingeniería de software / embedded",
        relevance:
          "Firmware Qi ajusta frecuencia y detecta objeto; simular la EDO ayuda a probar algoritmos FOD (foreign object detection) sin prototipo.",
      },
    ],
    softwareConnection:
      "Stacks embedded (RTOS) ejecutan control PID sobre frecuencia; un simulador web de la EDO permite a equipos de software validar especificaciones con el equipo de hardware.",
    edoTakeaway:
      "Resonancia en la EDO (ω ≈ ω₀) vincula matemáticas puras con eficiencia de carga: Z mínima ⇒ I₀ máxima ⇒ más potencia útil.",
  },
];

export function getPresetById(id: string): RealCasePreset {
  const preset = REAL_CASE_PRESETS.find((p) => p.id === id);
  if (!preset) {
    throw new Error(`Preset con id "${id}" no encontrado.`);
  }
  return preset;
}
