'use strict';
// Scenes for the map and chapters 1 to 7.
const cuts = {foundations: '#b4481f', sumer: '#7d4e24', egypt: '#eeb23c', babylon: '#1746a2', alphabet: '#74204d', judea: '#4f6b22', persia: '#0b7480', india: '#3a3090', china: '#b52a1c', japan: '#f3a5b1'};
const yearName = y => y < 0 ? `${Math.abs(Math.round(y))} BC` : `AD ${Math.max(1, Math.round(y))}`;

/* ---------- Map and timeline ---------- */
D.scenes.atlas = el => {
  const P = MAP.pts;
  const civ = [
    ['sumer', 'Sumer', 'ur', -3500, -2004, 'Cities, writing, contracts'], ['egypt', 'Egypt', 'memphis', -3100, -30, 'Calendar, papyrus, pyramids'],
    ['india', 'Indus cities', 'mohenjo', -2600, -1900, 'Planned streets and drains'], ['babylon', 'Babylonia', 'babylon', -1894, -539, 'Law code, astronomy, base 60'],
    ['alphabet', 'Assyria', 'nineveh', -1365, -609, 'Iron army, royal library'], ['china', 'China', 'changan', -1600, 1912, 'Philosophy, paper, printing'],
    ['alphabet', 'Phoenicia', 'tyre', -1200, -332, 'The travelling alphabet'], ['judea', 'Judea', 'jerusalem', -1000, 70, 'Prophets and one God'],
    ['india', 'India', 'pataliputra', -1500, 1857, 'Upanishads, Buddha, zero'], ['persia', 'Persia', 'persepolis', -550, -330, 'Provinces and royal roads'],
    ['japan', 'Japan', 'kyoto', 300, 1935, 'Borrowing made original'],
  ];
  const trips = [
    [-2000, 'ur', 'babylon', 'Cuneiform passes from Sumer to Babylon'], [-800, 'tyre', 'athens', 'The alphabet reaches Greece'], [-500, 'susa', 'sardis', 'Persia’s royal road links Susa and Sardis'],
    [-130, 'changan', 'samarkand', 'China opens regular trade through Central Asia'], [65, 'pataliputra', 'changan', 'Buddhism reaches China'], [552, 'changan', 'kyoto', 'Buddhism and Chinese learning reach Japan by way of Korea'],
    [751, 'changan', 'samarkand', 'Papermaking moves west'], [773, 'pataliputra', 'baghdad', 'Indian astronomy, then numerals, reach Baghdad'], [1202, 'baghdad', 'pisa', 'Fibonacci of Pisa explains Indian numerals to Europe'],
  ];
  // Two label rows of a crowded region are moved apart by hand.
  const off = {ur: [12, 26], memphis: [-12, 26, 'end'], babylon: [15, 3], nineveh: [12, -14], tyre: [-14, -10, 'end'], jerusalem: [-14, 9, 'end'], persepolis: [16, 5], mohenjo: [-6, 30], pataliputra: [4, 32], changan: [10, -20], kyoto: [-4, 32]};
  const MIN = -4000, MAX = 1935, X = y => (y - MIN) / (MAX - MIN) * 100;
  el.innerHTML = `<div class="mapbox"><svg id="map" viewBox="40 90 1130 440" role="group" aria-label="Map of Asia, the Near East and Europe">
      <rect x="40" y="90" width="1130" height="440" fill="light-dark(#bfe0e4,#122a5c)"/>
      <image href="../assets/land.svg" width="1200" height="640" class="landimg"/>
      ${trips.map((t, i) => { const [a, b] = [P[t[1]], P[t[2]]], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - Math.hypot(b[0] - a[0], b[1] - a[1]) * (i === 6 ? .1 : .3)]; return `<path class="trip" d="M${a}Q${m} ${b}" pathLength="1"/>`; }).join('')}
      ${civ.map((c, i) => { const [x, y] = P[c[2]], o = off[c[2]]; return `<a href="#${c[0]}" class="civ" data-i="${i}" aria-label="${c[1]}, ${yearName(c[3])} to ${yearName(c[4])}"><circle class="halo" cx="${x}" cy="${y}" r="30" fill="${cuts[c[0]]}"/><circle cx="${x}" cy="${y}" r="8" fill="${cuts[c[0]]}" stroke="#fff" stroke-width="3"/><text x="${x + o[0]}" y="${y + o[1]}" text-anchor="${o[2] || 'start'}">${c[1]}</text></a>`; }).join('')}
    </svg></div>
    <div class="river-ui flat"><button class="main" type="button" id="map-play">Play</button><input type="range" id="map-y" min="${MIN}" max="${MAX}" step="5" value="-500" aria-label="Year"><output id="map-out"></output></div>
    <p class="say" id="map-say" aria-live="polite"></p>
    <div class="spans">${civ.map((c, i) => `<a href="#${c[0]}" data-i="${i}"><b>${c[1]}</b><span class="lane"><i style="left:${X(c[3])}%;width:${X(c[4]) - X(c[3])}%;background:${cuts[c[0]]}"></i></span><em>${yearName(c[3])} to ${yearName(c[4])}</em></a>`).join('')}<div class="now" aria-hidden="true"><span class="lane"><u></u></span></div></div>
    <p class="fine">Spans are approximate. India’s runs from the Vedic age to the end of Mughal rule, and China’s from the Shang to the end of the empire.</p>`;
  const y = D.$('#map-y', el), out = D.$('#map-out', el), say = D.$('#map-say', el), btn = D.$('#map-play', el);
  const paths = D.$$('.trip', el), civs = D.$$('.civ', el), rows = D.$$('.spans a', el), line = D.$('u', el);
  const show = () => {
    const v = +y.value; out.textContent = yearName(v); line.style.left = X(v) + '%';
    const live = civ.map(c => v >= c[3] && v <= c[4]);
    civs.forEach((c, i) => c.classList.toggle('off', !live[i])); rows.forEach((c, i) => c.classList.toggle('off', !live[i]));
    paths.forEach((p, i) => { const k = D.clamp((v - trips[i][0]) / 180, 0, 1); p.style.strokeDashoffset = 1 - k; p.style.opacity = !k ? 0 : v - trips[i][0] > 700 ? .3 : 1; });
    const t = trips.filter(t => v >= t[0] && v - t[0] < 330).pop();
    const names = civ.filter((c, i) => live[i]).map(c => c[1]);
    say.textContent = t ? t[3] + '.' : names.length ? `Flourishing now: ${names.join(', ')}.` : 'Villages and farms, but no cities with writing yet.';
  };
  let on = false, last;
  const play = v => { on = v; btn.textContent = v ? 'Pause' : 'Play'; last = 0; say.setAttribute('aria-live', v ? 'off' : 'polite'); if (v && +y.value >= MAX - 10) y.value = MIN; };
  let pos = 0;
  btn.addEventListener('click', () => { play(!on); pos = +y.value; });
  y.addEventListener('input', () => { play(false); show(); });
  D.loop(el, t => { if (!on) return; if (last) { pos += (t - last) * .2; y.value = pos; show(); if (pos >= MAX) play(false); } last = t; });
  const box = D.$('.mapbox', el); box.scrollLeft = (box.scrollWidth - box.clientWidth) * .3;
  show();
};

