/** Evita import circular con gsap en el bundle de audio. */
function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

let audioCtx: AudioContext | null = null;

type AmbientNodes = {
  masterGain: GainNode;
  masterFilter: BiquadFilterNode;
  oscillators: OscillatorNode[];
  lfo: OscillatorNode;
  lfoGain: GainNode;
};

let ambient: AmbientNodes | null = null;
let ambientStopping = false;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    audioCtx = new AudioContext();
  }
  return audioCtx;
}

function tone(
  frequency: number,
  duration: number,
  type: OscillatorType = "sine",
  gain = 0.08
) {
  const ctx = getCtx();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, ctx.currentTime);
  g.gain.setValueAtTime(0, ctx.currentTime);
  g.gain.linearRampToValueAtTime(gain, ctx.currentTime + 0.02);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
  osc.connect(g);
  g.connect(ctx.destination);
  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + duration);
}

export async function unlockAudio() {
  const ctx = getCtx();
  if (!ctx) return;
  if (ctx.state === "suspended") await ctx.resume();
}

export function isAmbientPlaying(): boolean {
  return ambient !== null && !ambientStopping;
}

/** Pad suave tipo Perplexity: tonos cálidos, filtro low-pass, sin ruido agresivo. */
export function startAmbientLoop(): boolean {
  if (prefersReducedMotion() || ambient || ambientStopping) return false;

  const ctx = getCtx();
  if (!ctx) return false;

  const t = ctx.currentTime;
  const masterFilter = ctx.createBiquadFilter();
  masterFilter.type = "lowpass";
  masterFilter.frequency.setValueAtTime(520, t);
  masterFilter.Q.setValueAtTime(0.6, t);
  masterFilter.connect(ctx.destination);

  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0, t);
  masterGain.gain.linearRampToValueAtTime(0.11, t + 0.85);
  masterGain.connect(masterFilter);

  const lfo = ctx.createOscillator();
  lfo.type = "sine";
  lfo.frequency.setValueAtTime(0.06, t);
  const lfoGain = ctx.createGain();
  lfoGain.gain.setValueAtTime(0.018, t);
  lfo.connect(lfoGain);
  lfoGain.connect(masterGain.gain);
  lfo.start(t);

  const layers: { freq: number; type: OscillatorType; level: number; detune?: number }[] = [
    { freq: 146.83, type: "sine", level: 0.42, detune: -4 },
    { freq: 185, type: "sine", level: 0.32, detune: 3 },
    { freq: 220, type: "triangle", level: 0.18, detune: 0 },
  ];

  const oscillators: OscillatorNode[] = [];
  for (const { freq, type, level, detune = 0 } of layers) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    osc.detune.setValueAtTime(detune, t);
    g.gain.setValueAtTime(level, t);
    osc.connect(g);
    g.connect(masterGain);
    osc.start(t);
    oscillators.push(osc);
  }

  ambient = {
    masterGain,
    masterFilter,
    oscillators,
    lfo,
    lfoGain,
  };
  return true;
}

export function stopAmbientLoop(fadeSec = 0.5): void {
  if (!ambient || ambientStopping) return;

  const ctx = getCtx();
  const nodes = ambient;
  ambient = null;
  ambientStopping = true;

  if (!ctx) {
    ambientStopping = false;
    return;
  }

  const t = ctx.currentTime;
  nodes.masterGain.gain.cancelScheduledValues(t);
  nodes.masterGain.gain.setValueAtTime(nodes.masterGain.gain.value, t);
  nodes.masterGain.gain.linearRampToValueAtTime(0, t + fadeSec);

  const stopAt = t + fadeSec + 0.05;
  for (const osc of nodes.oscillators) {
    try {
      osc.stop(stopAt);
    } catch {
      /* already stopped */
    }
  }
  try {
    nodes.lfo.stop(stopAt);
  } catch {
    /* already stopped */
  }

  window.setTimeout(() => {
    ambientStopping = false;
  }, (fadeSec + 0.1) * 1000);
}

export function playHoverSound() {
  tone(660, 0.05, "sine", 0.035);
}

export function playClickSound() {
  tone(440, 0.07, "sine", 0.045);
  setTimeout(() => tone(554.37, 0.09, "sine", 0.04), 35);
}

export function playTransitionSound() {
  tone(196, 0.2, "sine", 0.06);
  setTimeout(() => tone(293.66, 0.22, "sine", 0.05), 80);
  setTimeout(() => tone(392, 0.28, "sine", 0.04), 160);
}
