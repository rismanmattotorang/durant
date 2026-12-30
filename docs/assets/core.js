'use strict';
// Shared helpers, page navigation, chapter questions and saved progress.
const D = {
  scenes: {},
  // Pictures stand still if the system asks for it, or if the reader chose so in the chapter menu.
  calm: matchMedia('(prefers-reduced-motion: reduce)').matches || (() => { try { return localStorage.getItem('durant-calm') === '1'; } catch { return false; } })(),
  $: (s, r = document) => r.querySelector(s),
  $$: (s, r = document) => [...r.querySelectorAll(s)],
  esc: s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c])),
  clamp: (v, a, b) => Math.min(b, Math.max(a, v)),
  lerp: (a, b, t) => a + (b - a) * t,
  mix(a, b, t) {
    const p = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
    const x = p(a), y = p(b);
    return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('');
  },
  // Seeded random numbers, so illustrations look the same on every visit.
  rand(seed) { return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646; },
  // Calls fn(ms since start) every frame while el is on screen.
  // With still pictures it rests until the reader touches the scene, plays out what follows, and rests again.
  loop(el, fn) {
    let on = false, id = 0, until = 0;
    const tick = t => { id = 0; if (!on) return; fn(t); if (!D.calm || t < until) id = requestAnimationFrame(tick); };
    const go = () => { if (on && !id) id = requestAnimationFrame(tick); };
    if (D.calm) {
      const box = el.closest?.('.stage,.hero') || el, long = box.matches('.hero') || box.querySelector('[data-own-sound]') || box.matches('[data-own-sound]');
      const touch = e => { if (e.type === 'pointermove' && !e.buttons) return; until = long ? Infinity : performance.now() + 12000; go(); };
      setTimeout(() => ['pointerdown', 'pointermove', 'keydown', 'input', 'click'].forEach(k => box.addEventListener(k, touch))); // later, since some scenes press their own buttons to begin
    }
    new IntersectionObserver(seen => {
      const e = seen.at(-1); // several changes can arrive together, and only the newest counts
      if (e.isIntersecting === on) return;
      on = e.isIntersecting;
      if (on) go(); else { cancelAnimationFrame(id); id = 0; }
    }).observe(el);
  },
  // Runs fn(0..1) over ms, or jumps to the end when motion is reduced.
  tween(ms, fn, done) {
    if (D.calm) { fn(1); done?.(); return () => {}; }
    let id, t0;
    const step = t => {
      t0 ??= t;
      const k = D.clamp((t - t0) / ms, 0, 1);
      fn(k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2);
      if (k < 1) id = requestAnimationFrame(step); else done?.();
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  },
  // Turns a group of buttons into a single choice. Calls fn(value) on change.
  choose(root, sel, fn, first) {
    const bs = D.$$(sel, root);
    const set = b => { bs.forEach(x => x.setAttribute('aria-pressed', x === b)); fn(b.dataset.v); };
    bs.forEach(b => b.addEventListener('click', () => set(b)));
    if (first !== null) set(bs.find(b => b.dataset.v === String(first)) || bs[0]);
    return v => set(bs.find(b => b.dataset.v === String(v)));
  },
  chips: (list, name) => list.map(([v, t]) => `<button type="button" data-${name} data-v="${v}">${t}</button>`).join(''),
  store: {
    key: `durant-book-${window.BOOK?.n || 1}`,
    get() { try { return JSON.parse(localStorage.getItem(this.key)) || []; } catch { return []; } },
    add(id) { const s = new Set(this.get()); s.add(id); try { localStorage.setItem(this.key, JSON.stringify([...s])); } catch {} },
    clear() { try { localStorage.removeItem(this.key); } catch {} },
  },
};

// A right answer throws a few sparks from the place that was pressed.
const burst = el => {
  const r = el.getBoundingClientRect(), hue = ['#f4b52e', '#2a9d8f', '#e76f51', '#4a82e6'];
  for (let i = 0; i < 18; i++) {
    const s = document.createElement('i'), a = i / 18 * 6.283, d = 60 + (i % 3) * 34;
    s.className = 'spark'; s.style.cssText = `left:${r.left + 24}px;top:${r.top + r.height / 2}px;background:${hue[i % 4]}`;
    document.body.append(s);
    s.animate([{transform: 'translate(-50%,-50%) scale(1)', opacity: 1}, {transform: `translate(${Math.cos(a) * d - 4}px,${Math.sin(a) * d + 18}px) scale(.2)`, opacity: 0}], {duration: 850, easing: 'cubic-bezier(.1,.7,.3,1)'}).finished.then(() => s.remove(), () => s.remove());
  }
};