/* ---------- 1. Civilization engine ---------- */
D.scenes.engine = el => {
  const keys = [['water', 'Water and soil', 'Fields fail first when land is worn out or salted.'], ['food', 'Food surplus', 'Without a surplus everyone must farm, and nobody can specialize.'], ['order', 'Political order', 'Fear returns, and people stop building for the future.'],
    ['ethics', 'Shared morals', 'Trust thins, and every agreement needs a guard.'], ['learn', 'Teaching', 'Skills die with the people who hold them.'], ['trade', 'Trade and contact', 'New ideas and materials stop arriving.']];
  const sets = {village: ['First village', [45, 30, 22, 50, 25, 15]], ur: ['Thriving Ur', [82, 85, 78, 74, 80, 86]], salt: ['Salted fields', [14, 60, 70, 70, 75, 70]], war: ['All army', [70, 62, 88, 12, 30, 40]], forget: ['Schools closed', [78, 80, 72, 60, 8, 74]], ai: ['Rich AI society, low trust', [66, 96, 48, 18, 70, 95]]};
  el.innerHTML = `<div class="split"><div><div class="pic"><svg id="city" viewBox="0 0 760 440" role="img" aria-label="A river city that grows and shrinks with its conditions"></svg></div>
    <p class="say" id="e-say" aria-live="polite" style="margin-top:16px"></p><p class="dim" id="e-why"></p></div>
    <div>${keys.map(([k, n], i) => `<label class="rng" for="e-${k}">${n}<small id="o-${k}"></small><input type="range" id="e-${k}" min="0" max="100" data-i="${i}"></label>`).join('')}</div></div>
    <p class="dim" style="margin:18px 0 8px">Try a situation</p><div class="row" id="e-sets">${Object.entries(sets).map(([k, s]) => `<button type="button" data-v="${k}">${s[0]}</button>`).join('')}</div>
    <p class="fine">A teaching model made for this edition. Durant names the conditions, but he gives no formula.</p>`;
  const svg = D.$('#city', el), inp = D.$$('input', el), r = D.rand(9);
  const homes = Array.from({length: 44}, (_, i) => ({x: 14 + (i % 22) * 33 + r() * 8, y: 306 + Math.floor(i / 22) * 24, w: 25 + r() * 11, h: 20 + r() * 26, at: r()})).sort((a, b) => a.y - b.y);
  let v = sets.ur[1].slice(), stop = () => {};
  const at = (k, on, s) => k > on ? s(D.clamp((k - on) / 25, 0, 1)) : '';
  const rise = (x, y, k, s) => `<g transform="translate(${x} ${y}) scale(1 ${.25 + .75 * k})" opacity="${D.clamp(k * 3, 0, 1)}">${s}</g>`;
  function draw() {
    const [w, f, o, e, l, t] = v, low = Math.min(...v), mean = v.reduce((a, b) => a + b) / 6, level = .65 * low + .35 * mean;
    const sky = D.mix('#6d6a80', '#ffd79a', D.clamp(level / 70, 0, 1)), green = D.mix('#b99763', '#6fae52', w / 100);
    let s = `<rect width="760" height="440" fill="${sky}"/><circle cx="640" cy="84" r="38" fill="#fff" fill-opacity="${.2 + level / 130}"/><path d="M0 250q120-46 260-14t270-10 230 10v80H0z" fill="${D.mix(sky, '#6a4a6a', .35)}"/><path d="M0 282h760v158H0z" fill="${green}"/>`;
    // fields
    for (let i = 0; i < 9; i++) s += `<path d="M${-20 + i * 88} 352h76l-14 34h-78z" fill="${D.mix('#c9a877', i % 2 ? '#8cc152' : '#e8c545', D.clamp((Math.min(w, f + 20) - i * 6) / 60, 0, 1))}"/>`;
    // ziggurat for shared morals, palace and wall for order, school for learning
    s += at(l, 30, k => rise(150, 308, k, '<path d="M-52 0v-66H52V0z" fill="#f3d8a6"/><path d="M22 0v-66h30V0z" fill="#c1925a"/><path d="M-62-66H62l-12-18H-50z" fill="#1746a2"/><path d="M-36 0v-34a8 8 0 0 1 16 0V0zM-8 0v-34a8 8 0 0 1 16 0V0z" fill="#5a3418"/><path d="M-30-106h18v16h-18zM-6-106h18v16H-6z" fill="#c98a4b"/>'));
    s += at(e, 25, k => rise(382, 312, k, '<path d="M-130 0l8-62h244l8 62z" fill="#e39c57"/><path d="M50 0v-62h72l8 62z" fill="#b06a34"/><path d="M-92-62l6-52H86l6 52z" fill="#e39c57"/><path d="M36-62v-52h50l6 52z" fill="#b06a34"/><path d="M-54-114l5-42H49l5 42z" fill="#e39c57"/><path d="M20-114v-42h29l5 42z" fill="#b06a34"/><path d="M-22-156h44v-30h-44z" fill="#1746a2"/><path d="M-13 0l6-114H7L13 0z" fill="#ffd9a0"/>'));
    s += at(o, 35, k => rise(606, 310, k, '<path d="M-70 0v-92H70V0z" fill="#e8bd85"/><path d="M26 0v-92h44V0z" fill="#b5804a"/><path d="M-82 0v-124h34V0zM48 0v-124h34V0z" fill="#f1cd98"/><path d="M68 0v-124h14V0zM-60 0v-124h12V0z" fill="#b5804a"/><path d="M-18 0v-48a18 18 0 0 1 36 0V0z" fill="#5a3418"/><path d="M-66-124v-34l26 9-26 9z" fill="#c8321f"/><path d="M64-124v-34l26 9-26 9z" fill="#c8321f"/>'));
    for (const h of homes) { const k = D.clamp((level / 100 - h.at * .8) * 6, 0, 1); if (k) s += `<g transform="translate(${h.x} ${h.y + 20}) scale(1 ${k})"><path d="M0 0v-${h.h}h${h.w}V0z" fill="#eec48c"/><path d="M${h.w * .66} 0v-${h.h}h${h.w * .34}V0z" fill="#b98452"/><path d="M-2-${h.h}h${h.w + 4}v5H-2z" fill="#fbe2b6"/><path d="M${h.w * .22} 0v-12h7V0z" fill="${level < 25 ? '#3a2a30' : '#f4b52e'}"/></g>`; }
    // river, boats
    const wy = 440 - 20 - w * .32;
    s += `<path d="M0 ${wy}q95-9 190 0t190 0 190 0 190 0v80H0z" fill="${D.mix('#a58a66', '#1f86a8', w / 60 > 1 ? 1 : w / 60)}"/>`;
    for (let i = 0; i < Math.floor(t / 22); i++) s += `<g transform="translate(${90 + i * 178} ${wy + 14})"><path d="M-34-8Q0 12 40-12 30 12 0 12T-34-8z" fill="#5b3418"/><path d="M0-6v-46Q30-36 26-8z" fill="#fff6e2"/></g>`;
    if (low < 25) s += `<rect width="760" height="440" fill="#1a1230" opacity="${(25 - low) / 48}"/>`;
    svg.innerHTML = s;
    v.forEach((n, i) => { D.$('#o-' + keys[i][0], el).textContent = n < 25 ? 'failing' : n < 50 ? 'strained' : n < 75 ? 'steady' : 'strong'; });
    const i = v.indexOf(low);
    D.$('#e-say', el).textContent = level < 22 ? 'The city is emptying.' : level < 42 ? 'A fragile settlement.' : level < 66 ? 'A growing town.' : 'A civilization: order that leaves room to create.';
    D.$('#e-why', el).textContent = low > 68 ? 'Every support is holding. The next generation still has to learn all of it again.' : `Weakest support: ${keys[i][1].toLowerCase()}. ${keys[i][2]}`;
  }
  const go = to => { stop(); const from = v.slice(); stop = D.tween(900, k => { v = from.map((a, i) => a + (to[i] - a) * k); inp.forEach((n, i) => n.value = v[i]); draw(); }); };
  inp.forEach((n, i) => n.addEventListener('input', () => { stop(); v[i] = +n.value; draw(); }));
  D.$('#e-sets', el).addEventListener('click', e => e.target.dataset.v && go(sets[e.target.dataset.v][1]));
  inp.forEach((n, i) => n.value = v[i]); draw();
};

