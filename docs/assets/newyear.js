'use strict';
// Midnight on 1 January: fireworks that spell the year, and bells. home.js decides when.
const NewYear = (() => {
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const box = document.querySelector('#show'), cv = box.querySelector('canvas'), g = cv.getContext('2d');
  const ten = box.querySelector('.ten'), wish = box.querySelector('.wish'), shut = box.querySelector('button');
  const COL = ['#f4b52e', '#ffe3a1', '#ff8a5c', '#8fd6c8', '#8db6ff', '#e6a3d8'];
  let W, H, sparks = [], shells = [], letters = [], raf = 0, stopAt = 0, t0 = 0, last = 0, back = null;
  const size = () => { const d = Math.min(1.5, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); };

  // Points that spell a word, taken from the drawn word itself.
  const spell = word => {
    const c = document.createElement('canvas'), w = c.width = Math.min(1000, Math.round(W * .86)), h = c.height = Math.round(w * .36), x = c.getContext('2d', {willReadFrequently: true});
    x.font = `800 ${Math.round(w * .37)}px Piazzolla, Georgia, serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(word, w / 2, h / 2);
    const px = x.getImageData(0, 0, w, h).data, step = Math.max(5, Math.round(w / 135)), out = [];
    for (let b = 0; b < h; b += step) for (let a = 0; a < w; a += step) if (px[(b * w + a) * 4 + 3] > 128) out.push([a + (W - w) / 2, b + H * .42 - h / 2]);
    return out;
  };
  const burst = (x, y, col, n = 96) => {
    const v = 3.2 + Math.random() * 2.6 + Math.min(W, 1400) / 700, ring = Math.random() < .35;
    for (let i = 0; i < n; i++) { const a = i / n * 6.283, k = v * (ring ? 1 : .25 + Math.random() * .85); sparks.push({x, y, vx: Math.cos(a) * k, vy: Math.sin(a) * k, a: 1, d: .008 + Math.random() * .008, col}); }
  };
  const launch = (x = W * (.12 + Math.random() * .76)) => shells.push({x, y: H, vy: -(H * .0118 + Math.random() * H * .0045), col: COL[Math.random() * COL.length | 0]});

  const frame = now => {
    const t = now - t0, k = Math.min(2.5, (now - last) / 16.7); last = now;
    g.clearRect(0, 0, W, H); g.lineCap = 'round';
    if (letters.length) {
      const e = Math.min(1, t / 1900), u = 1 - (1 - e) ** 3;
      if (t > 5600) { letters.forEach((p, i) => { if (i % 2) sparks.push({x: p.x, y: p.y, vx: (p.x - W / 2) * .006 + Math.random() - .5, vy: -1.4 - Math.random() * 2, a: 1, d: .012 + Math.random() * .012, col: p.col}); }); letters = []; }
      else letters.forEach(p => { const x = p.sx + (p.x - p.sx) * u, y = p.sy + (p.y - p.sy) * u - Math.sin(u * 3.14) * p.up; g.globalAlpha = .82 + .18 * Math.sin(t / 260 + p.sx); g.fillStyle = p.col; g.beginPath(); g.arc(x, y, p.r, 0, 6.3); g.fill(); });
    }
    shells = shells.filter(s => { s.y += s.vy * k; s.vy += H * .00013 * k; g.globalAlpha = .9; g.strokeStyle = '#ffe3a1'; g.lineWidth = 2; g.beginPath(); g.moveTo(s.x, s.y); g.lineTo(s.x, s.y + 16); g.stroke(); if (s.vy < -H * .002) return true; burst(s.x, s.y, s.col); return false; });
    sparks = sparks.filter(s => { s.a -= s.d * k; if (s.a <= 0) return false; const x = s.x, y = s.y; s.x += s.vx * k; s.y += s.vy * k; s.vy += .035 * k; s.vx *= .988; s.vy *= .988; g.globalAlpha = s.a; g.strokeStyle = s.col; g.lineWidth = 3; g.beginPath(); g.moveTo(x - s.vx * 2.6, y - s.vy * 2.6); g.lineTo(s.x, s.y); g.stroke(); return true; });
    g.globalAlpha = 1;
    if (t < stopAt || sparks.length || shells.length) raf = requestAnimationFrame(frame); else end();
  };
  let shots = [];
  const end = () => { cancelAnimationFrame(raf); raf = 0; shots.forEach(clearTimeout); shots = []; sparks = []; shells = []; letters = []; g.clearRect(0, 0, W, H); if (box.hidden) return; box.classList.remove('on'); removeEventListener('keydown', esc); setTimeout(() => { if (!raf) { box.hidden = true; wish.textContent = ''; } }, 700); if (box.contains(document.activeElement)) back?.focus?.({preventScroll: true}); };
  const esc = e => { if (e.key === 'Escape') end(); };
  shut.onclick = end; addEventListener('resize', () => { if (raf) size(); });

  return {
    calm,
    // The last ten seconds, one number at a time.
    count(n) { box.hidden = false; box.classList.add('counting'); ten.textContent = n; ten.classList.remove('beat'); void ten.offsetWidth; ten.classList.add('beat'); },
    async play(year) {
      ten.textContent = ''; box.classList.remove('counting');
      if (calm) { box.hidden = true; return; }
      if (raf) end();
      await document.fonts?.load(`800 100px Piazzolla`).catch(() => 0);
      back = document.activeElement; box.hidden = false; size(); void box.offsetWidth; box.classList.add('on'); wish.textContent = 'Happy New Year. The next era has begun.'; addEventListener('keydown', esc);
      letters = spell(year).map(([x, y], i) => ({x, y, sx: W * (.2 + .15 * (i % 5)), sy: H + 30, up: 60 + Math.random() * 160, r: Math.max(1.7, W / 560), col: Math.random() < .72 ? '#f4b52e' : COL[i % COL.length]}));
      // At most two or three bursts in any second, and never a flash of the whole screen.
      for (let t = 2200, i = 0; t < 13500; t += 430 + Math.random() * 240, i++) shots.push(setTimeout(launch, t));
      t0 = last = performance.now(); stopAt = 14500; raf = requestAnimationFrame(frame);
    },
    // Five bells, each a few partials of a struck bronze bell.
    bells() {
      const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
      const c = NewYear.ac ||= new A(), out = c.createGain(); c.resume(); out.gain.value = .16; out.connect(c.destination);
      [392, 523.25, 440, 587.33, 523.25, 392, 659.25, 523.25].forEach((f, i) => [[.5, .5, 5], [1, 1, 3.6], [1.19, .5, 2.6], [1.5, .32, 2], [2, .42, 1.6], [2.74, .2, .9]].forEach(([m, v, d]) => {
        const o = c.createOscillator(), a = c.createGain(), t = c.currentTime + .05 + i * .62; o.frequency.value = f * m; a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(v * .3, t + .006); a.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(a).connect(out); o.start(t); o.stop(t + d);
      }));
    },
  };
})();