document.documentElement.classList.toggle('calm', D.calm);
try { document.documentElement.classList.toggle('larger', localStorage.getItem('durant-larger') === '1'); } catch {}

document.addEventListener('DOMContentLoaded', () => {
  // Build every scene now, so page length is final and chapter links land correctly.
  // Scenes only animate while they are on screen (see D.loop).
  D.$$('[data-scene]').forEach(el => {
    const make = D.scenes[el.dataset.scene];
    if (!make) return;
    el.innerHTML = '';
    try { make(el); } catch (e) { console.error(el.dataset.scene, e); el.innerHTML = '<p class="nojs">This part could not start in your browser.</p>'; }
  });
  D.$$('.motif').forEach(s => D.motif(s, s.dataset.motif));

  // On a phone some drawings carry words too small to read. Those get a button that enlarges them, to be moved about with a finger.
  const closer = () => D.$$('.leaf.on .stage svg[viewBox], body:not(:has(.leaf)) .stage svg[viewBox]').forEach(v => {
    if (v.closest('.closer') || innerWidth > 640 || !v.getBoundingClientRect().width) return;
    const small = D.$$('text', v).filter(t => t.textContent.trim() && t.getScreenCTM() && parseFloat(getComputedStyle(t).fontSize) * Math.hypot(t.getScreenCTM().a, t.getScreenCTM().b) < 8.5);
    if (small.length < 3) return;
    const box = document.createElement('div'), pan = document.createElement('div'), b = document.createElement('button');
    box.className = 'closer'; pan.className = 'pan'; b.type = 'button'; b.className = 'look'; b.textContent = 'Look closer'; b.setAttribute('aria-pressed', 'false');
    v.before(box); box.append(pan, b); pan.append(v);
    b.addEventListener('click', () => {
      const big = box.classList.toggle('big');
      b.textContent = big ? 'Fit to screen' : 'Look closer'; b.setAttribute('aria-pressed', big);
      pan.scrollLeft = big ? (pan.scrollWidth - pan.clientWidth) / 2 : 0;
    });
  });
  addEventListener('leaf-change', () => setTimeout(closer, 400));
  setTimeout(closer, 700);

  if (!D.$('.leaf')) return;

  // The book shows one leaf at a time. Without scripts, every leaf stays visible in order.
  const leaves = D.$$('.leaf'), ticks = D.$$('#ticks a'), chapters = D.$$('.chapter');
  const paint = () => { const s = D.store.get(); ticks.forEach((a, i) => a.classList.toggle('done', s.includes(chapters[i].id))); D.$$('.tiles a').forEach((a, i) => a.classList.toggle('done', s.includes(chapters[i].id)));
    D.$$('#menu li a').forEach((a, i) => { const d = s.includes(chapters[i].id); a.classList.toggle('done', d); d ? a.setAttribute('aria-description', 'question answered') : a.removeAttribute('aria-description'); });
    const n = chapters.filter(c => s.includes(c.id)).length; D.$('#sofar').textContent = n ? `You have answered the question in ${n} of ${chapters.length} chapters.` : `${chapters.length} chapters. Each one ends with a question, and a right answer marks it here.`; };
  paint();
  addEventListener('progress-change', paint);
  const name = document.title, prev = D.$('#flip-prev'), next = D.$('#flip-next');
  let cur = -1;
  const show = (i, target) => {
    const l = leaves[i];
    leaves.forEach(x => x.classList.toggle('on', x === l));
    cur = i;
    for (const k of ['--field', '--on', '--deep']) document.body.style.setProperty(k, l.style.getPropertyValue(k));
    dispatchEvent(new Event('leaf-change'));
    if (l.classList.contains('chapter')) try { localStorage.setItem('durant-last', JSON.stringify({n: BOOK.n, id: l.id})); } catch {} // the home page offers to continue here
    document.title = i ? `${l.dataset.title} · ${name}` : name;
    ticks.forEach((a, k) => { const on = chapters[k] === l; a.classList.toggle('here', on); on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); });
    D.$$('#menu li a').forEach((a, k) => chapters[k] === l ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    const k = chapters.indexOf(l), now = D.$('#now'); D.$('b', now).textContent = k < 0 ? l.id === 'top' ? 'Opening' : 'The end' : `${k + 1} of ${chapters.length}`; D.$('span', now).textContent = k < 0 ? '' : BOOK.chapters[k].short;
    const to = (a, x) => { a.classList.toggle('off', !x); x ? a.setAttribute('href', '#' + (x.id === 'finish' ? BOOK.finish : x.id)) : a.removeAttribute('href'); };
    to(prev, leaves[i - 1]); to(next, leaves[i + 1]);
    target && target !== l ? target.scrollIntoView({behavior: 'instant'}) : scrollTo({top: 0, behavior: 'instant'});
  };
  const route = first => {
    const t = document.getElementById(location.hash.slice(1)) || leaves[0], i = Math.max(0, leaves.indexOf(t.closest('.leaf')));
    const go = () => { show(i, t); if (first !== true) D.$('h2', leaves[i])?.focus({preventScroll: true}); };
    if (first === true || i === cur || D.calm || !document.startViewTransition) { go(); }
    else {
      document.documentElement.dataset.dir = i > cur ? 'on' : 'back';
      const v = document.startViewTransition(go);
      v.ready.catch(() => {}); v.finished.catch(() => {}); // a quick second turn of the page skips the first
    }
  };
  addEventListener('hashchange', route);
  route(true);
  if (location.hash) document.fonts.ready.then(() => { const t = document.getElementById(location.hash.slice(1)); if (t && !t.matches('.leaf')) t.scrollIntoView({behavior: 'instant'}); });
  document.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.target.closest('input,select,textarea,[role=button],button')) return;
    const a = e.key === 'ArrowRight' ? next : e.key === 'ArrowLeft' ? prev : null;
    if (a?.hasAttribute('href')) location.hash = a.getAttribute('href');
  });

  const mb = D.$('#menu-btn'), menu = D.$('#menu');
  const open = v => { menu.hidden = !v; mb.setAttribute('aria-expanded', v); if (v) D.$('[aria-current]', menu)?.scrollIntoView({block: 'nearest', behavior: 'instant'}); };
  // Two comforts that stay in this browser: larger text, and pictures that stand still.
  const keep = (k, v) => { try { localStorage.setItem(k, v ? '1' : '0'); } catch {} }, big = D.$('#ease-text'), still = D.$('#ease-calm'), root = document.documentElement;
  big.setAttribute('aria-pressed', root.classList.contains('larger')); still.setAttribute('aria-pressed', D.calm);
  big.addEventListener('click', () => { const v = root.classList.toggle('larger'); big.setAttribute('aria-pressed', v); keep('durant-larger', v); });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) still.hidden = true; // the system has already decided
  still.addEventListener('click', () => { keep('durant-calm', !D.calm); location.reload(); });
  mb.addEventListener('click', () => open(menu.hidden));
  menu.addEventListener('click', e => e.target.closest('a') && open(false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { open(false); mb.focus(); } });
  document.addEventListener('click', e => { if (!menu.hidden && !e.target.closest('#menu,#menu-btn')) open(false); });

  // Chapter questions.
  D.$$('.quiz').forEach(f => f.addEventListener('change', e => {
    const right = +e.target.value === +f.dataset.a;
    D.$$('label', f).forEach(l => l.className = '');
    e.target.closest('label').className = right ? 'right' : 'wrong';
    if (right && !D.calm) burst(e.target.closest('label'));
    D.$('.verdict', f).textContent = right ? `Correct. ${f.dataset.why}` : 'Not quite. Look back at the chapter and try again.';
    if (right) { D.store.add(f.dataset.quiz); dispatchEvent(new Event('progress-change')); }
  }));
});

