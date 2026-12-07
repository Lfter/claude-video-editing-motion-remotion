/** Original deterministic score and effects. No recordings or samples are read. */
import fs from 'node:fs';
import path from 'node:path';

const sampleRate = 48_000;
const duration = 30;
const length = sampleRate * duration;
const left = new Float64Array(length);
const right = new Float64Array(length);
const TAU = Math.PI * 2;
const beat = 0.5;
let seed = 0x31f4c2b7;
const noise = () => {
  seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5;
  return ((seed >>> 0) / 0x100000000) * 2 - 1;
};
const hz = (midi) => 440 * 2 ** ((midi - 69) / 12);
const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));

function add(start, seconds, gain, pan, synth) {
  const first = Math.max(0, Math.round(start * sampleRate));
  const end = Math.min(length, Math.round((start + seconds) * sampleRate));
  const l = Math.cos((clamp(pan, -1, 1) + 1) * Math.PI / 4) * gain;
  const r = Math.sin((clamp(pan, -1, 1) + 1) * Math.PI / 4) * gain;
  for (let i = first; i < end; i++) {
    const t = (i - first) / sampleRate;
    const value = synth(t, seconds);
    left[i] += value * l; right[i] += value * r;
  }
}

function pluck(start, midi, gain = 0.07, pan = 0, seconds = 0.5) {
  const freq = hz(midi);
  add(start, seconds, gain, pan, (t) => {
    const env = (1 - Math.exp(-t * 900)) * Math.exp(-t * 8.5);
    const tine = Math.sin(TAU * freq * t + 1.9 * Math.sin(TAU * freq * 2 * t) * Math.exp(-t * 24));
    return env * (0.78 * tine + 0.22 * Math.sin(TAU * freq * t));
  });
  add(start + 0.17, seconds, gain * 0.19, -pan, (t) => Math.sin(TAU * freq * t) * (1 - Math.exp(-t * 600)) * Math.exp(-t * 10));
}

function bass(start, midi, gain = 0.1) {
  const freq = hz(midi);
  add(start, 0.43, gain, 0, (t, d) => {
    const env = (1 - Math.exp(-t * 500)) * Math.exp(-t * 7) * Math.min(1, (d - t) * 40);
    return env * (Math.sin(TAU * freq * t) + 0.18 * Math.sin(TAU * freq * 2 * t));
  });
}

function kick(start, gain = 0.09) {
  add(start, 0.18, gain, 0, (t) => {
    const phase = TAU * (52 * t + 67 * (1 - Math.exp(-t * 38)) / 38);
    return Math.sin(phase) * Math.exp(-t * 27) + noise() * Math.exp(-t * 250) * 0.08;
  });
}

function tap(start, gain = 0.04, pan = 0) {
  add(start, 0.075, gain, pan, (t) => (Math.sin(TAU * 1480 * t) * 0.55 + noise() * 0.45) * Math.exp(-t * 85));
}

function hat(start, gain = 0.014, pan = 0.2) {
  let previous = 0;
  add(start, 0.06, gain, pan, (t) => {
    const n = noise(); const high = n - previous; previous = n;
    return high * Math.exp(-t * 100);
  });
}

function whoosh(start, seconds = 0.26, pan = 0, gain = 0.055, rising = true) {
  let low = 0;
  add(start, seconds, gain, pan, (t, d) => {
    const u = t / d; const n = noise();
    low += (n - low) * (0.05 + 0.3 * (rising ? u : 1 - u));
    return (n * 0.18 + low * 1.8) * Math.sin(Math.PI * u) ** 1.7;
  });
}

function bleep(start, from, to, gain = 0.06, seconds = 0.14, pan = 0) {
  add(start, seconds, gain, pan, (t, d) => {
    const phase = TAU * (from * t + (to - from) * t * t / (2 * d));
    return Math.sin(phase) * (1 - Math.exp(-t * 1200)) * Math.exp(-t * 24) * Math.min(1, (d - t) * 100);
  });
}

// Original 15-bar, 120 BPM cue in D major, sparse around UI actions.
// The note sequences and synthesis below are authored specifically for this project.
const chords = [
  {root: 38, notes: [62, 66, 69, 73]},
  {root: 35, notes: [59, 62, 66, 69]},
  {root: 31, notes: [59, 62, 66, 67]},
  {root: 33, notes: [61, 64, 66, 69]},
];
const melody = [
  [74, null, 78, 81, null, 78, 76, null],
  [78, null, 74, 73, null, 71, 74, null],
  [74, 78, null, 79, null, 78, 74, null],
  [73, null, 76, 78, null, 76, 73, null],
];
for (let bar = 0; bar < 15; bar++) {
  const start = bar * 4 * beat;
  const chord = chords[bar % chords.length];
  const opening = bar === 0 ? 0.55 : 1;
  const section = bar >= 13 ? 0.74 : 1;
  for (let b = 0; b < 4; b++) {
    bass(start + b * beat, chord.root + (b === 2 ? 12 : 0), 0.09 * opening * section);
    if (b === 0 || b === 2) kick(start + b * beat, 0.075 * opening * section);
    if (b === 1 || b === 3) tap(start + b * beat, 0.032 * opening * section, -0.13);
    hat(start + b * beat + beat * 0.5, 0.012 * section, b % 2 ? -0.25 : 0.25);
  }
  chord.notes.forEach((note, i) => pluck(start + 0.045 * i, note, 0.026 * section, (i - 1.5) * 0.32, 0.85));
  melody[bar % melody.length].forEach((note, i) => {
    if (note !== null && !(bar === 0 && i < 4)) {
      pluck(start + i * beat * 0.5, note, 0.044 * section, Math.sin((bar * 8 + i) * 0.7) * 0.35, 0.46);
    }
  });
}