/* ---------- 2. Clay tablet ---------- */
D.scenes.clay = el => {
  const S = {
    star: ['Star, sky, god', '𒀭', 'an, dingir', [0, 45, 90, 135].map(a => `<path d="M-62 0H62" transform="rotate(${a})"/>`).join(''), 'A star came to mean heaven, and then any god. Scribes wrote it before a divine name so readers knew what was coming.'],
    water: ['Water', '𒀀', 'a', '<path d="M-64-18q16-22 32 0t32 0 32 0 32 0M-64 18q16-22 32 0t32 0 32 0 32 0"/>', 'Two ripples became wedges. The sign also stood for the plain sound “a”, which is how pictures turned into spelling.'],
    barley: ['Barley', '𒊺', 'še', '<path d="M0 66V-60M0-34l-24-22M0-34l24-22M0-8l-28-24M0-8l28-24M0 18l-28-24M0 18l28-24"/>', 'Barley fed the city and paid its workers. It appears on a great many early tablets.'],
    head: ['Head, person', '𒊕', 'sag', '<path d="M-26 62V26q-24-10-24-42 0-46 46-46 40 0 44 38l14 22-14 6v18q0 12-20 10v28"/><circle cx="8" cy="-18" r="5"/>', 'A profile was turned on its side, then squared into wedges. Few readers of the later sign could have guessed its origin.'],
  };
  el.innerHTML = `<div class="split even"><div><div class="row" id="c-pick">${D.chips(Object.entries(S).map(([k, s]) => [k, s[0]]), 'c')}</div>
      <div class="pic" style="margin-top:14px"><svg viewBox="0 0 420 300" id="c-view" role="img" aria-label="The sign at its current stage"></svg></div>
      <label class="rng" for="c-t">Stage<small id="c-stage"></small><input type="range" id="c-t" min="0" max="100" value="0"></label><p id="c-note"></p></div>
    <div><p style="margin-bottom:14px;min-height:44px;display:flex;align-items:center">Tap to press a wedge. Drag to aim it.</p><div class="pic"><svg viewBox="0 0 420 300" id="c-clay" style="touch-action:none;cursor:crosshair" role="img" aria-label="Wet clay tablet for drawing wedges"></svg></div>
      <div class="row" style="margin-top:14px"><button type="button" id="c-undo">Undo</button><button type="button" id="c-clear">Smooth the clay</button><button type="button" class="main" id="c-show">Show me one</button></div></div></div>
    <p class="fine">Drawings are simplified. The final stage uses the modern Unicode form of each sign.</p>`;
  const tablet = `<rect width="420" height="300" fill="light-dark(#d8c2a0,#3a2b20)"/><path d="M34 40Q210 14 386 38 400 150 388 262 210 288 32 262 18 150 34 40z" fill="#8f5e36"/><path d="M34 34Q210 8 386 32 400 144 388 252 210 278 32 252 18 144 34 34z" fill="#c48a56"/><path d="M42 42Q210 18 378 40" stroke="#e4b27e" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  const view = D.$('#c-view', el), t = D.$('#c-t', el); let cur = 'star';
  const draw = () => {
    const s = S[cur], k = t.value / 100, turn = D.clamp(k * 2, 0, 1), swap = D.clamp((k - .55) / .3, 0, 1);
    view.innerHTML = tablet + `<g transform="translate(210 144) rotate(${-90 * turn}) scale(1.35)" fill="none" stroke="#4d2a10" stroke-linecap="${turn > .4 ? 'butt' : 'round'}" stroke-width="${6 + turn * 3}" ${turn > .6 ? 'stroke-dasharray="30 3"' : ''} opacity="${1 - swap}">${s[3]}</g>
      <text x="210" y="196" text-anchor="middle" font-size="150" style="font-family:var(--signs);fill:#4d2a10" opacity="${swap}">${s[1]}</text>`;
    D.$('#c-stage', el).textContent = k < .2 ? 'Picture, before 3000 BC' : k < .62 ? 'Turned and simplified' : 'Wedges, read “' + s[2] + '”';
  };
  D.choose(el, '#c-pick button', v => { cur = v; D.$('#c-note', el).textContent = S[v][4]; draw(); }, 'star');
  t.addEventListener('input', draw);

  const clay = D.$('#c-clay', el), W = []; let hold = null;
  const wedge = ([x, y, a, l]) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-13-13 13-13 3 6 2 ${l}h-4L-3 6z" fill="#5b3314"/><path d="M-13-13 0 0-2 ${l}-3 6z" fill="#8a5429"/><path d="M-13-14H13" stroke="#e4b27e" stroke-width="2"/></g>`;
  const paint = () => { clay.innerHTML = tablet + W.map(wedge).join('') + (hold ? wedge(hold) : ''); };
  const pt = e => { const b = clay.getBoundingClientRect(); return [(e.clientX - b.left) * 420 / b.width, (e.clientY - b.top) * 300 / b.height]; };
  clay.addEventListener('pointerdown', e => { clay.setPointerCapture(e.pointerId); hold = [...pt(e), 0, 34]; paint(); });
  clay.addEventListener('pointermove', e => { if (!hold) return; const [x, y] = pt(e), dx = x - hold[0], dy = y - hold[1], d = Math.hypot(dx, dy); if (d > 10) { hold[2] = Math.atan2(dy, dx) * 180 / Math.PI - 90; hold[3] = D.clamp(d, 24, 130); } paint(); });
  const drop = () => { if (hold) { W.push(hold); hold = null; paint(); } };
  clay.addEventListener('pointerup', drop); clay.addEventListener('pointercancel', drop);
  D.$('#c-undo', el).onclick = () => { W.pop(); paint(); };
  D.$('#c-clear', el).onclick = () => { W.length = 0; paint(); };
  D.$('#c-show', el).onclick = () => { W.length = 0; paint(); [[210, 78, 0, 130], [140, 145, -90, 140], [160, 95, -45, 60], [262, 197, 135, 40]].forEach((w, i) => setTimeout(() => { W.push(w); paint(); }, D.calm ? 0 : 200 + i * 420)); };
  W.push([210, 78, 0, 130], [140, 145, -90, 140]); paint();
};

