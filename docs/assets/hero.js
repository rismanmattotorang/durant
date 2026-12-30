'use strict';
// The opening illustration of every book: a slow journey past landmarks, from dawn to starlight.
// art draws each landmark, lights is what glows after dark, coast(x) optionally shapes the shore.
D.voyage = ({stops, art, lights, rnd, land, boat, coast, ink = '#25123a', seat = .3, auto = false}) => {
  // auto: the words turn white whenever the sky behind them is dark. light is the relative luminance of a colour.
  const light = c => (c[0] === '#' || /\d/.test(c)) && [0, 1, 2].reduce((n, i) => { const v = (c[0] === '#' ? parseInt(c.slice(1 + 2 * i, 3 + 2 * i), 16) : +c.match(/\d+(\.\d+)?/g)[i]) / 255; return n + [.2126, .7152, .0722][i] * (v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); }, 0);
  const svg = document.getElementById('river'), GAP = 900, last = stops.length - 1;
  const f = (n, g) => Array.from({length: n}, (_, i) => g(i)).join('');
  const lit = lights();
  const L = -1200, R = last * GAP + 1200, full = R - L;
  let far = `M${L} 900V640`, near = `M${L} 900V690`;
  for (let x = L; x <= R; x += 150) { far += `Q${x + 75} ${540 + rnd() * 90} ${x + 150} ${600 + rnd() * 36}`; near += coast ? `Q${x + 75} ${coast(x + 75)} ${x + 150} ${coast(x + 150)}` : `Q${x + 75} ${668 + rnd() * 22} ${x + 150} ${686 + rnd() * 10}`; }
  svg.innerHTML = `<defs>
    <linearGradient id="sky" x2="0" y2="1"><stop offset="0"/><stop offset=".78"/></linearGradient>
    <linearGradient id="land">${land.map((c, i) => `<stop offset="${(i * GAP - L) / full}" stop-color="${c}"/>`).join('')}</linearGradient>
    <linearGradient id="wat" x2="0" y2="1"><stop offset="0"/><stop offset="1"/></linearGradient></defs>
    <rect id="r-sky" width="100%" height="900" fill="url(#sky)"/>
    <g id="r-stars">${f(230, () => `<circle cx="${rnd() * 2400}" cy="${rnd() * 600}" r="${.7 + rnd() ** 3 * 2.6}" fill="#fff" fill-opacity="${.35 + rnd() * .65}"/>`)}</g>
    <circle id="r-sun" r="64"/>
    <g id="r-far"><path d="${far}V900z" id="r-hill"/></g>
    <g id="r-world"><path d="${near}V900z" fill="url(#land)"/>${art.map((a, i) => `<g transform="translate(${i * GAP} 0)">${a()}</g>`).join('')}
      <rect id="r-night" x="${L}" y="0" width="${full}" height="900" fill="#0b0a2a" opacity="0" style="display:none"/></g>
    <rect id="r-water" y="742" width="100%" height="160" fill="url(#wat)"/>
    <g id="r-waves" fill="none" stroke="#fff" stroke-linecap="round">${f(70, i => `<path d="M${(i * 137) % 3000} ${756 + (i * 53) % 130}q24-7 48 0" stroke-width="${2 + (i % 3)}" stroke-opacity=".38"/>`)}</g>
    <g id="r-glow">${lit}</g>
    <g id="r-boat">${boat}</g>`;

  const $ = id => document.getElementById(id);
  const [s1, s2] = svg.querySelectorAll('#sky stop'), [w1, w2] = svg.querySelectorAll('#wat stop');
  const el = Object.fromEntries(['stars', 'sun', 'far', 'hill', 'world', 'waves', 'glow', 'boat', 'night'].map(k => [k, $('r-' + k)]));
  const range = $('river-t'), out = $('river-out'), play = $('river-play'), hero = svg.parentElement;
  let W = 1600, t = 0, goal = 0, going = !D.calm, then = 0, shown = -1;
  const size = () => { W = 900 * svg.clientWidth / Math.max(1, svg.clientHeight); svg.setAttribute('viewBox', `0 0 ${W} 900`); draw(performance.now()); };

  function draw(now) {
    const p = t * last, i = Math.min(last - 1, Math.floor(p)), k = p - i;
    const top = D.mix(stops[i][2], stops[i + 1][2], k), low = D.mix(stops[i][3], stops[i + 1][3], k);
    s1.setAttribute('stop-color', top); s2.setAttribute('stop-color', low);
    w1.setAttribute('stop-color', D.mix(low, '#1b6f93', .55)); w2.setAttribute('stop-color', D.mix(top, '#0e3f70', .72));
    const night = D.clamp((p - last + 1.7) / 1.2, 0, 1), cx = W < 900 ? .5 : .62, cam = p * GAP - W * cx;
    el.world.setAttribute('transform', `translate(${-cam} 0)`);
    el.glow.setAttribute('transform', `translate(${-cam} 0)`); el.glow.setAttribute('opacity', night);
    el.far.setAttribute('transform', `translate(${-cam * .35} 0)`); el.hill.setAttribute('fill', D.mix(low, '#54478a', .32));
    el.waves.setAttribute('transform', `translate(${-(cam * 1.12 % 137) - 200 - (D.calm ? 0 : now / 90 % 137)} 0)`);
    el.stars.setAttribute('opacity', night);
    el.stars.setAttribute('transform', `translate(${-t * 160} 0)`);
    el.sun.setAttribute('cx', W * (.86 - .1 * Math.sin(t * 3))); el.sun.setAttribute('cy', 470 - Math.sin(D.clamp(t / .86, 0, 1) * Math.PI) * 320 + (t > .86 ? (t - .86) * 2600 : 0));
    el.sun.setAttribute('fill', D.mix('#fff4c9', '#ff6a4d', D.clamp((p - last + 4) / 2.5, 0, 1)));
    const bob = D.calm ? 0 : Math.sin(now / 900);
    el.boat.setAttribute('transform', `translate(${W * seat} ${812 + bob * 4}) rotate(${bob * 1.4}) scale(${W < 900 ? .85 : 1})`);
    hero.style.setProperty('--hero-ink', (auto ? light(D.mix(top, low, .3)) < .2 : p > last - 1.55) ? '#ffffff' : ink);
    const n = Math.round(p);
    if (n !== shown) { shown = n; out.textContent = `${stops[n][0]}. ${stops[n][1]}`; range.setAttribute('aria-valuetext', out.textContent); }
  }
  const setPlay = v => { going = v; play.textContent = v ? 'Pause' : 'Play'; play.setAttribute('aria-label', v ? 'Pause the journey' : 'Play the journey'); };
  setPlay(going);
  play.addEventListener('click', () => { if (goal >= 1) { goal = t = 0; } setPlay(!going); });
  range.addEventListener('input', () => { setPlay(false); goal = range.value / 1000; if (D.calm) { t = goal; draw(0); } });
  D.loop(svg, now => {
    const dt = Math.min(60, now - then); then = now;
    if (going) {
      // Linger at each landmark, glide between them.
      const k = goal * last % 1, near = Math.min(k, 1 - k);
      goal = Math.min(1, goal + dt / 62000 * 9 / last * (.35 + near * 3.4));
      range.value = goal * 1000;
      if (goal >= 1) setPlay(false);
    }
    t += (goal - t) * (1 - Math.exp(-dt / 220));
    draw(now);
  });
  new ResizeObserver(size).observe(svg);
  // Used to film the README clip.
  window.riverAt = (v, ms) => { going = false; goal = t = v; draw(ms); };
};

