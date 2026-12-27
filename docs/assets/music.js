'use strict';
// Background music for the book, played live by the browser. There are no recordings.
// A low drone, slow chords and sparse notes are chosen from each chapter's own scale,
// so the music never repeats. The scales are moods, not reconstructions of ancient music.
const Music = {
  //        root Hz, scale in semitones, lead voice, average seconds between notes
  moods: {
    top: [73.42, [0, 2, 5, 7, 9], 'bowl', 4.2], foundations: [55, [0, 3, 5, 7, 10], 'flute', 5],
    sumer: [73.42, [0, 1, 4, 5, 7, 8, 10], 'string', 3.2], egypt: [82.41, [0, 2, 3, 7, 8], 'flute', 4.6],
    babylon: [65.41, [0, 1, 4, 5, 7, 8, 11], 'string', 3], alphabet: [73.42, [0, 2, 3, 5, 7, 9, 10], 'string', 3],
    judea: [82.41, [0, 1, 4, 5, 7, 8, 10], 'string', 3.8], persia: [73.42, [0, 1, 3, 5, 7, 8, 10], 'string', 2.8],
    india: [69.3, [0, 2, 4, 7, 9], 'string', 2.6], china: [65.41, [0, 2, 4, 7, 9], 'string', 3.2],
    japan: [73.42, [0, 1, 5, 7, 8], 'flute', 4.8], web: [65.41, [0, 2, 4, 7, 9, 11], 'bowl', 3],
    tools: [65.41, [0, 2, 3, 7, 9], 'string', 3], spirit: [73.42, [0, 2, 4, 7, 9], 'bowl', 4.4],
    ai: [65.41, [0, 2, 4, 6, 7, 9, 11], 'bell', 2.2], contact: [55, [0, 2, 6, 7, 11], 'bowl', 5],
    finish: [73.42, [0, 2, 5, 7, 9], 'bowl', 4],
  },

  // Works on a live or an offline audio context, so the music can be measured in tests.
  engine(ctx, random = Math.random) {
    const node = (type, set = {}, to) => { const n = ctx['create' + type](); for (const k in set) n[k]?.setValueAtTime ? n[k].value = set[k] : n[k] = set[k]; to && n.connect(to); return n; };
    const limit = node('DynamicsCompressor', {threshold: -16, ratio: 5, attack: .02, release: .4}, ctx.destination);
    const out = node('Gain', {gain: 0}, limit);
    const len = ctx.sampleRate * 4.5 | 0, room = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = room.getChannelData(c); let low = 0; for (let i = 0; i < len; i++) { const k = i / len; low += (random() * 2 - 1 - low) * (.55 - .47 * k); d[i] = low * (1 - k) ** 2.6; } }
    const hall = ctx.createConvolver(); hall.buffer = room; hall.connect(node('Gain', {gain: .75}, out));

    const pick = a => a[random() * a.length | 0];
    const hz = (m, step) => { const s = m[1], n = s.length, o = Math.floor(step / n); return m[0] * 2 ** (o + s[((step % n) + n) % n] / 12); };
    const env = (t, peak, a, d, to) => { const g = node('Gain', {gain: 0}, to); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); return g; };
    const osc = (type, f, t, end, to) => { const o = node('Oscillator', {type, frequency: f}, to); o.start(t); o.stop(end); return o; };

    // One lead note. v is loudness from 0 to 1.
    const note = (bus, kind, f, t, v = .5) => {
      const pan = node('StereoPanner', {pan: random() * 1.2 - .6}); pan.connect(node('Gain', {gain: 1}, bus)); pan.connect(node('Gain', {gain: 1.5}, bus.wet));
      if (kind === 'flute') {
        const d = 2.6 + random() * 1.6, lp = node('BiquadFilter', {type: 'lowpass', frequency: f * 3.2}, pan), g = node('Gain', {gain: 0}, lp);
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * .15, t + .5); g.gain.setValueAtTime(v * .15, t + d * .5); g.gain.linearRampToValueAtTime(0, t + d);
        const a = osc('triangle', f, t, t + d, g); a.frequency.setValueAtTime(f * .985, t); a.frequency.linearRampToValueAtTime(f, t + .28);
        const depth = node('Gain', {gain: 0}, a.frequency); depth.gain.setValueAtTime(0, t + .8); depth.gain.linearRampToValueAtTime(f * .007, t + 1.8); osc('sine', 4.6, t, t + d, depth);
      } else if (kind === 'string') {
        const lp = node('BiquadFilter', {type: 'lowpass', Q: .6}, pan); lp.frequency.setValueAtTime(Math.min(f * 7, 5200), t); lp.frequency.exponentialRampToValueAtTime(f * 1.3, t + 1.2);
        osc('triangle', f, t, t + 3.2, env(t, v * .24, .006, 3, lp)); osc('sawtooth', f * 1.002, t, t + 1.6, env(t, v * .05, .004, 1.4, lp));
      } else {
        // Struck metal: partials that are not whole multiples, each fading at its own speed.
        const parts = kind === 'bell' ? [[1, .2, 3], [2.01, .08, 2], [3.98, .035, 1]] : [[1, .2, 7], [2.71, .07, 4.5], [5.15, .02, 2.2]];
        for (const [r, a, d] of parts) { osc('sine', f * r, t, t + d + .1, env(t, v * a, kind === 'bell' ? .008 : .03, d, pan)); if (r === 1) osc('sine', f * 1.003, t, t + d + .1, env(t, v * a * .6, .04, d, pan)); }
      }
    };

    // Starts one mood. Returns fill(until) to schedule notes ahead, touch() and stop().
    const start = (id, t0) => {
      const m = Music.moods[id] || Music.moods.top, bus = node('Gain', {gain: 0}, out); bus.wet = node('Gain', {gain: .9}, hall);
      const all = [bus, bus.wet], live = [];
      bus.gain.setValueAtTime(0, t0); bus.gain.linearRampToValueAtTime(1, t0 + 3);
      // Drone: root and fifth, breathing slowly.
      const lp = node('BiquadFilter', {type: 'lowpass', frequency: 420, Q: .4}, bus); lp.connect(bus.wet);
      [[1, .045, 'triangle'], [1.004, .035, 'triangle'], [2, .045, 'sine'], [m[1].includes(7) ? 2.997 : 4, .032, 'sine']].forEach(([r, a, type], i) => {
        const g = node('Gain', {gain: a}, lp), o = node('Oscillator', {type, frequency: m[0] * r}, g); o.start(t0); live.push(o);
        const sway = node('Gain', {gain: a * .45}, g.gain), s = node('Oscillator', {frequency: .031 + i * .017}, sway); s.start(t0); live.push(s);
      });
      let next = t0 + 1.5, chord = t0 + .5, step = m[1].length * 2 + 2;
      const n = m[1].length;
      const fill = until => {
        while (chord < until) {
          const base = n + pick([0, 0, 2, 3, n - 2]), d = 11;
          [0, 2, 4].forEach((k, i) => { const g = node('Gain', {gain: 0}, bus.wet), t = chord + i * .7; g.connect(bus); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.036, t + 4); g.gain.linearRampToValueAtTime(0, t + d); const f = hz(m, base + k); osc('sine', f, t, t + d, g); osc('triangle', f * 1.004, t, t + d, node('Gain', {gain: .35}, g)); });
          chord += 9.5;
        }
        while (next < until) {
          // Short phrases that wander by step, then a breath.
          const long = random() < .35;
          step = Math.max(n * 2 - 1, Math.min(n * 3 + 3, step + pick([-2, -1, -1, 1, 1, 2])));
          note(bus, m[2], hz(m, step), next, .45 + random() * .4);
          next += m[3] * (long ? 1.5 + random() : .35 + random() * .5);
        }
      };
      const touch = (k = 0) => note(bus, m[2] === 'flute' ? 'bowl' : m[2], hz(m, n * 2 + (k * n | 0)), ctx.currentTime + .01, .5);
      const stop = t => {
        bus.gain.cancelScheduledValues(t); bus.gain.setValueAtTime(bus.gain.value, t); bus.gain.linearRampToValueAtTime(0, t + 2.5);
        bus.wet.gain.setValueAtTime(bus.wet.gain.value, t); bus.wet.gain.linearRampToValueAtTime(0, t + 2.5);
        live.forEach(o => o.stop(t + 2.6)); setTimeout(() => all.forEach(x => x.disconnect()), 8000);
      };
      return {fill, touch, stop};
    };
    return {out, start};
  },
};