/* ---------- 3. Nile year ---------- */
D.scenes.nile = el => {
  const seasons = [['Akhet, the flood', 'The river covers the fields and leaves fresh silt. Farm work stops, and labour is free for royal building.'], ['Peret, the growing', 'Water drains away. Surveyors mark the fields again, and farmers sow emmer wheat, barley and flax.'], ['Shemu, the harvest', 'The river is at its lowest. Grain is cut, measured, taxed and stored.'], ['Five extra days', 'Twelve months of thirty days make 360. Five festival days complete the year.']];
  el.innerHTML = `<div class="pic"><svg id="n-svg" viewBox="0 0 1100 430" preserveAspectRatio="xMidYMid slice" style="height:clamp(280px,38vw,430px)" role="img" aria-label="Cross-section of the Nile valley through the year"></svg></div>
    <div class="river-ui flat"><button type="button" class="main" id="n-play">Play</button><input type="range" id="n-d" min="1" max="365" value="70" aria-label="Day of the year"><output id="n-out"></output></div>
    <p class="say" id="n-say"></p><p id="n-note" style="max-width:46em"></p>`;
  const svg = D.$('#n-svg', el), d = D.$('#n-d', el), r = D.rand(5);
  const stalks = Array.from({length: 230}, () => [r(), r()]).sort((a, b) => a[1] - b[1]);
  const flood = x => x < 130 ? Math.sin(D.clamp(x / 130, 0, 1) * Math.PI) ** .7 : 0;
  function draw() {
    const x = +d.value, s = x > 360 ? 3 : Math.floor((x - 1) / 120), h = flood(x), grow = D.clamp((x - 135) / 110, 0, 1), ripe = D.clamp((x - 225) / 40, 0, 1), cut = D.clamp((x - 268) / 62, 0, 1);
    const water = 372 - h * 92, a = x / 365 * Math.PI * 2;
    let g = `<rect width="1100" height="430" fill="${D.mix('#ffe1a6', '#bfe4ec', h)}"/><circle cx="${820 + Math.cos(a) * 60}" cy="${88 + Math.sin(a) * 24}" r="40" fill="#fff6cf"/>
      <path d="M0 232q170-60 350-24t330-14 420 6v240H0z" fill="#e2b877"/><path d="M330 220 440 96 550 220zM520 224l78-88 78 88z" fill="#fbdc9a"/><path d="M440 96 550 220h-86zM598 136l78 88h-58z" fill="#cf9048"/>
      <path d="M0 252q300-26 620-6t480-6v200H0z" fill="${D.mix('#a97d48', '#4c3524', D.clamp((x - 40) / 70, 0, 1) * (1 - cut))}"/>`;
    for (const [u, w] of stalks) {
      const px = u * 1080 + 10, py = 276 + w * 74; if (py > water - 2) continue;
      if (u < cut) { g += `<path d="M${px} ${py}v-5" stroke="#d9b160" stroke-width="3"/>`; continue; }
      if (grow > w * .25) { const q = (grow - w * .2) * (24 + w * 20), c = D.mix('#4fa14c', '#eebf3d', ripe); g += `<path d="M${px} ${py}q2-${q * .5} 0-${q}m0 ${q * .45}q8-6 9-${q * .4}m-9 ${q * .4}q-8-6-9-${q * .4}" stroke="${c}" stroke-width="3" fill="none" stroke-linecap="round"/>`; }
    }
    if (cut > 0 && cut < 1) g += `<g transform="translate(${cut * 1080 + 6} 318)"><path d="M-16 0q0-36 16-36T16 0z" fill="#fff"/><circle cy="-45" r="10" fill="#7a3c1d"/><path d="M10-26q24-4 24-24" stroke="#5b3418" stroke-width="5" fill="none"/></g>`;
    if (s === 0 && x > 12) g += `<g transform="translate(300 226)"><path d="M-40 0h70v-26h-70z" fill="#f4e3bf"/><path d="M8 0v-26h22V0z" fill="#c9a46c"/>${[56, 82, 108].map(k => `<path d="M${k - 8} 0q0-24 8-24t8 24z" fill="#fff"/><circle cx="${k}" cy="-30" r="6" fill="#7a3c1d"/>`).join('')}<path d="M30-14h80" stroke="#5b3418" stroke-width="3"/></g>`;
    g += `<path d="M0 ${water}q46-10 92 0t92 0 92 0 92 0 92 0 92 0 92 0 92 0 92 0 92 0 92 0 92 0v200H0z" fill="${D.mix('#1f86a8', '#7a6a3c', h * .55)}"/><path d="M0 ${water}q46-10 92 0t92 0 92 0 92 0 92 0 92 0 92 0 92 0 92 0 92 0 92 0 92 0" stroke="#fff" stroke-opacity=".6" stroke-width="4" fill="none"/>`;
    g += `<g transform="translate(${180 + x * 2} ${water + 14})"><path d="M-60-12Q0 22 70-22 60 16 20 16h-40Q-50 14-60-12z" fill="#a9622c"/><path d="M4-8v-88Q58-74 52-10z" fill="#fff6e2"/><path d="M1-104h6v98H1z" fill="#5b3418"/></g>`;
    g += `<g transform="translate(1010 0)"><path d="M0 430V250h44v180z" fill="#e8d3ab"/>${Array.from({length: 9}, (_, i) => `<path d="M0 ${268 + i * 18}h${i % 3 ? 14 : 26}" stroke="#7a4b26" stroke-width="3"/>`).join('')}<path d="M0 ${water}h44v200H0z" fill="#1f86a8" fill-opacity=".45"/></g>`;
    svg.innerHTML = g;
    D.$('#n-out', el).textContent = `Day ${x} of 365`; D.$('#n-say', el).textContent = seasons[s][0]; D.$('#n-note', el).textContent = seasons[s][1] + (x < 12 ? ' The year ideally began when the star Sirius reappeared at dawn, just before the flood.' : '');
  }
  const btn = D.$('#n-play', el); let on = false, last = 0, p = 70;
  const play = v => { on = v; last = 0; p = +d.value >= 365 ? 1 : +d.value; btn.textContent = v ? 'Pause' : 'Play'; };
  btn.onclick = () => play(!on);
  d.addEventListener('input', () => { play(false); draw(); });
  D.loop(el, t => { if (!on) return; if (last) { p += (t - last) * .028; d.value = p; draw(); if (p >= 365) play(false); } last = t; });
  draw();
};