// Large drawn emblem for each chapter opener. Everything uses the chapter's own ink.
// Later books add their own drawings to D.motifs, as (r, f) => svg text.
D.motifs = {};
D.motif = (s, id) => {
  const w = 600, h = 520, r = D.rand(7), f = (n, g) => Array.from({length: n}, (_, i) => g(i)).join('');
  const art = D.motifs[id] ? () => D.motifs[id](r, f) : {
    foundations: () => f(5, i => { const x = 40 + i * 118, k = [230, 300, 380, 290, 210][i]; return `<path d="M${x} 520v-${k - 62}h-22v-62h104v62h-22v${k - 62}z" fill-opacity="${.18 + .06 * (i % 3)}"/><path d="M${x + 38} 520v-${k - 62}h22v-62h22v62h-22v${k - 62}z" fill="#000" fill-opacity=".14"/>`; }),
    sumer: () => f(5, a => f(6, b => { const x = 40 + b * 98 + (a % 2) * 34, y = 40 + a * 100, v = r() > .5; return `<path transform="translate(${x} ${y}) rotate(${v ? 0 : -90} 20 40)" d="M0 0h44L26 22 25 82h-6L18 22z" fill-opacity="${.16 + r() * .24}"/>`; })),
    egypt: () => `<circle cx="430" cy="150" r="86" fill="#fff" fill-opacity=".5"/><path d="M20 520 260 170 500 520z" fill="#fff" fill-opacity=".42"/><path d="M260 170 500 520H330z" fill="#8a4c08" fill-opacity=".4"/><path d="M330 520 480 300 640 520z" fill="#fff" fill-opacity=".3"/><path d="M480 300 640 520H525z" fill="#8a4c08" fill-opacity=".35"/>`,
    babylon: () => f(9, a => f(11, b => `<rect x="${b * 58 - (a % 2) * 29}" y="${a * 58}" width="55" height="55" fill="#4a82e6" fill-opacity="${.1 + r() * .4}"/>`)) + f(4, i => `<g transform="translate(${80 + i * 140} ${i % 2 ? 330 : 190})">${f(12, k => `<ellipse rx="9" ry="25" cy="-30" transform="rotate(${k * 30})" fill="#fff"/>`)}<circle r="13" fill="#f4b52e"/></g>`),
    alphabet: () => ['𐤀', '𐤁', '𐤂', '𐤃', '𐤄', '𐤋', '𐤌', '𐤍', '𐤒', '𐤓', '𐤔', '𐤕'].map((c, i) => `<text x="${50 + (i % 4) * 140}" y="${150 + Math.floor(i / 4) * 160}" font-size="130" style="font-family:var(--signs)" fill-opacity="${[.85, .3, .3, .5, .3, .6, .3, .8, .4, .3, .7, .3][i]}">${c}</text>`).join(''),
    judea: () => f(7, i => `<circle cx="360" cy="280" r="${40 + i * 46}" fill="none" stroke="currentColor" stroke-width="${20 - i * 2}" stroke-opacity="${.85 - i * .11}"/>`),
    persia: () => f(5, i => { const x = 60 + i * 118; return `<path d="M${x} 520V150h34v370z" fill-opacity=".34"/><path d="M${x + 22} 520V150h12v370z" fill="#000" fill-opacity=".18"/><path d="M${x - 24} 150q0-34 26-34h30q26 0 26 34l-14 22h-54z" fill-opacity=".55"/>`; }) + '<path d="M20 116h580V74H20zM0 74h600V52H0z" fill-opacity=".45"/>',
    india: () => `<g transform="translate(340 270)" fill="none" stroke="currentColor"><circle r="210" stroke-width="22" stroke-opacity=".8"/><circle r="176" stroke-width="3" stroke-opacity=".6"/><circle r="38" stroke-width="16"/>${f(24, i => `<path d="M0-46-9-110 0-172 9-110z" fill="currentColor" stroke="none" fill-opacity="${i % 3 ? .34 : .85}" transform="rotate(${i * 15})"/>`)}</g>`,
    china: () => `<text x="70" y="430" font-size="440" style="font-family:var(--signs)" fill-opacity=".9">仁</text>`,
    japan: () => `<circle cx="380" cy="210" r="150" fill="#c8202f"/><path d="M0 520 210 300q30 24 60 0t60 0L560 520z" fill="#1f3f77"/><path d="M210 300q30 24 60 0t60 0l44 42-34 26-26-20-34 32-36-32-40 24-32-28z" fill="#fff"/>`,
    web: () => f(26, i => { const a = 20 + r() * 480, b = 20 + r() * 480; return `<path d="M0 ${a}C260 ${a} 320 ${b} 600 ${b}" fill="none" pathLength="1" stroke="${['#f4b52e', '#6fd0c8', '#fff', '#f3a5b1'][i % 4]}" stroke-width="${2 + r() * 5}" stroke-opacity=".6"/>`; }),
    tools: () => { const gear = (x, y, R, n, o, c = 'currentColor') => `<g transform="translate(${x} ${y})"><path fill="${c}" fill-opacity="${o}" fill-rule="evenodd" d="${f(n, i => { const a = i * 2 * Math.PI / n, q = (r, b) => `${(r * Math.cos(a + b)).toFixed(1)} ${(r * Math.sin(a + b)).toFixed(1)}`, w = Math.PI / n; return `${i ? 'L' : 'M'}${q(R * .84, -w * .55)}L${q(R, -w * .38)}L${q(R, w * .38)}L${q(R * .84, w * .55)}`; })}zM${R * .56} 0A${R * .56} ${R * .56} 0 1 0 ${-R * .56} 0A${R * .56} ${R * .56} 0 1 0 ${R * .56} 0z"/><circle r="${R * .2}" fill="${c}" fill-opacity="${o}"/>${f(5, i => `<rect x="-${R * .035}" y="${R * .15}" width="${R * .07}" height="${R * .45}" transform="rotate(${i * 72})" fill="${c}" fill-opacity="${o}"/>`)}</g>`; return gear(400, 330, 200, 22, .5) + gear(180, 168, 112, 12, .8, '#f4b52e') + gear(420, 74, 84, 10, .3); },
    spirit: () => f(7, i => `<circle cx="250" cy="270" r="${40 + i * 34}" fill="none" stroke="#7a4fd0" stroke-width="7" stroke-opacity="${.95 - i * .1}"/>`) + f(7, i => `<circle cx="430" cy="270" r="${40 + i * 34}" fill="none" stroke="#fff" stroke-width="7" stroke-opacity="${1 - i * .1}"/>`),
    ai: () => f(13, a => f(15, b => { const d = Math.hypot(a - 6, b - 7), on = r() < .92 - d * .085; return `<rect x="${b * 40}" y="${a * 40}" width="34" height="34" rx="4" fill="${on ? (r() > .8 ? '#f4b52e' : '#0f8f8a') : '#0f8f8a'}" fill-opacity="${on ? .9 : .12}"/>`; })),
    contact: () => f(90, () => `<circle cx="${r() * 600}" cy="${r() * 520}" r="${.6 + r() * 1.9}" fill-opacity="${.4 + r() * .6}"/>`) + `<g transform="translate(330 330) rotate(-32)"><path d="M-170 0a170 88 0 0 0 340 0z" fill="#d9e2ff"/><ellipse rx="170" ry="34" fill="#8c9ad6"/><path d="M-120-4 0-120 120-4" fill="none" stroke="#fff" stroke-width="5"/><circle cy="-122" r="11" fill="#f4b52e"/></g><path d="M250 520 330 395l80 125z" fill="#6d7bbd"/>${f(3, i => `<path d="M${395 + i * 38} ${130 - i * 38}a${60 + i * 40} ${60 + i * 40} 0 0 1 ${42 + i * 28} ${66 + i * 44}" fill="none" stroke="#f4b52e" stroke-width="5" stroke-opacity="${.9 - i * .25}"/>`)}`,
  }[id];
  s.setAttribute('viewBox', `0 0 ${w} ${h}`);
  s.setAttribute('preserveAspectRatio', s.closest('.tiles, .turn') || (id === 'china' && innerWidth < 821) ? 'xMaxYMax meet' : 'xMidYMax slice');
  s.setAttribute('fill', 'currentColor');
  // A drawing appears several times in one book. Ids it defines get a copy number, so a hidden copy cannot take the gradient or clip with it.
  if (art) {
    const n = D.motif.n = (D.motif.n || 0) + 1, src = art(), own = new Set([...src.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]));
    s.innerHTML = src.replace(/(\bid="|url\(#|href="#)([^")]+)/g, (m, a, id) => own.has(id) ? `${a}${id}-${n}` : m);
  }
  // Each shape gets its own wrapper, so the stylesheet can bring them in one by one.
  [...s.children].forEach((x, i) => { const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', 'in'); g.style.setProperty('--i', i); x.replaceWith(g); g.append(x); });
};
