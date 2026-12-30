'use strict';
// Narration and music for the book. Everything here is a recording in assets/audio, made by the scripts in tools/audio.
// Nothing downloads until the reader asks for sound.

// The passages the narrator reads, in order. tools/audio/text.mjs uses the same list, so the marks stay in step.
D.passages = leaf => D.$$('h2,.lead,.prose>*,.voice blockquote,.voice figcaption,.age h3,.age p,.people dt,.people dd,.link h3,.link p,.since p', leaf);

document.addEventListener('DOMContentLoaded', () => {
  const Ctx = window.AudioContext || window.webkitAudioContext, dock = D.$('#sound');
  if (!dock || !Ctx) return;
  const el = id => D.$('#' + id), toggles = D.$$('[data-music]'), listens = D.$$('.listen'), opener = el('sound-btn');
  const key = 'durant-music', saved = (() => { try { return JSON.parse(localStorage.getItem(key)) || {}; } catch { return {}; } })();
  const state = {on: false, level: saved.level ?? .75, voice: saved.voice ?? .9, rate: saved.rate ?? 1, flow: saved.flow ?? false};
  const save = () => { try { localStorage.setItem(key, JSON.stringify(state)); } catch {} };
  const file = name => `../assets/audio/${BOOK.audio}${name}.m4a`;
  const here = () => D.$('.leaf.on')?.id || 'top', chapters = BOOK.chapters.map(c => c.id);
  const clock = s => `${s / 60 | 0}:${String(s % 60 | 0).padStart(2, '0')}`;
  [...toggles, ...listens, opener].forEach(b => b.hidden = false);

  let ctx, musicBus, voiceBus, deck, chimes, last = 0, sleep;
  const talk = new Audio(); talk.preload = 'none';
  const speaking = () => !talk.paused && !talk.ended;
  const loud = v => v ** 1.6;             // even steps for the ear
  const wake = () => {
    clearTimeout(sleep);
    if (!ctx) {
      ctx = new Ctx();
      musicBus = ctx.createGain(); voiceBus = ctx.createGain(); musicBus.gain.value = 0;
      musicBus.connect(ctx.destination); voiceBus.connect(ctx.destination);
      ctx.createMediaElementSource(talk).connect(voiceBus);
    }
    ctx.resume(); mix(.1);
  };
  // The music steps back while the narrator speaks.
  const mix = (ease = .5) => {
    if (!ctx) return;
    const t = ctx.currentTime;
    musicBus.gain.cancelScheduledValues(t); musicBus.gain.setTargetAtTime(state.on ? loud(state.level) * (speaking() ? .4 : 1) : 0, t, ease);
    voiceBus.gain.cancelScheduledValues(t); voiceBus.gain.setTargetAtTime(loud(state.voice) * 1.15, t, .06);
  };
  const rest = () => { clearTimeout(sleep); sleep = setTimeout(() => { if (!state.on && !speaking()) ctx?.suspend(); }, 4000); };
  const say = text => { el('sound-note').textContent = text; };

  // Music: one recorded piece per chapter, cross-faded when the page turns.
  const fade = (d, to, s) => { const g = d.gain.gain, t = ctx.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(to, t + s); };
  const drop = d => { if (!d) return; fade(d, 0, 2.5); setTimeout(() => { d.a.pause(); d.a.removeAttribute('src'); d.a.load(); d.gain.disconnect(); }, 2700); };
  const play = () => {
    const id = here() === 'finish' ? 'top' : here();
    if (deck?.id === id) { deck.a.play().catch(() => {}); return; }
    drop(deck);
    const a = new Audio(file(id)), gain = ctx.createGain(); a.loop = true; gain.gain.value = 0;
    ctx.createMediaElementSource(a).connect(gain); gain.connect(musicBus);
    const d = deck = {id, a, gain};
    a.addEventListener('error', () => { if (deck === d) say('The music could not be loaded. Check your connection and try again.'); });
    a.play().then(() => { if (deck === d) fade(d, 1, 2); }).catch(() => {});
    chimes = null;
    fetch(file(id + '-touch')).then(r => r.ok ? r.arrayBuffer() : Promise.reject()).then(b => ctx.decodeAudioData(b)).then(b => { if (deck === d) chimes = b; }).catch(() => {});
  };
  const music = v => {
    state.on = v; save(); removeEventListener('pointerdown', first); removeEventListener('keydown', first);
    if (v) { if (!state.level) { state.level = .75; save(); } say(''); wake(); play(); mix(.8); }
    else if (ctx) { mix(.3); setTimeout(() => { if (!state.on) deck?.a.pause(); }, 1500); rest(); }
    paint();
  };
  // Browsers only allow sound after a touch, so a returning reader's music waits for the first one.
  const first = e => { if (!e.target.closest?.('[data-music]')) music(true); };

  // Narration: the passage being read is marked, and followed down the page.
  let id = null, cues = [], at = -1, marks = [], moved = -1e4;
  ['wheel', 'touchmove'].forEach(k => addEventListener(k, () => moved = performance.now(), {passive: true}));
  const mark = i => {
    if (i === at) return;
    at = i; marks.forEach(x => x.classList.remove('reading')); marks = [];
    if (i < 0) return;
    marks = D.passages(document.getElementById(id)).slice(cues[i][1], cues[i][1] + cues[i][2]);
    marks.forEach(x => x.classList.add('reading'));
    const r = marks[marks.length - 1].getBoundingClientRect(), top = marks[0].getBoundingClientRect().top;
    if ((r.bottom > innerHeight - dock.offsetHeight - 30 || top < 70) && performance.now() - moved > 5000) scrollBy({top: top - innerHeight * .28, behavior: D.calm ? 'auto' : 'smooth'});
  };
  const voice = c => BOOK.voice?.[c];
  const load = c => {
    if (id === c) return;
    mark(-1); id = c; talk.pause();
    if (c && voice(c)) { cues = voice(c).cues; talk.src = file(c + '-voice'); talk.playbackRate = talk.defaultPlaybackRate = state.rate; }
    else { id = null; talk.removeAttribute('src'); }
    paint();
  };
  const listen = c => {
    if (c === id && speaking()) { talk.pause(); return; }
    if (!voice(c)) return;
    say(''); wake(); load(c); if (talk.ended) talk.currentTime = 0;
    open(true); talk.play().catch(e => { if (e.name !== 'AbortError') say('The narration could not be loaded. Check your connection and try again.'); });
  };
  const tick = () => {
    const d = id ? voice(id).seconds : 0, t = talk.currentTime || 0;
    el('talk-t').max = d; if (!el('talk-t').matches(':active')) el('talk-t').value = t;
    el('talk-t').setAttribute('aria-valuetext', `${clock(t)} of ${clock(d)}`);
    el('talk-time').textContent = d ? `${clock(t)} / ${clock(d)}` : '';
    if (id && (speaking() || at >= 0)) mark(talk.ended ? -1 : cues.findLastIndex ? cues.findLastIndex(c => c[0] <= t + .15) : cues.filter(c => c[0] <= t + .15).length - 1);
  };
  ['play', 'pause', 'ended'].forEach(k => talk.addEventListener(k, () => { mix(k === 'play' ? .25 : .9); if (k !== 'play') rest(); paint(); tick(); }));
  ['timeupdate', 'seeked'].forEach(k => talk.addEventListener(k, tick));
  // Read on: when a chapter is finished the page turns, and the narrator goes on.
  talk.addEventListener('ended', () => { const c = state.flow && id && id === here() && chapters[chapters.indexOf(id) + 1]; if (c) setTimeout(() => { if (state.flow && talk.ended && id === here()) start(c); }, 1600); });
  const jump = s => { if (!id) load(target()); moved = -1e4; talk.currentTime = D.clamp((talk.currentTime || 0) + s, 0, id ? voice(id).seconds : 0); tick(); };

  const target = () => id || (voice(here()) ? here() : chapters.find(voice));
  const paint = () => {
    toggles.forEach(b => { b.setAttribute('aria-pressed', state.on); D.$('span', b).textContent = b.dataset.music ? state.on ? 'Music on' : b.dataset.music : state.on ? 'Music on' : 'Music off'; });
    el('talk-flow').setAttribute('aria-pressed', state.flow);
    listens.forEach(b => { const me = b.dataset.listen === id; b.setAttribute('aria-pressed', me && speaking()); b.textContent = me && speaking() ? 'Pause narration' : me && talk.currentTime > 0 && !talk.ended ? 'Resume narration' : 'Listen to this chapter'; });
    const c = target(), i = chapters.indexOf(c), nxt = talk.ended && id && chapters[chapters.indexOf(id) + 1];
    el('talk').dataset.on = speaking() ? 1 : ''; el('talk').setAttribute('aria-label', speaking() ? 'Pause narration' : 'Play narration');
    el('talk-name').textContent = c ? `${i + 1}. ${BOOK.chapters[i].short}` : '';
    el('talk-next').hidden = !nxt; if (nxt) el('talk-next').textContent = `Next: ${BOOK.chapters[i + 1].short}`;
    opener.dataset.live = state.on || speaking() ? 1 : '';
    for (const [k, v] of [['vol-voice', state.voice], ['vol-music', state.level]]) { el(k).value = Math.round(v * 100); el(k).style.setProperty('--v', v * 100 + '%'); el(k + '-out').textContent = Math.round(v * 100) + '%'; }
    el('talk-rate').value = state.rate;
    el('talk-back').disabled = el('talk-on').disabled = !c;
    if ('mediaSession' in navigator && id) navigator.mediaSession.metadata = new MediaMetadata({title: BOOK.chapters[i].short, album: BOOK.title});
  };
  const open = v => { dock.hidden = !v; opener.setAttribute('aria-expanded', v); document.documentElement.classList.toggle('docked', v); if (v) { paint(); tick(); } };

  opener.addEventListener('click', () => open(dock.hidden));
  el('sound-close').addEventListener('click', () => { open(false); opener.focus(); });
  toggles.forEach(b => b.addEventListener('click', () => { music(!state.on); if (b.dataset.music && state.on) open(true); }));
  listens.forEach(b => b.addEventListener('click', () => listen(b.dataset.listen)));
  const start = c => { if (here() === c) return listen(c); addEventListener('leaf-change', () => setTimeout(() => listen(c), 60), {once: true}); location.hash = c; };
  el('talk').addEventListener('click', () => { const c = target(); if (c) start(c); });
  el('talk-back').addEventListener('click', () => jump(-15)); el('talk-on').addEventListener('click', () => jump(15));
  el('talk-flow').addEventListener('click', () => { state.flow = !state.flow; save(); paint(); say(state.flow ? 'After this chapter the page turns by itself, and the reading goes on.' : 'The reading stops at the end of the chapter.'); });
  // The buttons on a headset or a locked phone.
  if ('mediaSession' in navigator) for (const [k, f] of [['play', () => listen(target())], ['pause', () => talk.pause()], ['seekbackward', () => jump(-15)], ['seekforward', () => jump(15)], ['nexttrack', () => { const c = chapters[chapters.indexOf(target()) + 1]; if (c) start(c); }], ['previoustrack', () => { const c = chapters[chapters.indexOf(target()) - 1]; if (c) start(c); }]]) try { navigator.mediaSession.setActionHandler(k, f); } catch {}
  el('talk-next').addEventListener('click', () => { const c = chapters[chapters.indexOf(id) + 1]; if (c) start(c); });
  el('talk-t').addEventListener('input', e => { if (!id) { load(target()); } moved = -1e4; talk.currentTime = +e.target.value; });
  el('talk-rate').addEventListener('change', e => { state.rate = +e.target.value; talk.playbackRate = talk.defaultPlaybackRate = state.rate; save(); });
  el('vol-voice').addEventListener('input', e => { state.voice = e.target.value / 100; save(); mix(.05); paint(); });
  // Raising the music slider while the music is off turns it on.
  el('vol-music').addEventListener('input', e => { state.level = e.target.value / 100; save(); mix(.05); paint(); });
  el('vol-music').addEventListener('change', () => { if (!state.on && state.level) music(true); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !dock.hidden && dock.contains(document.activeElement)) { open(false); opener.focus(); } });
  addEventListener('leaf-change', () => { if (id && id !== here()) load(null); if (state.on && ctx) play(); paint(); tick(); });
  document.addEventListener('visibilitychange', () => { if (!ctx || speaking()) return; if (document.hidden) { deck?.a.pause(); ctx.suspend(); } else if (state.on) { ctx.resume(); deck?.a.play().catch(() => {}); } });

  // Touching a scene answers with one soft note in the chapter's key.
  const chime = k => {
    if (!state.on || !chimes || speaking()) return;
    const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = chimes; g.gain.value = .5; s.connect(g); g.connect(musicBus);
    s.start(0, Math.min(5, k * 6 | 0) * 2.5 + .08, 2.35);
  };
  const answer = k => { const t = performance.now(); if (t - last < 170) return; last = t; chime(k); };
  document.addEventListener('pointerdown', e => { if (e.target.closest('.stage') && !e.target.closest('[data-own-sound]')) answer(1 - e.clientY / innerHeight); });
  document.addEventListener('input', e => { if (e.target.matches('.stage input[type=range], #river-t') && !e.target.closest('[data-own-sound]')) answer((e.target.value - e.target.min) / (e.target.max - e.target.min || 1)); });
  // One recorded string, for scenes that make music themselves. It sounds even when the music is off.
  let string;
  D.pluck = (rate = 1, gain = .8) => {
    wake(); clearTimeout(sleep); rest();
    string ||= fetch(file('top-touch')).then(r => r.arrayBuffer()).then(b => ctx.decodeAudioData(b));
    return string.then(b => { const s = ctx.createBufferSource(), g = ctx.createGain(); s.buffer = b; s.playbackRate.value = rate; g.gain.value = gain * Math.max(.25, loud(state.level)); s.connect(g); g.connect(ctx.destination); s.start(0, .08, 2.35); }).catch(() => say('The note could not be loaded. Check your connection and try again.'));
  };
  // A simple sung "ah" for scenes about singing: a bright tone shaped by the resonances of an open mouth.
  // To speak another vowel, pass the resonances at its start and at its end: [[f1, f2], [f1, f2]].
  D.sing = (hz, sec = 1, gain = .5, wait = 0, vowel) => {
    wake(); clearTimeout(sleep); rest();
    const t = ctx.currentTime + wait + .03, out = ctx.createGain(), wob = ctx.createOscillator(), dep = ctx.createGain(), v = gain * Math.max(.25, loud(state.level)) * .5;
    out.gain.setValueAtTime(0, t); out.gain.linearRampToValueAtTime(v, t + Math.min(.12, sec / 4)); out.gain.setValueAtTime(v, t + sec * .8); out.gain.linearRampToValueAtTime(0, t + sec + .12); out.connect(ctx.destination);
    wob.frequency.value = 5; dep.gain.value = hz * .004; wob.connect(dep);
    const mouth = [[650, 5, 1], [1080, 7, .5], [2650, 9, .16]].map(([f, q, g], i) => { const b = ctx.createBiquadFilter(), k = ctx.createGain(); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; if (vowel && vowel[0][i]) { b.frequency.setValueAtTime(vowel[0][i], t); b.frequency.setValueAtTime(vowel[0][i], t + sec * .3); b.frequency.linearRampToValueAtTime(vowel[1][i], t + sec * .75); } k.gain.value = g * 1.6; b.connect(k); k.connect(out); return b; }), low = ctx.createBiquadFilter(), lk = ctx.createGain();
    low.type = 'lowpass'; low.frequency.value = 420; lk.gain.value = .3; low.connect(lk); lk.connect(out);
    const os = [-5, 4].map(c => { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz; o.detune.value = c; if (vowel) o.frequency.linearRampToValueAtTime(hz * .82, t + sec); dep.connect(o.frequency); [...mouth, low].forEach(b => o.connect(b)); o.start(t); o.stop(t + sec + .15); return o; });
    wob.start(t); wob.stop(t + sec + .15);
    return () => { try { out.gain.cancelScheduledValues(0); out.gain.setTargetAtTime(0, ctx.currentTime, .05); [...os, wob].forEach(o => o.stop(ctx.currentTime + .3)); } catch {} };
  };
  // A plain tone in the manner of an instrument: 'strings', 'horn' or 'piano'. cut takes away everything above so many hertz.
  D.tone = (hz, sec = .5, gain = .5, wait = 0, kind = 'piano', cut = 9000) => {
    wake(); clearTimeout(sleep); rest();
    const t = ctx.currentTime + wait + .03, out = ctx.createGain(), low = ctx.createBiquadFilter(), v = gain * Math.max(.25, loud(state.level)) * .42, bow = kind === 'strings', brass = kind === 'horn';
    low.type = 'lowpass'; low.frequency.value = Math.min(cut, bow ? 3200 : brass ? 1300 : 5200); low.connect(out); out.connect(ctx.destination); out.gain.setValueAtTime(0, t); out.gain.linearRampToValueAtTime(v, t + (bow ? .05 : brass ? .04 : .006));
    if (bow || brass) out.gain.setValueAtTime(v, t + sec * .75); else out.gain.exponentialRampToValueAtTime(v * .12, t + sec);
    out.gain.linearRampToValueAtTime(0, t + sec + .08);
    const os = (bow ? [[1, 'sawtooth', -6, .5], [1, 'sawtooth', 5, .5]] : brass ? [[1, 'sawtooth', 0, .7], [2, 'sine', 0, .3]] : [[1, 'triangle', 0, .8], [2, 'sine', 2, .28], [3, 'sine', -2, .14], [4, 'sine', 3, .07]]).map(([m, type, c, g]) => { const o = ctx.createOscillator(), k = ctx.createGain(); o.type = type; o.frequency.value = hz * m; o.detune.value = c; k.gain.value = g; o.connect(k); k.connect(low); o.start(t); o.stop(t + sec + .1); return o; });
    return () => { try { out.gain.cancelScheduledValues(0); out.gain.setTargetAtTime(0, ctx.currentTime, .03); os.forEach(o => o.stop(ctx.currentTime + .2)); } catch {} };
  };
  addEventListener('progress-change', () => [0, .4, .8].forEach((k, i) => setTimeout(() => chime(k), i * 260)));

  paint();
  if (saved.on) { addEventListener('pointerdown', first); addEventListener('keydown', first); }
});