/* ---------- 4. Law and the base-60 clock ---------- */
D.scenes.law = el => {
  const L = {
    eye: ['Someone destroys another’s eye', {noble: ['The offender loses an eye', 1, 196], common: ['One mina, or 60 shekels, of silver', .5, 198], slave: ['Half the slave’s price, paid to the owner', .22, 199]}],
    tooth: ['Someone knocks out a tooth', {noble: ['The offender loses a tooth', .72, 200], common: ['One third of a mina of silver', .3, 201], slave: ['The code sets no penalty for this', 0, 0]}],
    surgeon: ['An operation kills the patient', {noble: ['The surgeon’s hands are cut off', 1, 218], common: ['The code does not say', 0, 0], slave: ['The surgeon replaces the slave with another', .25, 219]}],
    house: ['A badly built house collapses and kills', {noble: ['The builder is put to death, if the victim owned the house', 1, 229], common: ['The code names only owner, son and slave', 0, 0], slave: ['The builder gives the owner another slave', .25, 231]}],
  };
  const R = [['noble', 'Free man of rank'], ['common', 'Commoner'], ['slave', 'Enslaved person']];
  el.innerHTML = `<div class="split"><div class="pic"><svg id="l-svg" viewBox="0 0 700 400" role="img" aria-label="A balance scale comparing harm and penalty"></svg></div>
    <div><label for="l-act"><b>What happened</b></label><select id="l-act" style="margin:6px 0 18px">${Object.entries(L).map(([k, l]) => `<option value="${k}">${l[0]}</option>`).join('')}</select>
    <p style="margin-bottom:6px"><b>Who was harmed</b></p><div class="row" id="l-who">${D.chips(R, 'w')}</div>
    <div aria-live="polite"><p class="say" id="l-say" style="margin-top:22px"></p><p class="dim" id="l-law"></p></div></div></div>
    <p class="fine">Rank names are simplified from <i>awīlum</i>, <i>muškēnum</i> and <i>wardum</i>. The harm on the left never changes. Only the answer does.</p>`;
  const svg = D.$('#l-svg', el); let who = 'noble', act = 'eye', tilt = 0, stop = () => {};
  const draw = () => {
    const w = L[act][1][who][1], a = tilt * 13, rad = a * Math.PI / 180, lx = 350 - 200 * Math.cos(rad), ly = 108 - 200 * Math.sin(rad), rx = 350 + 200 * Math.cos(rad), ry = 108 + 200 * Math.sin(rad), n = Math.round(w * 10);
    const pan = (x, y) => `<path d="M${x} ${y}l-66 128M${x} ${y}l66 128" stroke="#f4b52e" stroke-width="3"/><path d="M${x - 78} ${y + 128}h156q-14 40-78 40t-78-40z" fill="#f4b52e"/><path d="M${x + 20} ${y + 128}h58q-14 40-78 40 38-12 20-40z" fill="#b57a12"/>`;
    svg.innerHTML = `<rect width="700" height="400" fill="#1746a2"/>${Array.from({length: 7}, (_, i) => `<path d="M0 ${i * 58}h700" stroke="#0e3a8c" stroke-width="3"/>`).join('')}
      <path d="M342 90h16v262h-16z" fill="#fff"/><path d="M270 372q0-26 40-26h80q40 0 40 26z" fill="#fff"/><path d="M350 346h40q40 0 40 26h-60z" fill="#b9c9ea"/>
      <path d="M${lx} ${ly}L${rx} ${ry}" stroke="#fff" stroke-width="12" stroke-linecap="round"/><circle cx="350" cy="104" r="17" fill="#f4b52e"/>
      <g transform="translate(${lx} ${ly + 128})"><circle cy="-34" r="34" fill="#c4552d"/><path d="M24-58a34 34 0 0 1-24 58q24-24 24-58z" fill="#8a3115"/></g>
      ${Array.from({length: n}, (_, i) => { const row = i < 4 ? 0 : i < 7 ? 1 : i < 9 ? 2 : 3, c = [4, 3, 2, 1][row], k = i - [0, 4, 7, 9][row]; return `<rect x="${rx - c * 15 + k * 30 + 1}" y="${ry + 128 - 20 - row * 20}" width="28" height="19" rx="3" fill="${k % 2 ? '#dfe6f5' : '#fff'}"/>`; }).join('')}${pan(lx, ly)}${pan(rx, ry)}
      <text x="${lx}" y="${ly + 200}" text-anchor="middle" style="fill:#fff" font-size="20">The harm</text><text x="${rx}" y="${ry + 200}" text-anchor="middle" style="fill:#fff" font-size="20">The answer</text>`;
  };
  const go = () => { const [p, w, n] = L[act][1][who]; D.$('#l-say', el).textContent = p + '.'; D.$('#l-law', el).textContent = n ? `Law ${n}` : 'A silence in the text is also information about whose harm was considered.'; const from = tilt, to = w - 1; stop(); stop = D.tween(700, k => { tilt = from + (to - from) * k; draw(); }); };
  D.$('#l-act', el).addEventListener('change', e => { act = e.target.value; go(); });
  D.choose(el, '#l-who button', v => { who = v; go(); }, 'noble');
};
// Babylonian digits 0 to 59, drawn: corner wedges for tens, upright wedges for ones.
D.sixty = (n, x = 0, col = '#5b3314') => {
  const t = Math.floor(n / 10), o = n % 10; let s = '';
  if (!n) return {w: 30, s: `<g transform="translate(${x} 0)" fill="${col}"><path d="M4 18l14-8v16zM18 40l-14 8V32z" fill-opacity=".4"/></g>`};
  for (let i = 0; i < t; i++) s += `<path d="M${x + i * 17 + 22} 8L${x + i * 17 + 2} 29l20 21-9-21z" fill="${col}"/>`;
  const bx = x + t * 17 + (t ? 12 : 4);
  for (let i = 0; i < o; i++) { const h = o < 4 ? 46 : 16, r = o < 4 ? 0 : Math.floor(i / 3); s += `<path transform="translate(${bx + (o < 4 ? i : i % 3) * 14} ${6 + r * 18})" d="M0 0h13L7.6 7 7.4 ${h}H5.6L5.4 7z" fill="${col}"/>`; }
  return {w: t * 17 + (t ? 12 : 4) + Math.min(3, o) * 14, s};
};
D.scenes.sixty = el => {
  el.innerHTML = `<div class="split even" style="align-items:center"><div class="pic"><svg id="k-svg" viewBox="0 0 440 400" role="img" aria-label="Clock with Babylonian numerals"></svg></div><div><p class="say" id="k-say"></p><p>Sixty divides evenly by 2, 3, 4, 5, 6, 10, 12, 15, 20 and 30, so fractions of an hour come out whole. That practical advantage has outlived the empire by 2,500 years.</p><p class="dim">The Babylonians divided the hour less finely in daily life. Mechanical clocks came much later and took over their sixties from astronomy.</p></div></div>`;
  const svg = D.$('#k-svg', el), say = D.$('#k-say', el); let was = '';
  const face = Array.from({length: 60}, (_, i) => `<path d="M0-${i % 5 ? 180 : 172}V-188" stroke="#fff" stroke-width="${i % 5 ? 2 : 5}" transform="rotate(${i * 6})"/>`).join('') + Array.from({length: 12}, (_, i) => { const a = (i + 1) * Math.PI / 6, g = D.sixty(i + 1, 0, '#fff'); return `<g transform="translate(${Math.sin(a) * 143} ${-Math.cos(a) * 143}) scale(.66) translate(${-g.w / 2 - 2} -28)">${g.s}</g>`; }).join('');
  const draw = () => {
    const n = new Date(), h = n.getHours(), m = n.getMinutes(), s = n.getSeconds(); if (`${h}${m}${s}` === was) return; was = `${h}${m}${s}`;
    let x = 0, dig = ''; for (const v of [h, m, s]) { const g = D.sixty(v, x); dig += g.s; x += g.w + 26; }
    svg.innerHTML = `<rect width="440" height="400" fill="#1746a2"/><g transform="translate(220 200)"><circle r="190" fill="#0e2f72"/>${face}<g stroke-linecap="round"><path d="M0 0V-74" stroke="#f4b52e" stroke-width="13" transform="rotate(${h * 30 + m / 2})"/><path d="M0 0V-112" stroke="#f4b52e" stroke-width="8" transform="rotate(${m * 6})"/><path d="M0 24V-122" stroke="#fff" stroke-width="3" transform="rotate(${s * 6})"/></g><circle r="10" fill="#fff"/><g><rect x="${-x * .3 - 4}" y="34" width="${x * .6 - 4}" height="44" rx="6" fill="#c48a56"/><g transform="translate(${-x * .3 + 4} 39) scale(.6)">${dig}</g></g></g>`;
    say.textContent = `${h} hours, ${m} minutes, ${s} seconds`;
  };
  D.loop(el, draw); draw();
};