// Year names, and the map with a timeline that opens every book.
// A map that starts after the year 1000 needs no AD.
let plainYears = false;
const yearName = y => y < 0 ? `${Math.abs(Math.round(y))} BC` : `${plainYears ? '' : 'AD '}${Math.max(1, Math.round(y))}`;
D.atlas = (el, o) => {
  plainYears = o.min >= 1000;
  const {P, civ, trips, off, colors: cuts, min: MIN, max: MAX, start, box: B, land, label, bend, fade, say: now, none, note, gap = 330, grow = 180} = o, X = y => (y - MIN) / (MAX - MIN) * 100;
  el.innerHTML = `<div class="mapbox"><svg id="map" viewBox="${B.join(' ')}" role="group" aria-label="${label}">
      <rect x="${B[0]}" y="${B[1]}" width="${B[2]}" height="${B[3]}" fill="light-dark(#bfe0e4,#122a5c)"/>
      <image href="../assets/${land}" width="1200" height="640" class="landimg"/>
      ${trips.map((t, i) => { const [a, b] = [P[t[1]], P[t[2]]], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - Math.hypot(b[0] - a[0], b[1] - a[1]) * bend(i)]; return `<path class="trip" d="M${a}Q${m} ${b}" pathLength="1"/>`; }).join('')}
      ${civ.map((c, i) => { const [x, y] = P[c[2]], o = off[c[2]] || [14, 6]; return `<a href="#${c[0]}" class="civ" data-i="${i}" aria-label="${c[1]}, ${yearName(c[3])} to ${yearName(c[4])}"><circle class="halo" cx="${x}" cy="${y}" r="30" fill="${cuts[c[0]]}"/><circle cx="${x}" cy="${y}" r="8" fill="${cuts[c[0]]}" stroke="#fff" stroke-width="3"/><text x="${x + o[0]}" y="${y + o[1]}" text-anchor="${o[2] || 'start'}">${c[1]}</text></a>`; }).join('')}
    </svg></div>
    <div class="river-ui flat"><button class="main" type="button" id="map-play">Play</button><input type="range" id="map-y" min="${MIN}" max="${MAX}" step="5" value="${start}" aria-label="Year"><output id="map-out"></output></div>
    <p class="say" id="map-say" aria-live="polite"></p>
    <div class="spans">${civ.map((c, i) => `<a href="#${c[0]}" data-i="${i}"><b>${c[1]}</b><span class="lane"><i style="left:${X(c[3])}%;width:${X(c[4]) - X(c[3])}%;background:${cuts[c[0]]}"></i></span><em>${yearName(c[3])} to ${yearName(c[4])}</em></a>`).join('')}<div class="now" aria-hidden="true"><span class="lane"><u></u></span></div></div>
    <p class="fine">${note}</p>`;
  const y = D.$('#map-y', el), out = D.$('#map-out', el), say = D.$('#map-say', el), btn = D.$('#map-play', el);
  const paths = D.$$('.trip', el), civs = D.$$('.civ', el), rows = D.$$('.spans a', el), line = D.$('u', el);
  // Names move round their dot to stay clear of each other. Ones with no room wait for a pointer or the keyboard.
  const texts = civs.map(c => c.querySelector('text')), spot = civ.map(c => P[c[2]]);
  let placed = '';
  const declutter = () => {
    const key = civs.map(c => c.classList.contains('off') ? 0 : 1).join('');
    if (key === placed || !texts[0]?.getBBox().width) return;
    placed = key;
    const taken = [], hit = (a, b) => a.x < b.x + b.width + 3 && b.x < a.x + a.width + 3 && a.y < b.y + b.height - 3 && b.y < a.y + a.height - 3;
    [...texts.keys()].sort((a, b) => key[b] - key[a]).forEach(i => {
      const t = texts[i], [x, yy] = spot[i], own = off[civ[i][2]] || [14, 6], live = key[i] === '1';
      const tries = [own, [14, 6, 'start'], [-14, 6, 'end'], [0, -17, 'middle'], [0, 31, 'middle'], [12, -12, 'start'], [-12, -12, 'end'], [12, 26, 'start'], [-12, 26, 'end']];
      const put = c => { t.setAttribute('x', x + c[0]); t.setAttribute('y', yy + c[1]); t.setAttribute('text-anchor', c[2] || 'start'); return t.getBBox(); };
      const clear = r => r.x >= B[0] && r.x + r.width <= B[0] + B[2] && r.y >= B[1] && r.y + r.height <= B[1] + B[3] && !taken.some(k => hit(r, k)) && !spot.some(([a, b], k) => k !== i && key[k] === '1' && (a !== x || b !== yy) && hit(r, {x: a - 8, y: b - 8, width: 16, height: 16}));
      const good = tries.find(c => clear(put(c)));
      const r = put(good || own);
      t.classList.toggle('crowded', !good && !live);
      if (good || live) taken.push(r);
    });
  };
  new ResizeObserver(() => { placed = ''; declutter(); }).observe(D.$('.mapbox', el));
  document.fonts?.ready.then(() => { placed = ''; declutter(); });
  const show = () => {
    const v = +y.value; out.textContent = yearName(v); line.style.left = X(v) + '%';
    const live = civ.map(c => v >= c[3] && v <= c[4]);
    civs.forEach((c, i) => c.classList.toggle('off', !live[i])); rows.forEach((c, i) => c.classList.toggle('off', !live[i]));
    declutter();
    paths.forEach((p, i) => { const k = D.clamp((v - trips[i][0]) / grow, 0, 1); p.style.strokeDashoffset = 1 - k; p.style.opacity = !k ? 0 : v - trips[i][0] > fade ? .3 : 1; });
    const t = trips.filter(t => v >= t[0] && v - t[0] < gap).pop();
    const names = civ.filter((c, i) => live[i]).map(c => c[1]);
    say.textContent = t ? t[3] + '.' : names.length ? `${now}: ${names.join(', ')}.` : none;
  };
  let on = false, last;
  const play = v => { on = v; btn.textContent = v ? 'Pause' : 'Play'; last = 0; say.setAttribute('aria-live', v ? 'off' : 'polite'); if (v && +y.value >= MAX - 10) y.value = MIN; };
  let pos = 0;
  btn.addEventListener('click', () => { play(!on); pos = +y.value; });
  y.addEventListener('input', () => { play(false); show(); });
  D.loop(el, t => { if (!on) return; if (last) { pos += (t - last) * .2 * (MAX - MIN) / 5935; y.value = pos; show(); if (pos >= MAX) play(false); } last = t; });
  // On a phone the map is wider than the screen. Start it on the part that matters, once it has a size, and say there is more.
  const box = D.$('.mapbox', el);
  const fit = new ResizeObserver(() => {
    if (!box.clientWidth) return;
    fit.disconnect();
    if (box.scrollWidth <= box.clientWidth + 40) return;
    box.scrollLeft = (box.scrollWidth - box.clientWidth) * (o.look ?? .3);
    const hint = document.createElement('p'); hint.className = 'swipe'; hint.textContent = 'Swipe to see the whole map';
    box.after(hint);
    box.addEventListener('touchstart', () => hint.classList.add('gone'), {once: true, passive: true});
  });
  fit.observe(box);
  show();
};
