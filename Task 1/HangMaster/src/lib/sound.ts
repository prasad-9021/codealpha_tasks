/**
 * WebAudio sound engine — synthesised so the app ships no binary audio files.
 * Provides UI clicks, correct/wrong feedback, win/lose jingles and ambient music.
 */

import { loadSettings, saveSettings, type Settings } from "./storage";

type Cue = "click" | "correct" | "wrong" | "win" | "lose" | "hint";

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let musicTimer: number | null = null;
let settings: Settings = { muted: false, volume: 0.35 };
let initialised = false;

function ensureContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!initialised) {
    settings = loadSettings();
    initialised = true;
  }
  if (!ctx) {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
    master = ctx.createGain();
    master.gain.value = settings.muted ? 0 : settings.volume;
    master.connect(ctx.destination);
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function tone(freq: number, start: number, duration: number, type: OscillatorType, gain: number) {
  const audio = ensureContext();
  if (!audio || !master) return;
  const osc = audio.createOscillator();
  const env = audio.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, audio.currentTime + start);
  env.gain.setValueAtTime(0.0001, audio.currentTime + start);
  env.gain.exponentialRampToValueAtTime(gain, audio.currentTime + start + 0.02);
  env.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + start + duration);
  osc.connect(env);
  env.connect(master);
  osc.start(audio.currentTime + start);
  osc.stop(audio.currentTime + start + duration + 0.05);
}

const CUES: Record<Cue, () => void> = {
  click: () => tone(520, 0, 0.09, "triangle", 0.18),
  hint: () => {
    tone(700, 0, 0.1, "sine", 0.2);
    tone(980, 0.08, 0.14, "sine", 0.18);
  },
  correct: () => {
    tone(660, 0, 0.12, "sine", 0.25);
    tone(880, 0.09, 0.16, "sine", 0.22);
  },
  wrong: () => {
    tone(180, 0, 0.2, "sawtooth", 0.22);
    tone(120, 0.1, 0.25, "sawtooth", 0.18);
  },
  win: () => {
    [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.22, "triangle", 0.24));
  },
  lose: () => {
    [392, 330, 262, 196].forEach((f, i) => tone(f, i * 0.14, 0.3, "sawtooth", 0.2));
  },
};

export function play(cue: Cue) {
  if (typeof window === "undefined") return;
  if (!initialised) {
    settings = loadSettings();
    initialised = true;
  }
  if (settings.muted) return;
  CUES[cue]();
}

/** Slow arpeggiated ambient loop used as background music. */
export function startMusic() {
  if (typeof window === "undefined" || musicTimer !== null) return;
  const notes = [174.6, 220, 261.6, 329.6, 261.6, 220];
  let step = 0;
  musicTimer = window.setInterval(() => {
    if (settings.muted) return;
    tone(notes[step % notes.length], 0, 1.1, "sine", 0.06);
    tone(notes[(step + 2) % notes.length] * 2, 0.3, 0.8, "sine", 0.03);
    step += 1;
  }, 900);
}

export function stopMusic() {
  if (musicTimer !== null) {
    window.clearInterval(musicTimer);
    musicTimer = null;
  }
}

export function isMuted(): boolean {
  if (!initialised && typeof window !== "undefined") {
    settings = loadSettings();
    initialised = true;
  }
  return settings.muted;
}

export function setMuted(muted: boolean) {
  settings = { ...settings, muted };
  saveSettings(settings);
  if (master) master.gain.value = muted ? 0 : settings.volume;
}