// Independently synthesized effects aligned with the editable operations.
[2.5, 3, 3.6, 4.2].forEach((at, i) => {
  whoosh(at - 0.16, 0.22, (i - 1.5) * 0.22, 0.06);
  tap(at + 0.04, 0.055, (i - 1.5) * 0.22);
});
tap(6.3, 0.12, -0.2); tap(6.37, 0.075, 0.15);
add(7.6, 0.4, 0.1, 0.15, (t) => (Math.sin(TAU * 412 * t) + 0.42 * Math.sin(TAU * 709 * t) + 0.24 * Math.sin(TAU * 1123 * t)) * Math.exp(-t * 15));
whoosh(9.12, 0.35, -0.3, 0.08); bleep(9.3, 510, 890, 0.075, 0.15, -0.15);
whoosh(10.32, 0.34, 0.3, 0.075); bleep(10.5, 680, 1010, 0.06, 0.16, 0.25);
for (let i = 0; i < 9; i++) tap(12.2 + i * 0.075, 0.042, -0.12 + (i % 3) * 0.12);
bleep(13.6, 810, 390, 0.09, 0.19, -0.15);
[15.6, 16.8, 19.5].forEach((at, i) => {
  whoosh(at - 0.14, 0.28, 0.38, 0.043);
  bleep(at, 520 + i * 100, 780 + i * 110, 0.05, 0.18, 0.38);
});
for (let i = 0; i < 8; i++) tap(21 + i * 0.25, i % 2 === 0 ? 0.045 : 0.028, Math.sin(i) * 0.25);
[74, 78, 81].forEach((note, i) => pluck(23.8 + i * 0.065, note, 0.09, (i - 1) * 0.2, 0.6));
add(25.4, 0.36, 0.16, 0.1, (t) => Math.sin(TAU * (190 * t + 310 * (1 - Math.exp(-t * 22)) / 22)) * Math.exp(-t * 16));
whoosh(26.34, 0.4, 0, 0.09);
[74, 78, 81, 86].forEach((note, i) => pluck(26.6 + i * 0.09, note, 0.09, (i - 1.5) * 0.22, 0.8));
[74, 81, 86].forEach((note, i) => pluck(29.4 + i * 0.055, note, 0.06, (i - 1) * 0.2, 0.5));

// Peak normalization to 0.84, short start fade and 0.4 second closing fade.
let peak = 0;
for (let i = 0; i < length; i++) peak = Math.max(peak, Math.abs(left[i]), Math.abs(right[i]));
const normalization = Math.min(1.8, 0.84 / Math.max(peak, 0.001));
const pcm = Buffer.alloc(44 + length * 4);
pcm.write('RIFF', 0); pcm.writeUInt32LE(pcm.length - 8, 4); pcm.write('WAVE', 8);
pcm.write('fmt ', 12); pcm.writeUInt32LE(16, 16); pcm.writeUInt16LE(1, 20);
pcm.writeUInt16LE(2, 22); pcm.writeUInt32LE(sampleRate, 24); pcm.writeUInt32LE(sampleRate * 4, 28);
pcm.writeUInt16LE(4, 32); pcm.writeUInt16LE(16, 34); pcm.write('data', 36); pcm.writeUInt32LE(length * 4, 40);
for (let i = 0; i < length; i++) {
  const t = i / sampleRate;
  const fade = Math.min(1, t / 0.025, (duration - t) / 0.4);
  pcm.writeInt16LE(Math.round(clamp(left[i] * normalization * fade, -0.89, 0.89) * 32767), 44 + i * 4);
  pcm.writeInt16LE(Math.round(clamp(right[i] * normalization * fade, -0.89, 0.89) * 32767), 46 + i * 4);
}
const projectRoot = path.resolve(path.dirname(process.argv[1]), '..');
const output = path.join(projectRoot, 'public', 'soundtrack.wav');
fs.mkdirSync(path.dirname(output), {recursive: true});
fs.writeFileSync(output, pcm);
console.log('soundtrack.wav · 30.0s');