/* ---------- 5. Phoenician name ---------- */
D.scenes.letters = el => {
  const A = {
    a: ['𐤀', 'ʾalep, ox', 'Α', 'A', 'Turn an A upside down and the ox’s horns come back.'], b: ['𐤁', 'bet, house', 'Β', 'B', 'The house also survives in the word alphabet: alep, bet.'], g: ['𐤂', 'gimel, perhaps camel or throwing stick', 'Γ', 'C and G', 'Latin split one letter into two.'], d: ['𐤃', 'dalet, door', 'Δ', 'D', 'A tent flap or door became the Greek delta.'],
    h: ['𐤄', 'he', 'Ε', 'E', 'Greek had no use for the breath sound, so it became a vowel.'], w: ['𐤅', 'waw, hook', 'Υ', 'F, U, V, W and Y', 'One hook became five Latin letters.'], z: ['𐤆', 'zayin, perhaps weapon', 'Ζ', 'Z', ''], H: ['𐤇', 'het', 'Η', 'H', ''],
    T: ['𐤈', 'tet', 'Θ', 'none', 'Greek kept it as theta. Latin dropped it.'], y: ['𐤉', 'yod, hand or arm', 'Ι', 'I and J', 'The smallest letter. It is where the word iota comes from.'], k: ['𐤊', 'kap, palm of the hand', 'Κ', 'K', ''], l: ['𐤋', 'lamed, ox goad', 'Λ', 'L', ''], m: ['𐤌', 'mem, water', 'Μ', 'M', 'The ripples are still visible.'],
    n: ['𐤍', 'nun, first a snake, later fish', 'Ν', 'N', ''], s: ['𐤎', 'samek', 'Ξ', 'possibly X', ''], e: ['𐤏', 'ʿayin, eye', 'Ο', 'O', 'An eye. The Greeks used it for a vowel.'], p: ['𐤐', 'pe, mouth', 'Π', 'P', ''], S: ['𐤑', 'sade', 'none in standard Greek', 'none', ''], q: ['𐤒', 'qop', 'Ϙ, later dropped', 'Q', ''], r: ['𐤓', 'resh, head', 'Ρ', 'R', 'A head in profile, seen from the side.'], x: ['𐤔', 'shin, tooth', 'Σ', 'S', 'Turned on its side, it became sigma.'], t: ['𐤕', 'taw, mark', 'Τ', 'T', 'A simple cross, for making your mark.'],
  };
  const spell = s => { s = s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z]/g, ''); const o = [];
    for (let i = 0; i < s.length; i++) { const two = s.slice(i, i + 2), c = s[i];
      if (two === 'sh' || two === 'ch') { o.push('x'); i++; } else if (two === 'th') { o.push('t'); i++; } else if (two === 'ph') { o.push('p'); i++; }
      else if ('aeiou'.includes(c)) { if (i === 0) o.push('a'); } else if (c === s[i - 1]) continue; else o.push(...({c: 'k', f: 'p', j: 'y', v: 'w', x: 'ks'}[c] || c)); }
    return o; };
  el.innerHTML = `<div class="split even"><div><label for="p-in"><b>Name</b></label><input type="text" id="p-in" value="Durant" maxlength="18" autocomplete="off" spellcheck="false" style="margin:6px 0 18px">
    <div class="stone"><div id="p-out" dir="rtl"></div></div><p class="fine" id="p-lat"></p></div><div id="p-info" aria-live="polite"></div></div><p class="fine">An approximation for fun. Phoenician had no letters for many sounds in modern names.</p>`;
  const inp = D.$('#p-in', el), out = D.$('#p-out', el), info = D.$('#p-info', el);
  const pick = k => { const l = A[k]; D.$$('button', out).forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k));
    info.innerHTML = `<div class="steps"><div><b class="sign">${l[0]}</b><span>Phoenician</span></div><div><b>${l[2].length > 2 ? '–' : l[2]}</b><span>Greek</span></div><div><b>${/none|possibly/.test(l[3]) ? '–' : l[3][0]}</b><span>Latin</span></div></div><p class="say">${l[1]}</p><p>Greek: ${l[2]}. Latin: ${l[3]}. ${l[4]}</p>`; };
  const go = () => { const s = spell(inp.value); out.innerHTML = s.map(k => `<button type="button" class="sign" data-k="${k}" aria-label="${A[k][1]}">${A[k][0]}</button>`).join('') || '<span>Type a name with a consonant</span>'; D.$('#p-lat', el).textContent = s.length ? `Read from the right: ${s.map(k => k === 'a' ? 'ʾ' : k === 'x' ? 'sh' : k).join(' ')}` : ''; if (s.length) pick(s[0]); };
  out.addEventListener('click', e => e.target.dataset.k && pick(e.target.dataset.k)); inp.addEventListener('input', go); go();
};