document.addEventListener('DOMContentLoaded', () => {
  const btns = D.$$('[data-music]'), vol = D.$('#volume'), Ctx = window.AudioContext || window.webkitAudioContext;
  if (!btns.length || !Ctx) return;
  btns.forEach(b => b.hidden = false);
  const key = 'durant-music', saved = (() => { try { return JSON.parse(localStorage.getItem(key)) || {}; } catch { return {}; } })();
  let ctx, eng, now, on = false, level = saved.level ?? .7, timer, last = 0;
  vol.value = level * 100;
  const save = () => { try { localStorage.setItem(key, JSON.stringify({on, level})); } catch {} };
  const mood = () => D.$('.leaf.on')?.id || 'top';
  const loud = s => { if (!eng) return; const g = eng.out.gain, t = ctx.currentTime; g.cancelScheduledValues(t); g.setTargetAtTime(on ? level * (window.speechSynthesis?.speaking ? .22 : .95) : 0, t, s); };
  const play = () => { now?.stop(ctx.currentTime); now = eng.start(mood(), ctx.currentTime + .05); now.id = mood(); now.fill(ctx.currentTime + 3); };
  const paint = () => btns.forEach(b => { b.setAttribute('aria-pressed', on); D.$('span', b).textContent = on ? 'Music on' : b.dataset.music || 'Music'; });
  const set = v => {
    on = v; paint(); save(); clearInterval(timer); removeEventListener('pointerdown', wake); removeEventListener('keydown', wake);
    if (!on) { loud(.35); setTimeout(() => { if (!on) { now?.stop(ctx.currentTime); now = null; ctx?.suspend(); } }, 1600); return; }
    if (!ctx) { ctx = new Ctx(); eng = Music.engine(ctx); }
    ctx.resume(); if (!now) play(); loud(.8);
    timer = setInterval(() => { if (ctx.state !== 'running') return; now.fill(ctx.currentTime + 3); loud(.5); }, 1000);
  };
  // Browsers only allow sound after a touch, so a returning reader's music waits for the first one.
  const wake = e => { if (!e.target.closest?.('[data-music]')) set(true); };
  paint();
  if (saved.on) { addEventListener('pointerdown', wake); addEventListener('keydown', wake); }
  btns.forEach(b => b.addEventListener('click', () => set(!on)));
  vol.addEventListener('input', () => { level = vol.value / 100; save(); loud(.1); });
  addEventListener('leaf-change', () => { if (on && now?.id !== mood()) play(); });
  document.addEventListener('visibilitychange', () => { if (on && ctx) document.hidden ? ctx.suspend() : ctx.resume(); });
  // Touching a scene answers with one soft note from the same scale.
  const answer = k => { const t = performance.now(); if (!on || !now || t - last < 170) return; last = t; now.touch(k); };
  document.addEventListener('pointerdown', e => { if (e.target.closest('.stage')) answer(1 - e.clientY / innerHeight); });
  document.addEventListener('input', e => { if (e.target.matches('.stage input[type=range], #river-t')) answer((e.target.value - e.target.min) / (e.target.max - e.target.min || 1)); });
  addEventListener('progress-change', () => { if (on && now) [0, .4, .8].forEach((k, i) => setTimeout(() => now?.touch(k), i * 260)); });
});
