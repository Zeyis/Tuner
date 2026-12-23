// Runs the pitch and key detection code taken directly from index.html.
// Usage: node --test tests/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const helpers = script.slice(script.indexOf('const $='), script.indexOf('let library='));
const detectors = script.slice(script.indexOf('function pitch('), script.indexOf('async function importAudio'));
const { pitch, key, hz, sets, tunings, nameOf } = new Function(
  helpers + detectors + 'return {pitch,key,hz,sets,tunings,nameOf}')();

// A plucked-string-like tone: fundamental plus decaying harmonics.
const tone = (f, sr, n, amp = 0.2) => Float32Array.from({ length: n }, (_, i) =>
  amp * [1, 0.6, 0.35, 0.2].reduce((s, a, h) => s + a * Math.sin(2 * Math.PI * f * (h + 1) * i / sr), 0));
const cents = (a, b) => 1200 * Math.log2(a / b);

for (const [sr, size] of [[44100, 4096], [48000, 4096], [96000, 8192]]) {
  test(`every string of every tuning is within 3 cents at ${sr} Hz`, () => {
    sets.forEach((set, t) => set.forEach(m => {
      const err = cents(pitch(tone(hz(m), sr, size), sr), hz(m));
      assert.ok(Math.abs(err) < 3, `${tunings[t]} ${nameOf(m)}: ${err.toFixed(2)} cents`);
    }));
  });
}

test('detuned strings are reported with the right direction and size', () => {
  for (const m of sets[0]) for (const off of [-30, -10, 10, 30]) {
    const heard = pitch(tone(hz(m) * 2 ** (off / 1200), 48000, 4096), 48000);
    assert.ok(Math.abs(cents(heard, hz(m)) - off) < 3, `${nameOf(m)} ${off}`);
  }
});

test('silence is ignored', () => assert.equal(pitch(new Float32Array(4096), 48000), 0));

const chords = (list, sr, each) => {
  const out = new Float32Array(sr * each * list.length);
  list.forEach((notes, c) => notes.forEach(m => out.set(
    tone(hz(m), sr, sr * each, 0.08).map((v, i) => v + out[c * sr * each + i]), c * sr * each)));
  return out;
};

test('key detection identifies I-IV-V-I progressions', () => {
  const progression = r => [[r, r + 4, r + 7], [r + 5, r + 9, r + 12], [r + 7, r + 11, r + 14], [r, r + 4, r + 7]];
  assert.equal(key(chords(progression(48), 12000, 2), 12000, 0), 'C major');
  assert.equal(key(chords(progression(55), 12000, 2), 12000, 0), 'G major');
  assert.equal(key(new Float32Array(12000 * 8), 12000, 0), 'Unclear');
});

test('built-in melodies are used by Tabs and Vocals', () => {
  const songs = script.slice(script.indexOf('let library='), script.indexOf('const tune='));
  const { library, melodyOf } = new Function('localStorage', helpers + songs +
    script.match(/const tune=.*/)[0] + ';return {library,melodyOf:s=>{current=s;return mel()}}')({});
  for (const title of ['Amazing Grace', 'Ode to Joy', 'River Bend']) {
    const song = library.find(s => s[0] === title);
    assert.ok(Array.isArray(song[3]));
    assert.equal(melodyOf(song), song[3], title);
  }
});