/* ---------- 6. Circle of concern ---------- */
D.scenes.circle = el => {
  const C = [['Kin', 'In the oldest layers, justice is a family matter. Blood is answered with blood, and a clan protects its own.'], ['Tribe and nation', 'Law binds the twelve tribes to each other. God is first of all their God, against other peoples’ gods.'], ['The poor', 'Amos and Isaiah insist that the nation is judged by how it treats those with no power in it.'], ['The stranger', 'The law tells its readers to remember that they were strangers in Egypt, and to treat foreigners among them accordingly.'], ['All nations', 'In exile the vision opens out: one God for everyone, and swords beaten into ploughshares.'],
    ['People not yet born?', 'Climate, debt and machine learning all send costs forward in time. Do future people count the same as we do?'], ['Minds we make?', 'If an artificial system could suffer, how would we find out, and what would we owe it? There is no agreed answer.'], ['Minds we meet?', 'The prophets widened the circle to every human nation. Would the same argument reach beyond our species?']];
  el.innerHTML = `<div class="split even" style="align-items:center"><div><svg id="j-svg" viewBox="-300 -300 600 600" role="group" aria-label="Eight nested circles"></svg></div><div><p class="say" id="j-t" style="font-size:30px"></p><p id="j-p" aria-live="polite" style="min-height:6em"></p><div class="row"><button type="button" id="j-less">Narrower</button><button type="button" class="main" id="j-more">Wider</button></div></div></div>`;
  const svg = D.$('#j-svg', el), cols = ['#33470f', '#46601a', '#5b7b27', '#769a39', '#99bd56', '#cfc8ee', '#b3a8e2', '#9488d2'], R = i => 62 + i * 33; let cur = 2;
  svg.innerHTML = C.map((c, i) => i).reverse().map(i => `<g data-i="${i}" tabindex="0" role="button" aria-label="${C[i][0]}" style="cursor:pointer"><circle r="${R(i)}" fill="${cols[i]}" ${i > 4 ? 'stroke="#170f35" stroke-width="2.5" stroke-dasharray="9 8"' : ''}/><text y="${i ? -R(i) + 23 : 6}" text-anchor="middle" font-size="18" style="fill:${i < 3 ? '#fff' : '#14200a'}">${C[i][0]}</text></g>`).join('') + '<circle id="j-ring" fill="none" stroke="#f4b52e" stroke-width="7" style="pointer-events:none"/>';
  const ring = D.$('#j-ring', el); let stop = () => {}, rr = 0;
  const go = i => { cur = D.clamp(i, 0, 7); D.$('#j-t', el).textContent = C[cur][0]; D.$('#j-p', el).textContent = C[cur][1]; D.$('#j-less', el).disabled = !cur; D.$('#j-more', el).disabled = cur === 7; const from = rr; stop(); stop = D.tween(450, k => { rr = from + (R(cur) - from) * k; ring.setAttribute('r', rr); }); };
  const hit = e => { const g = e.target.closest('[data-i]'); if (g) go(+g.dataset.i); };
  svg.addEventListener('click', hit); svg.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); hit(e); } });
  D.$('#j-less', el).onclick = () => go(cur - 1); D.$('#j-more', el).onclick = () => go(cur + 1); go(2);
};

