// Tiny WebAudio synth: every sound is oscillators, no audio files.
let ctx = null;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = "sine", vol = 0.16) {
  const ac = ensure(); if (!ac) return;
  const t = ac.currentTime + at;
  const osc = ac.createOscillator(), gain = ac.createGain();
  osc.type = type; osc.frequency.setValueAtTime(freq, t);
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(vol, t + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain).connect(ac.destination);
  osc.start(t); osc.stop(t + dur + 0.05);
}

export function soundFind(streak = 1) {
  const base = 660 + Math.min(streak, 6) * 60;
  tone(base, 0, 0.16, "triangle", 0.2);
  tone(base * 1.5, 0.07, 0.22, "triangle", 0.18);
  tone(base * 2, 0.14, 0.3, "sine", 0.12);
}

export function soundWrong() {
  tone(180, 0, 0.22, "sawtooth", 0.07);
  tone(140, 0.09, 0.26, "sawtooth", 0.07);
}

export function soundHint() {
  tone(1180, 0, 0.14, "sine", 0.14);
  tone(1560, 0.1, 0.2, "sine", 0.12);
}

export function soundTick() { tone(980, 0, 0.06, "square", 0.045); }

export function soundWin() {
  [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) =>
    tone(f, i * 0.13, 0.34, "triangle", 0.18));
}

export function soundLose() {
  [392, 330, 262, 196].forEach((f, i) => tone(f, i * 0.18, 0.34, "triangle", 0.14));
}

export function soundClick() { tone(740, 0, 0.07, "triangle", 0.08); }
