// Web Audio 互動音樂與音效引擎 + 廣東話語音朗讀

let audioCtx = null;
let sfxEnabled = true;

export const NOTE_FREQS = {
  Do: 261.63,   // C4
  Re: 293.66,   // D4
  Mi: 329.63,   // E4
  Fa: 349.23,   // F4
  Sol: 392.00,  // G4
  La: 440.00,   // A4
  Ti: 493.88,   // B4
  Do2: 523.25   // C5
};

export const NOTE_LIST = [
  { id: 'Do', label: 'Do', num: '1', color: '#ef4444' },
  { id: 'Re', label: 'Re', num: '2', color: '#f97316' },
  { id: 'Mi', label: 'Mi', num: '3', color: '#eab308' },
  { id: 'Fa', label: 'Fa', num: '4', color: '#22c55e' },
  { id: 'Sol', label: 'Sol', num: '5', color: '#06b6d4' },
  { id: 'La', label: 'La', num: '6', color: '#3b82f6' },
  { id: 'Ti', label: 'Ti', num: '7', color: '#8b5cf6' },
  { id: 'Do2', label: '高音Do', num: '1̇', color: '#ec4899' }
];

function getCtx() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) audioCtx = new AudioContextClass();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export function setSfxEnabled(enabled) {
  sfxEnabled = enabled;
}

export function isSfxEnabled() {
  return sfxEnabled;
}

export function playNote(noteId, duration = 0.45, force = false) {
  if (!sfxEnabled && !force) return;
  const ctx = getCtx();
  if (!ctx) return;
  const freq = NOTE_FREQS[noteId] || 261.63;
  const now = ctx.currentTime;

  const osc = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq, now);
  osc2.type = 'sine';
  osc2.frequency.setValueAtTime(freq * 2, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.32, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  const g2 = ctx.createGain();
  g2.gain.setValueAtTime(0.08, now);

  osc.connect(gain);
  osc2.connect(g2);
  g2.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc2.start(now);
  osc.stop(now + duration + 0.05);
  osc2.stop(now + duration + 0.05);
}

export function playMelody(notes, intervalMs = 360) {
  notes.forEach((n, idx) => {
    setTimeout(() => playNote(n, 0.35, true), idx * intervalMs);
  });
}

export function playDrum(accent = false) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = accent ? 'sine' : 'triangle';
  osc.frequency.setValueAtTime(accent ? 160 : 280, now);
  osc.frequency.exponentialRampToValueAtTime(accent ? 52 : 120, now + 0.14);

  gain.gain.setValueAtTime(accent ? 0.55 : 0.28, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.2);
}

export function playInstrumentPreview(family) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  if (family === 'percussion') {
    playDrum(true);
    setTimeout(() => playDrum(false), 180);
    setTimeout(() => playDrum(true), 360);
    return;
  }
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  if (family === 'plucked') {
    // 撥弦（古箏／結他感）
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(392, now);
    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
  } else if (family === 'wind') {
    // 吹管（笛子感）
    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.33, now);
    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.22, now + 0.08);
    gain.gain.linearRampToValueAtTime(0.001, now + 0.55);
  } else {
    // 拉弦（二胡／小提琴感）
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(440, now);
    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.15);
    gain.gain.linearRampToValueAtTime(0.001, now + 0.6);
  }
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.62);
}

export function playSfx(type) {
  if (!sfxEnabled) return;
  const ctx = getCtx();
  if (!ctx) return;
  if (type === 'correct') {
    playNote('Do2', 0.16);
    setTimeout(() => playNote('Mi', 0.16), 70);
    setTimeout(() => playNote('Sol', 0.25), 140);
  } else if (type === 'wrong') {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(210, now);
    osc.frequency.linearRampToValueAtTime(140, now + 0.22);
    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.26);
  } else if (type === 'win') {
    ['Do', 'Mi', 'Sol', 'Do2'].forEach((n, i) => {
      setTimeout(() => playNote(n, 0.35), i * 120);
    });
  } else if (type === 'splash') {
    playNote('Sol', 0.14);
    setTimeout(() => playNote('Do2', 0.22), 90);
  }
}

export function speakCantonese(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const clean = text.replace(/[🎵🥁🎻🎨🖼️⭐🔥🏅]/g, '');
  const utter = new SpeechSynthesisUtterance(clean);
  utter.lang = 'zh-HK';
  utter.rate = 0.95;
  window.speechSynthesis.speak(utter);
}