/* ---------- 7. Message race and tribute ---------- */
D.scenes.race = el => {
  const C = 299792.458, ly = 9.4607e12; // km/s and km
  const T = {susa: ['Sardis to Susa', 2500, 'the length of the royal road'], moon: ['Earth to the Moon', 384400, 'about 384,000 km'], prox: ['Proxima Centauri', 4.246 * ly, 'the nearest star, 4.2 light-years away'], m13: ['Star cluster M13', 25000 * ly, 'where the Arecibo message was aimed, about 25,000 light-years away']};
  const M = [['On foot, 28 km a day', 28 / 86400], ['Persian relay riders, 280 km a day', 280 / 86400], ['Voyager 1, 17 km a second', 17], ['Radio or light', C]];
  const words = s => { const u = [[31557600, 'year'], [86400, 'day'], [3600, 'hour'], [60, 'minute'], [1, 'second']]; if (s < 1) return s < .001 ? 'under a millisecond' : `${Math.max(1, Math.round(s * 1000))} milliseconds`; for (const [k, n] of u) if (s >= k) { let v = s / k, big = ''; if (v >= 1e12) { v /= 1e12; big = ' trillion'; } else if (v >= 1e9) { v /= 1e9; big = ' billion'; } else if (v >= 1e6) { v /= 1e6; big = ' million'; } const t = v >= 100 ? Number(v.toPrecision(2)).toLocaleString('en') : v >= 10 ? Math.round(v) : +v.toFixed(1); return `${t}${big} ${n}${t === 1 && !big ? '' : 's'}`; } };
  el.innerHTML = `<div class="row" id="r-to">${D.chips(Object.entries(T).map(([k, t]) => [k, t[0]]), 'r')}</div><p class="say" id="r-say" style="margin:18px 0"></p><div id="r-bars" class="race"></div><p class="fine">Nobody can walk to a star. The bars show how far each speed falls short. The scale is logarithmic, from a millisecond to a hundred trillion years. Relay speed is an estimate based on the ancient claim of about nine days.</p>`;
  const lo = -3, hi = Math.log10(3.156e21), box = D.$('#r-bars', el);
  box.innerHTML = M.map((m, i) => `<div><span>${m[0]}</span><b></b><div class="lane"><i style="background:${['#7d4e24', '#0b7480', '#7a6cd0', '#f4b52e'][i]}"></i></div></div>`).join('') + `<div class="ticksrow" aria-hidden="true"><div class="lane">${[[1, '1 sec'], [86400, '1 day'], [31557600, '1 yr'], [3.156e10, '1,000 yrs'], [3.156e16, '1 bn yrs']].map(([s, n]) => `<span style="left:${(Math.log10(s) - lo) / (hi - lo) * 100}%">${n}</span>`).join('')}</div></div>`;
  D.choose(el, '#r-to button', k => { const t = T[k]; D.$('#r-say', el).textContent = `${t[0]}: ${t[2]}. A radio message needs ${words(t[1] / C)}.`; D.$$('#r-bars>div:not(.ticksrow)', el).forEach((d, i) => { const s = t[1] / M[i][1]; d.querySelector('b').textContent = words(s); d.querySelector('i').style.width = D.clamp((Math.log10(Math.max(s, .0013)) - lo) / (hi - lo), .008, 1) * 100 + '%'; }); }, 'susa');
};
D.scenes.tribute = el => {
  const d = [['India', 4680], ['Asia Minor, four provinces', 1760], ['Assyria and Babylonia', 1000], ['Egypt', 700]], total = 14560, sum = d.reduce((a, b) => a + b[1], 0);
  const all = [...d, ['All other provinces', total - sum]];
  el.innerHTML = `<p class="say">India alone supplied almost a third of the empire’s 14,560 talents.</p><div class="race trib">${all.map(([n, v], i) => `<div title="${n}: ${v.toLocaleString('en')} talents, ${Math.round(v / total * 100)}% of the total"><span>${n}</span><b>${v.toLocaleString('en')} <small>${Math.round(v / total * 100)}%</small></b><div class="lane"><i style="width:${v / 6420 * 100}%;background:${i === 0 ? '#0b7480' : 'light-dark(#8cbcc0,#4d7f9c)'}"></i></div></div>`).join('')}</div><p class="fine">Total as reported by Durant. “All other provinces” is the remainder. Durant adds that many provinces also paid in kind, including grain from Egypt for 120,000 men.</p>`;
};
