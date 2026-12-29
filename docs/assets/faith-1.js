'use strict';
// Book 4 scenes: the map, and chapters 1 to 5.
const ink4 = Object.fromEntries(BOOK.chapters.map(c => [c.id, c.field]));
const svgOf = (id, w, h, label, extra = '') => `<svg id="${id}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" ${extra}></svg>`;
const each = (n, g) => Array.from({length: n}, (_, i) => g(i)).join('');
// The usual layout: a picture on the left, controls and an explanation on the right, a note below.
const lay = (el, pic, side, note, wide = '') => { el.innerHTML = `<div class="split"><div class="pic ${wide}">${pic}</div><div>${side}</div></div><p class="fine">${note}</p>`; };
const talk = id => `<div aria-live="polite" style="margin-top:16px"><p class="say" id="${id}-s"></p><p id="${id}-p"></p></div>`;
const tell = (id, a, b = '') => { D.$(`#${id}-s`).textContent = a; D.$(`#${id}-p`).textContent = b; };
const word = (x, y, t, s = 18, c = '#1d1206', at = 'middle', w = 700) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="${w}" text-anchor="${at}" style="fill:${c}">${t}</text>`;
// A name on a map, with a pale edge so it reads over any colour.
const mapName = (x, y, t, s = 17, at = 'start', c = '#1d1206') => `<text x="${x}" y="${y}" font-size="${s}" font-weight="700" text-anchor="${at}" style="fill:${c};paint-order:stroke;stroke:#fff;stroke-width:4px;stroke-linejoin:round">${t}</text>`;
const press = (g, go) => { g.onclick = go; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }; };
// A sharp canvas that follows the size of its box. draw(ctx) works in w by h units.
const sheet = (cv, w, h, draw) => {
  const g = cv.getContext('2d'); cv.style.cssText = `display:block;width:100%;aspect-ratio:${w}/${h}`;
  const paint = () => { const k = cv.width / w; g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, w, h); draw(g); };
  new ResizeObserver(() => { const c = Math.round(cv.clientWidth * Math.min(2, devicePixelRatio || 1)); if (c && c !== cv.width) { cv.width = c; cv.height = Math.round(c * h / w); paint(); } }).observe(cv);
  return paint;
};
// On a phone a wide picture scrolls sideways. This keeps the action in view while it plays.
const follow = (pic, k) => { const p = pic.closest('.pic'); if (p) p.scrollLeft = (p.scrollWidth - p.clientWidth) * D.clamp(k, 0, 1); };

/* ---------- Map ---------- */
D.scenes.atlas = el => {
  const civ = [
    ['fall', 'Rome', 'rome', 325, 476], ['justinian', 'Constantinople', 'constantinople', 330, 1204], ['persia', 'Ctesiphon', 'ctesiphon', 325, 637], ['muhammad', 'Mecca', 'mecca', 570, 700], ['caliphs', 'Baghdad', 'baghdad', 762, 1258], ['cordoba', 'Córdoba', 'cordoba', 756, 1031],
    ['khayyam', 'Nishapur', 'nishapur', 1040, 1221], ['byzantium', 'Kyiv', 'kyiv', 880, 1240], ['jews', 'Cairo', 'cairo', 969, 1300], ['monks', 'Jarrow', 'jarrow', 650, 800], ['charlemagne', 'Aachen', 'aachen', 780, 870], ['vikings', 'Birka', 'birka', 790, 1000], ['crusades', 'Jerusalem', 'jerusalem', 1095, 1291],
    ['towns', 'Venice', 'venice', 1000, 1300], ['francis', 'Assisi', 'assisi', 1205, 1260], ['cathedrals', 'Paris', 'paris', 1140, 1300], ['wisdom', 'Toledo', 'toledo', 1085, 1260],
  ];
  const trips = [
    [376, 'steppe', 'danube', 'Huns push the Goths over the Danube'], [410, 'danube', 'rome', 'Alaric enters Rome'], [533, 'constantinople', 'carthage', 'Justinian’s fleet retakes Africa'], [597, 'rome', 'canterbury', 'Monks sail for Kent'], [622, 'mecca', 'medina', 'Muhammad moves to Medina'], [637, 'medina', 'ctesiphon', 'The Arabs defeat Persia'],
    [711, 'kairouan', 'cordoba', 'An army crosses to Spain'], [762, 'damascus', 'baghdad', 'The capital moves to Baghdad'], [793, 'denmark', 'lindisfarne', 'Vikings raid Lindisfarne'], [802, 'baghdad', 'aachen', 'An elephant for Charlemagne'], [863, 'constantinople', 'velehrad', 'Cyril and Methodius go north'], [922, 'baghdad', 'volga', 'Ibn Fadlan meets the Rus'], [988, 'constantinople', 'kyiv', 'Kyiv takes the Greek faith'],
    [1099, 'clermont', 'jerusalem', 'Crusaders take Jerusalem'], [1145, 'toledo', 'paris', 'Arabic science in Latin'], [1165, 'cordoba', 'cairo', 'Maimonides finds a refuge'], [1204, 'venice', 'constantinople', 'Crusaders sack the city'], [1219, 'assisi', 'damietta', 'Francis goes to the sultan'], [1258, 'samarkand', 'baghdad', 'The Mongols take Baghdad'], [1302, 'florence', 'ravenna', 'Dante goes into exile'],
  ];
  const off = {rome: [-14, 14, 'end'], constantinople: [14, -8], ctesiphon: [14, 22], mecca: [14, 4], baghdad: [14, -8], cordoba: [-13, 16, 'end'], nishapur: [0, -16, 'middle'], kyiv: [14, -4], cairo: [-14, 14, 'end'], jarrow: [-14, 4, 'end'], aachen: [14, 6], birka: [14, -4], jerusalem: [14, 16], venice: [14, -4], assisi: [14, 10], paris: [-14, 10, 'end'], toledo: [-14, -4, 'end']};
  D.atlas(el, {P: MAP.pts, civ, trips, off, colors: ink4, min: 325, max: 1325, start: 1100, box: [170, 60, 860, 576], land: 'land-4.svg', look: .5, label: 'Map of Europe, the Mediterranean and the Near East', bend: () => .16, fade: 70, gap: 34, grow: 24, say: 'Important now', none: 'An empire that still thinks of itself as the world.',
    note: 'Spans are approximate and show when each place matters most in this book. All of these cities stood before or after the dates given here.'});
};

/* ---------- Fall: peoples on the move ---------- */
D.scenes.peoples = el => {
  const P = MAP.pts, A = 370, Z = 580;
  const who = [
    ['Goths', '#1f7a3d', [[370, 'thrace', 640, 318], [376, 'danube'], [378, 'adrianople'], [396, 'athens'], [402, '', 474, 345], [410, 'rome'], [413, '', 420, 360], [418, '', 372, 360], [507, 'toledo']], 'They came as refugees in 376, beat an emperor in 378 and took Rome in 410. In 418 they were given land round Toulouse. Their kings then ruled Spain until 711.'],
    ['Huns', '#7d1f5a', [[370, 'steppe'], [395, '', 664, 318], [434, 'pannonia'], [451, '', 408, 298], [452, '', 478, 342], [454, 'pannonia']], 'Horse archers from the steppe. Attila took tribute from both emperors, was stopped in Gaul in 451 and died in 453. His empire broke up within two years.'],
    ['Vandals', '#c0392b', [[400, '', 500, 268], [406, '', 436, 280], [409, '', 345, 372], [420, '', 318, 446], [429, '', 330, 474], [439, 'carthage'], [455, 'rome']], 'They crossed the frozen Rhine at the end of 406, walked through Gaul and Spain, and sailed to Africa. From Carthage they cut off Rome’s bread.'],
    ['Angles and Saxons', '#8a5a12', [[420, 'saxony'], [449, 'canterbury'], [500, '', 356, 240], [570, 'york']], 'They rowed to Britain after the legions left in about 410, as raiders, hired guards and settlers. Their language became English.'],
    ['Franks', '#2d5da8', [[380, '', 428, 246], [450, '', 408, 268], [486, 'paris'], [507, '', 374, 344], [534, '', 424, 330]], 'They moved the least and lasted the longest. Clovis became a Catholic about 500, which won him the bishops, and France has their name.'],
    ['Ostrogoths', '#4a7d8c', [[455, '', 560, 338], [475, '', 598, 372], [489, '', 498, 338], [493, 'ravenna'], [553, 'montecassino']], 'Theodoric took Italy in 493 and ruled it well for over thirty years, with Romans in office. Justinian’s armies destroyed the kingdom and much of Italy with it.'],
    ['Slavs', '#5b5964', [[500, '', 640, 256], [550, '', 610, 322], [580, '', 592, 384]], 'Farming families from the plains between the Dnieper and the Carpathians. They appear late in the records and changed the map more than anyone.'],
  ].map(([n, c, p, t]) => ({n, c, t, p: p.map(([y, k, a, b]) => [y, ...(a ? [a, b] : P[k])])}));
  const news = [[370, 'The frontier holds', 'Rome has guards on the Rhine and the Danube, and many of them are Germans.'], [376, 'The Goths ask for shelter', 'Tens of thousands wait on the river bank. The emperor says yes. His officers sell them dog meat at the price of slaves.'], [378, 'Adrianople', 'The emperor Valens dies in battle with two thirds of his field army.'], [395, 'Two empires', 'East and West have separate courts from now on, and seldom help each other.'], [406, 'The Rhine is open', 'Vandals and others cross in midwinter. Nobody pushes them back.'], [410, 'Rome is taken', 'For three days the Goths plunder it, and spare the churches.'], [429, 'Africa is lost', 'Without African grain and taxes the West cannot pay its soldiers.'], [451, 'Attila is turned back', 'Romans and Goths fight side by side in Champagne.'], [476, 'No emperor in the West', 'Odoacer sends the imperial robes to Constantinople. One emperor, he says, is enough.'], [493, 'A Gothic king in Ravenna', 'Theodoric repairs aqueducts and keeps the Senate.'], [533, 'Justinian strikes back', 'The East retakes Africa in one summer and Italy in twenty years.'], [560, 'New peoples, new names', 'Under the kingdoms the outlines of France, England and Spain are already there.']];
  let year = 370, pick = -1, stop = () => {};
  el.innerHTML = `<div class="pic wide"><svg id="pp" viewBox="280 140 560 360" role="img" aria-label="Map of peoples moving into the Roman empire"></svg></div><div class="river-ui flat"><button type="button" id="pp-go">Play</button><input type="range" id="pp-r" min="${A}" max="${Z}" value="370" aria-label="Year"><output id="pp-o"></output></div>
    <div class="split"><div>${talk('pp').replace('margin-top:16px', 'margin-top:4px')}</div><div class="row" id="pp-c">${who.map((w, i) => `<button type="button" data-w="${i}" aria-pressed="false"><i style="display:inline-block;width:14px;height:14px;border-radius:50%;background:${w.c};box-shadow:0 0 0 2px #fff;margin-right:9px"></i>${w.n}</button>`).join('')}</div></div>
    <p class="fine">Routes are simplified. These were armies, families and hangers-on whose membership changed as they went, and most people in every province stayed where they were.</p>`;
  const svg = D.$('#pp', el);
  const at = (p, y) => { for (let i = 1; i < p.length; i++) if (y <= p[i][0]) { const k = D.clamp((y - p[i - 1][0]) / (p[i][0] - p[i - 1][0]), 0, 1); return [D.lerp(p[i - 1][1], p[i][1], k), D.lerp(p[i - 1][2], p[i][2], k), i]; } return [...p.at(-1).slice(1), p.length]; };
  // Names take the first place beside their marker that no city or other name is using.
  let used = [];
  const tag = (x, y, name, ink) => {
    const end = x > 700, wide = name.length * 7.6, spots = [[12, -9], [12, 24], [12, -28], [12, 43], [-12, -9]];
    const box = ([dx, dy]) => { const back = end || dx < 0; return {x: back ? x - 12 - wide : x + 12, y: y + dy - 13, w: wide, h: 17, back}; };
    const free = b => !used.some(u => b.x < u.x + u.w && u.x < b.x + b.w && b.y < u.y + u.h && u.y < b.y + b.h);
    const spot = spots.find(s => free(box(s))) || spots[0], b = box(spot);
    used.push(b);
    return mapName(b.back ? x - 12 : x + 12, y + spot[1], name, 15, b.back ? 'end' : 'start', ink);
  };
  const draw = () => {
    used = ['rome', 'constantinople', 'carthage', 'paris', 'ravenna'].map(k => ({x: k === 'paris' ? P[k][0] - 45 : P[k][0] + 6, y: P[k][1] - (k === 'carthage' ? -5 : 8), w: k.length * 7, h: 16}));
    svg.innerHTML = `<rect x="280" y="140" width="560" height="360" fill="#8fc4d2"/><filter id="pp-b"><feGaussianBlur stdDeviation="5"/></filter><mask id="pp-l" style="mask-type:luminance"><image href="../assets/land-4.svg" width="1200" height="640"/></mask><g mask="url(#pp-l)"><rect x="280" y="140" width="560" height="360" fill="#e9dcb6"/><path d="M300 200L372 196 400 256 440 262 452 300 520 312 560 340 600 346 650 340 660 372 740 400 760 440 720 520 280 520z" filter="url(#pp-b)" fill="#a63a24" fill-opacity="${.34 * (1 - D.clamp((year - 405) / 75, 0, 1) * .75)}"/><path d="M560 330L640 340 660 372 740 400 760 440 720 520 560 520 540 400z" filter="url(#pp-b)" fill="#6a2f86" fill-opacity=".32"/>${year > 533 ? `<path d="M430 430L540 340 540 420 500 470 430 470z" fill="#6a2f86" fill-opacity="${.32 * D.clamp((year - 533) / 20, 0, 1)}"/>` : ''}</g>` +
      ['rome', 'constantinople', 'carthage', 'paris', 'ravenna'].map(k => `<circle cx="${P[k][0]}" cy="${P[k][1]}" r="4.5" fill="#1d1206" stroke="#fff" stroke-width="1.5"/>` + mapName(P[k][0] + (k === 'paris' ? -9 : 9), P[k][1] + (k === 'carthage' ? 17 : k === 'paris' ? 14 : 5), k[0].toUpperCase() + k.slice(1), 13, k === 'paris' ? 'end' : 'start')).join('') +
      who.map((w, i) => { if (year < w.p[0][0] - 6) return ''; const [x, y, n] = at(w.p, year), pts = w.p.slice(0, n).map(q => q.slice(1)).concat([[x, y]]), o = pick < 0 || pick === i ? 1 : .2; return `<g opacity="${o}"><polyline points="${pts.map(q => q.join()).join(' ')}" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" stroke-opacity=".8"/><polyline points="${pts.map(q => q.join()).join(' ')}" fill="none" stroke="${w.c}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><g transform="translate(${x} ${y})"><circle r="9" fill="${w.c}" stroke="#fff" stroke-width="2.5"/><path d="M-3 4V-5l7 3-7 3" stroke="#fff" stroke-width="1.6" fill="#fff"/></g>${pick < 0 || pick === i ? tag(x, y, w.n, w.c) : ''}</g>`; }).join('');
    D.$('#pp-r', el).value = year; D.$('#pp-o', el).textContent = `AD ${Math.round(year)}`;
    if (pick < 0) { const e = news.filter(n => n[0] <= year + .5).at(-1); if (D.$('#pp-s', el).textContent !== e[1]) tell('pp', e[1], e[2]); }
  };
  const play = (a, z, ms) => { stop(); D.$('#pp-go', el).textContent = 'Pause'; const t = D.tween(ms, k => { year = a + (z - a) * k; follow(svg, pick === 1 ? 1 - k : .25); draw(); }, () => { D.$('#pp-go', el).textContent = 'Play'; stop = () => {}; stop.on = 0; }); stop = () => { t(); D.$('#pp-go', el).textContent = 'Play'; stop = () => {}; }; stop.on = 1; };
  D.$('#pp-go', el).onclick = () => stop.on ? stop() : play(year > Z - 5 ? A : year, Z, 22000 * (Z - (year > Z - 5 ? A : year)) / (Z - A));
  D.$('#pp-r', el).oninput = e => { stop(); year = +e.target.value; draw(); };
  const bs = D.$$('[data-w]', el);
  bs.forEach((b, i) => b.onclick = () => { stop(); pick = pick === i ? -1 : i; bs.forEach((x, k) => x.setAttribute('aria-pressed', k === pick)); if (pick < 0) { D.$('#pp-s', el).textContent = ''; return draw(); } const w = who[i]; tell('pp', w.n, w.t); play(w.p[0][0], Math.min(Z, w.p.at(-1)[0]), 7000); });
  draw();
};

/* ---------- Justinian: a dome on a square ---------- */
D.scenes.dome = el => {
  const say = [['Four piers, one square', 'The room below must be square, so that people can process and stand. A dome is round. Where will its edge rest?'], ['Four arches', 'Each arch carries weight to two piers. Now there are four points where a circle could touch, and four empty corners.'], ['Pendentives fill the corners', 'Four curved triangles, each a slice of one larger sphere, close the gaps. Together their top edges make a perfect circle.'], ['Forty windows', 'A dome wants to crack at its foot. The builders put windows there, between ribs, so the weak zone was already open. Light pours in and the dome seems to float.'], ['The dome', 'It is thin brick and mortar, about 31 metres across. Now choose how high it curves, and shake the ground.']];
  let step = 4, rise = .86, turn = .62, fell = 0, shake = 0, stop = () => {};
  lay(el, svgOf('dm', 700, 600, 'A church seen from above one corner, with a dome on pendentives'), `<div class="blocks" id="dm-c">${D.chips(['Piers', 'Arches', 'Pendentives', 'Windows', 'Dome'].map((t, i) => [i, `${i + 1}. ${t}`]), 'k')}</div>
    <label class="rng" for="dm-h" style="margin-top:14px">Height of the dome <small id="dm-ho"></small><input type="range" id="dm-h" min="30" max="110" value="86"></label><label class="rng" for="dm-t">Walk round it <input type="range" id="dm-t" min="0" max="157" value="62"></label><div class="row"><button type="button" class="main" id="dm-q">Shake the ground</button></div>${talk('dm')}`,
  'Simplified. The first dome of 537 was about six metres lower than the one built after it fell in 558. The higher one also cracked, in 989 and 1346, and was mended. The half domes at two sides are left out here.');
  const svg = D.$('#dm', el), S = 134;
  // Turns a point of the building into a point of the picture.
  const at = (x, y, z) => { const c = Math.cos(turn), s = Math.sin(turn), u = x * c - y * s, v = x * s + y * c; return [350 + u * S * 1.24 + (shake ? Math.sin(shake * 40) * 5 : 0), 474 + v * S * .52 - z * S * 1.02, v]; };
  const face = (pts, a, lit) => { const q = pts.map(p => at(...p)); return [q.reduce((s, p) => s + p[2], 0) / q.length, `<path d="M${q.map(p => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L')}z" fill="${D.mix(a, lit < 0 ? '#2a1748' : '#fff4dc', Math.abs(lit))}" stroke="#2a1748" stroke-opacity=".28" stroke-width=".8"/>`]; };
  const light = (x, y) => { const c = Math.cos(turn), s = Math.sin(turn); return D.clamp((-(x * c - y * s) * .8 + (x * s + y * c) * .35) * .55, -.55, .5); };
  const draw = () => {
    const F = [], N = 40, base = 1.05, h = rise, R = (1 + h * h) / (2 * h), zc = base + 1 + .24 + h - R;
    [[1, 1], [1, -1], [-1, -1], [-1, 1]].forEach(([a, b]) => { for (const [dx, dy, ex, ey] of [[0, 1, 1, 0], [1, 0, 0, 1], [0, -1, 1, 0], [-1, 0, 0, 1]]) { const w = .15, X = a * 1.15 + dx * w, Y = b * 1.15 + dy * w; F.push(face([[X - ex * w, Y - ey * w, 0], [X + ex * w, Y + ey * w, 0], [X + ex * w, Y + ey * w, base + (step ? .1 : 0)], [X - ex * w, Y - ey * w, base + (step ? .1 : 0)]], '#d9a479', light(dx, dy))); } });
    if (step > 0) for (const [ax, sg] of [[0, 1], [0, -1], [1, 1], [1, -1]]) for (let i = 0; i < 18; i++) { const t = Math.PI * i / 18, u = Math.PI * (i + 1) / 18, w = z => ax ? [sg * 1.02, z[0], base + z[1]] : [z[0], sg * 1.02, base + z[1]], o = z => ax ? [sg * 1.02, z[0], base + z[1]] : [z[0], sg * 1.02, base + z[1]], c = (r, k) => [Math.cos(k) * r, Math.sin(k) * r]; F.push(face([w(c(1, t)), w(c(1, u)), o(c(1.17, u)), o(c(1.17, t))], i % 2 ? '#a8503a' : '#e8c49a', light(ax ? sg : 0, ax ? 0 : sg) * .6)); }
    if (step > 1) for (let q = 0; q < 4; q++) for (let i = 0; i < 9; i++) for (let j = 0; j < 7; j++) { const p = (a, b) => { const th = q * Math.PI / 2 + a / 9 * Math.PI / 2, m = Math.max(Math.abs(Math.cos(th)), Math.abs(Math.sin(th))), out = 1 / m, r = D.lerp(1, out, b / 7), z = Math.sqrt(Math.max(0, 2 - r * r)); return [Math.cos(th) * r, Math.sin(th) * r, base + z]; }; const m = q * Math.PI / 2 + (i + .5) / 9 * Math.PI / 2; F.push(face([p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1)], '#f0c65a', -light(Math.cos(m), Math.sin(m)) * .7)); }
    if (step > 2) for (let i = 0; i < N; i++) { const a = i / N * 2 * Math.PI, b = (i + 1) / N * 2 * Math.PI, p = (t, z) => [Math.cos(t), Math.sin(t), base + 1 + z]; F.push(face([p(a, 0), p(b, 0), p(b, .24), p(a, .24)], '#e8c49a', light(Math.cos(a), Math.sin(a)))); const c = D.lerp(a, b, .22), d = D.lerp(a, b, .78), f2 = face([p(c, .04), p(d, .04), p(d, .2), p(c, .2)], '#ffe28a', .2); F.push([f2[0] + .001, f2[1]]); }
    if (step > 3) for (let j = 0; j < 11; j++) for (let i = 0; i < N; i++) { const p = (a, b) => { const top = Math.asin(1 / R), ph = top * (1 - b / 11) * (h > 1 ? 1 : 1), r = Math.sin(ph) * R, z = zc + Math.cos(ph) * R; const t = a / N * 2 * Math.PI; return [Math.cos(t) * r, Math.sin(t) * r, z]; }, m = (i + .5) / N * 2 * Math.PI, gone = fell && (i > 3 && i < 21) && j > 1 + (i * 7) % 3; if (gone && fell > .5) continue; const Q = [p(i, j), p(i + 1, j), p(i + 1, j + 1), p(i, j + 1)].map(v => gone ? [v[0], v[1], v[2] - fell * 2.4] : v); F.push(face(Q, i % 5 === 0 ? '#aab6c4' : '#c3cedb', light(Math.cos(m), Math.sin(m)) + .1 * j / 11)); }
    F.sort((a, b) => a[0] - b[0]);
    const push = 1 / h, arrow = s => `<g transform="translate(${350 + s * 196} ${246 - 40 * h}) scale(${s} 1)"><path d="M0-${5 + push * 5}H${18 + push * 26}v-${5 + push * 5}l22 ${10 + push * 10}-22 ${10 + push * 10}v-${5 + push * 5}H0z" fill="#e0453a"/></g>`;
    svg.innerHTML = `<defs><linearGradient id="dm-g" x2="0" y2="1"><stop stop-color="#cfe1f2"/><stop offset="1" stop-color="#f7e6cb"/></linearGradient></defs><rect width="700" height="600" fill="url(#dm-g)"/><path d="M${[[-1.5, -1.5], [1.5, -1.5], [1.5, 1.5], [-1.5, 1.5]].map(([x, y]) => at(x, y, 0).slice(0, 2).join(' ')).join('L')}z" fill="#dcc9a2"/>${step > 2 && !fell ? `<path d="M${[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => at(x * .8, y * .8, 0).slice(0, 2).join(' ')).join('L')}z" fill="#ffe9a8"/>` : ''}` + F.map(x => x[1]).join('') + (step > 3 && !fell ? arrow(1) + arrow(-1) + word(20, 40, `Outward push: ${push > 1.45 ? 'very strong' : push > 1.15 ? 'strong' : 'moderate'}`, 21, '#a32a20', 'start') : '');
    D.$('#dm-ho', el).textContent = rise < .62 ? 'flat, like the first one' : rise < 1 ? 'higher, like the one that stands' : 'a full half circle';
  };
  const set = D.choose(el, '#dm-c button', v => { step = +v; fell = 0; tell('dm', ...say[step]); draw(); }, 4);
  D.$('#dm-h', el).oninput = e => { rise = e.target.value / 100; fell = 0; if (step < 4) set(4); draw(); };
  D.$('#dm-t', el).oninput = e => { turn = e.target.value / 100; draw(); };
  D.$('#dm-q', el).onclick = () => { stop(); if (step < 4) set(4); fell = 0; const bad = rise < .62; stop = D.tween(1900, k => { shake = k < .6 && !D.calm ? k : 0; fell = bad ? D.clamp((k - .45) / .5, 0, 1) : 0; draw(); }, () => { shake = 0; draw(); tell('dm', bad ? 'It has fallen' : 'It holds', bad ? 'A flat dome pushes outward harder than the piers can bear. In May 558, after earthquakes, part of the first dome came down. Isidore’s nephew rebuilt it higher.' : 'A higher curve sends more of the weight straight down. This is close to the shape that has stood, with repairs, since 563.'); }); };
};

/* ---------- Justinian: the plague ---------- */
D.scenes.sickness = el => {
  const W = 36, H = 20, cs = 20, col = ['#e9d6b0', '#e0a23a', '#c0302a', '#4b3a52', '#7fae8c'];
  let crowd = 2, act = 'none', days = [], day = 0, stop = () => {};
  lay(el, `<canvas id="sk" role="img" aria-label="Houses of a harbour city, coloured by health"></canvas>`, `<div class="blocks" id="sk-a">${D.chips([['none', 'People carry on'], ['flee', 'The rich flee to other quarters'], ['stay', 'Sick houses are kept apart'], ['port', 'Ships wait forty days outside']], 'a')}</div><label class="rng" for="sk-d" style="margin-top:14px">Crowding <small id="sk-do"></small><input type="range" id="sk-d" min="1" max="3" value="2"></label><button type="button" class="main" id="sk-go">Let the ship dock</button>${talk('sk')}`,
  'A toy model with invented numbers, in which sickness passes between nearby houses. Real plague moved with rats, fleas and people. Forty days of waiting, the quarantena, was a Venetian idea of the fourteenth and fifteenth centuries, far too late for Justinian.');
  const paint = sheet(D.$('#sk', el), 720, 470, g => {
    g.fillStyle = '#5f9fb4'; g.fillRect(0, 0, 720, 470); g.fillStyle = '#c9b487'; g.beginPath(); g.moveTo(0, 0); g.lineTo(720, 0); g.lineTo(720, 412); for (let x = 720; x >= 0; x -= 40) g.lineTo(x, 408 + Math.sin(x / 47) * 6); g.closePath(); g.fill();
    const s = days[day] || days[0]; for (let i = 0; i < W * H; i++) { const x = i % W * cs, y = (i / W | 0) * cs; g.fillStyle = 'rgba(60,30,20,.25)'; g.fillRect(x + 4, y + 5, 15, 15); g.fillStyle = s[i] ? col[s[i]] : ['#e9d6b0', '#dfc797', '#f1e3c4', '#d9b98a'][(i * 7 + (i / W | 0) * 5) % 4]; g.fillRect(x + 2, y + 2, 15, 15); g.fillStyle = 'rgba(255,255,255,.28)'; g.fillRect(x + 2, y + 2, 15, 7); }
    g.fillStyle = '#5b3218'; g.beginPath(); g.moveTo(330, 432); g.lineTo(394, 432); g.lineTo(382, 450); g.lineTo(342, 450); g.closePath(); g.fill(); g.fillStyle = '#fff4dc'; g.beginPath(); g.moveTo(360, 430); g.lineTo(360, act === 'port' ? 408 : 402); g.lineTo(386, 428); g.fill();
    g.font = '700 22px "Alegreya Sans",sans-serif'; g.fillStyle = '#fff'; g.fillText(`Day ${day}`, 16, 452);
  });
  const run = () => {
    const r = D.rand(4 + crowd * 7 + act.length * 13), state = new Uint8Array(W * H), left = new Uint8Array(W * H), hit = i => { state[i] = 1; left[i] = 3 + r() * 3 | 0; };
    days = [state.slice()]; const late = act === 'port' ? 40 : 0, seed = [W * (H - 1) + 17, W * (H - 1) + 18, W * (H - 1) + 19];
    for (let d = 1; d <= 100; d++) {
      if (d === 1 && act !== 'port') seed.forEach(hit);
      const now = state.slice();
      for (let i = 0; i < W * H; i++) { if (now[i] !== 1 && now[i] !== 2) continue; const x = i % W, y = i / W | 0, tries = (act === 'stay' ? .8 : 1) * (act === 'stay' && now[i] === 2 ? .12 : [0, .5, .72, 1.15][crowd]);
        for (let k = 0; k < 2; k++) if (r() < tries * .3) { const far = act === 'flee' && r() < .16, a = far ? r() * W | 0 : x + (r() * 5 | 0) - 2, b = far ? r() * H | 0 : y + (r() * 5 | 0) - 2; if (a >= 0 && b >= 0 && a < W && b < H && !state[b * W + a]) hit(b * W + a); }
        if (!--left[i]) { if (now[i] === 1) { state[i] = 2; left[i] = 4 + r() * 4 | 0; } else state[i] = r() < .55 ? 3 : 4; } }
      days.push(state.slice());
    }
  };
  const count = s => [0, 1, 2, 3, 4].map(k => s.reduce((n, v) => n + (v === k), 0) / (W * H));
  D.$('#sk-go', el).onclick = () => { stop(); run(); stop = D.tween(9000, k => { day = Math.round(k * 100); paint(); const c = count(days[day]); tell('sk', `${Math.round((1 - c[0]) * 100)} percent of houses touched`, `${Math.round((c[1] + c[2]) * 100)} percent are ill now, and ${Math.round(c[3] * 100)} percent have lost someone.`); }, () => { const c = count(days[100]); tell('sk', act === 'port' ? 'The sickness burned out on the ship' : `${Math.round((1 - c[0]) * 100)} percent of houses touched`, act === 'port' ? 'The crew suffered and the city did not. It needed an idea that nobody had yet, that a healthy-looking ship can be dangerous.' : act === 'flee' ? 'Flight planted new outbreaks all over the city. Doctors gave the same advice for a thousand years: leave fast, go far, come back late.' : act === 'stay' ? 'Slower and smaller. It works only if someone brings food to the closed houses.' : 'Procopius says that at the peak five thousand died in a day, and then ten thousand. The figures may be high. The silence in the markets was real.'); }); };
  D.choose(el, '#sk-a button', v => { act = v; stop(); run(); day = 0; paint(); tell('sk', 'A grain ship from Egypt is in sight', 'Choose what the city does, and let it dock.'); }, 'none');
  D.$('#sk-d', el).oninput = e => { crowd = +e.target.value; D.$('#sk-do', el).textContent = ['', 'garden city', 'busy city', 'packed streets'][crowd]; stop(); run(); day = 0; paint(); };
  D.$('#sk-do', el).textContent = 'busy city';
};

/* ---------- Persia: chess ---------- */
D.scenes.counsellor = el => {
  const ray = (dirs, n) => (x, y) => dirs.flatMap(([a, b]) => Array.from({length: n}, (_, i) => [x + a * (i + 1), y + b * (i + 1)])), dg = [[1, 1], [1, -1], [-1, 1], [-1, -1]], st = [[1, 0], [-1, 0], [0, 1], [0, -1]], kn = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]];
  const men = {
    q: ['The counsellor', ray(dg, 1), 'The queen', ray([...dg, ...st], 7), 'Persian farzin, a minister. It crept one square at a time and stayed near its king.', 'In Spain and Italy, about 1475, it became a queen and the strongest piece on the board. Several powerful queens were ruling at the time, and people have long suspected a connection.'],
    b: ['The elephant', (x, y) => dg.map(([a, b]) => [x + 2 * a, y + 2 * b]), 'The bishop', ray(dg, 7), 'It jumped exactly two squares and could reach only eight squares of the whole board. Arabic al-fil, the elephant, is still its name in Spanish.', 'Europeans did not know elephants. They took the two tusks on top for a mitre, and in English it became a bishop.'],
    r: ['The chariot', ray(st, 7), 'The rook', ray(st, 7), 'Persian rukh. It has never changed, and for nine hundred years it was the most powerful piece.', 'The same move, and nearly the same word. Italians turned it into a tower.'],
    n: ['The horse', (x, y) => kn.map(([a, b]) => [x + a, y + b]), 'The knight', (x, y) => kn.map(([a, b]) => [x + a, y + b]), 'It has jumped in this way since India. Fifteen centuries, and not one rule changed.', 'The same leap in every country that plays.'],
    k: ['The shah', ray([...dg, ...st], 1), 'The king', ray([...dg, ...st], 1), 'When he was attacked, players called out shah. When he was lost, shah mat, the king is helpless. That is our check, and our checkmate.', 'He gained one new trick in Europe, hiding behind his rook. It is called castling.'],
  };
  let who = 'q', age = 0, pos = [3, 4], grain = -1, stop = () => {};
  lay(el, svgOf('ch', 640, 640, 'A chessboard showing where a piece can move'), `<div class="blocks" id="ch-m">${D.chips([['q', 'Counsellor or queen'], ['b', 'Elephant or bishop'], ['r', 'Chariot or rook'], ['n', 'Horse or knight'], ['k', 'Shah or king']], 'p')}</div><div class="row" id="ch-a" style="margin-top:12px">${D.chips([[0, 'Persia, about 600'], [1, 'Europe, after 1475']], 'a')}</div>${talk('ch')}<div class="row"><button type="button" id="ch-g">The inventor’s reward</button></div>`,
  'Select any square to move the piece there. Old rules follow Arabic manuals of the ninth and tenth centuries, which describe the Persian game. The tale of the grains is a legend, first written down about 1256 by Ibn Khallikan.');
  const svg = D.$('#ch', el);
  const shape = {q: 'M-20 26h40l-5-12Q10-2 12-16h-24q2 14-3 30zM-24-16l6-22 10 12 8-18 8 18 10-12 6 22z', b: 'M-22 26h44l-6-14q-8-10-2-22 6-16-14-32-20 16-14 32 6 12-2 22zM-4-46h8v8h-8z', r: 'M-24 26h48l-6-14-4-26h8v-20H12v8H5v-8H-5v8h-7v-8h-10v20h8l-4 26z', n: 'M-22 26h42q4-40-14-60l-6-8-4 8q-18 6-24 26l10 8 14-8q-2 12-14 18z', k: 'M-22 26h44l-6-14q-4-14 6-26-4-14-18-10v-8h8v-8h-8v-8h-8v8h-8v8h8v8q-14-4-18 10 10 12 6 26z'};
  const big = n => n < 1e15 ? n.toLocaleString('en') : n.toLocaleString('en', {maximumSignificantDigits: 3});
  const draw = () => {
    const m = men[who], go = m[1 + age * 2](...pos).filter(([x, y]) => x >= 0 && y >= 0 && x < 8 && y < 8), hit = new Set(go.map(p => p.join()));
    svg.innerHTML = `<rect width="640" height="640" fill="#5a3216"/>` + each(64, i => { const x = i % 8, y = i / 8 | 0, dark = (x + y) % 2, X = 20 + x * 75, Y = 20 + y * 75, on = grain < 0 && hit.has(`${x},${y}`), gr = grain >= 0 && i <= grain; return `<g class="node" data-x="${x}" data-y="${y}" tabindex="${grain < 0 ? 0 : -1}" role="button" aria-label="Column ${x + 1}, row ${y + 1}"><rect x="${X}" y="${Y}" width="75" height="75" fill="${gr ? D.mix('#fff3cf', '#c98a1c', Math.min(1, i / 40)) : dark ? '#b67a45' : '#f3dfb8'}"/>${on ? `<circle cx="${X + 37.5}" cy="${Y + 37.5}" r="15" fill="#0e6b62"/>` : ''}${gr && i < 6 ? each(2 ** i, k => `<circle cx="${X + 12 + k % 6 * 10}" cy="${Y + 14 + (k / 6 | 0) * 10}" r="3.4" fill="#8a5a12"/>`) : gr ? word(X + 37, Y + 43, i < 10 ? 2 ** i : i < 20 ? Math.round(2 ** i / 1024) + 'k' : i < 30 ? Math.round(2 ** i / 2 ** 20) + ' mn' : i < 40 ? Math.round(2 ** i / 1e9) + ' bn' : i < 50 ? Math.round(2 ** i / 1e12) + ' tn' : '●', 17, '#3a1f02') : ''}</g>`; }) +
      (grain < 0 ? `<g transform="translate(${57 + pos[0] * 75} ${62 + pos[1] * 75}) scale(1.02)" pointer-events="none"><path d="${shape[who]}" fill="${age ? '#fff' : '#f0c65a'}" stroke="#3a1f02" stroke-width="3" stroke-linejoin="round"/></g>` : '');
    if (grain < 0) { D.$$('[data-x]', svg).forEach(g => press(g, () => { pos = [+g.dataset.x, +g.dataset.y]; draw(); D.$(`[data-x="${pos[0]}"][data-y="${pos[1]}"]`, svg).focus({preventScroll: true}); })); tell('ch', `${m[age * 2]}: ${go.length} ${go.length === 1 ? 'square' : 'squares'} from here`, m[4 + age]); }
  };
  let ready = 0; const back = () => { stop(); grain = -1; if (ready) draw(); };
  D.choose(el, '#ch-m button', v => { who = v; back(); }, 'q'); D.choose(el, '#ch-a button', v => { age = +v; back(); }, 0); ready = 1; draw();
  D.$('#ch-g', el).onclick = () => { stop(); stop = D.tween(9000, k => { const g = Math.min(63, Math.round(k * 63)); if (g === grain) return; grain = g; draw(); tell('ch', `Square ${g + 1}: ${big(2 ** (g + 1) - 1)} grains in all`, g < 63 ? 'One grain on the first square, two on the second, four on the third. The king thinks he has a bargain.' : 'About eighteen quintillion grains, more wheat than all the world’s fields now grow in a thousand years. The king learned about doubling. Epidemics and computer chips have been teaching it since.'); }); };
};

/* ---------- Muhammad: the lunar year ---------- */
D.scenes.months = el => {
  const EPOCH = 1948439.5, first = (y, m) => 1 + Math.ceil(29.5 * (m - 1)) + (y - 1) * 354 + Math.floor((3 + 11 * y) / 30) + EPOCH - 1;
  const date = jd => new Date((jd - 2440587.5) * 864e5), day0 = y => Date.UTC(y, 0, 1) / 864e5 + 2440587.5, len = y => day0(y + 1) - day0(y);
  const cities = {jakarta: ['Jakarta', -6.2], mecca: ['Mecca', 21.4], london: ['London', 51.5], cape: ['Cape Town', -33.9]};
  const MN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  let year = 2026, city = 'mecca', stop = () => {};
  const light = (doy, lat) => { const d = 23.44 * Math.PI / 180 * Math.sin(2 * Math.PI * (doy - 80) / 365.25), f = lat * Math.PI / 180; return 24 / Math.PI * Math.acos(D.clamp((-.01454 - Math.sin(f) * Math.sin(d)) / (Math.cos(f) * Math.cos(d)), -1, 1)); };
  const find = y => { const out = [], ah = Math.floor((y - 622) * 1.0307); for (let a = ah - 1; a < ah + 3; a++) { const s = first(a, 9); if (s >= day0(y) && s < day0(y + 1)) out.push([a, s]); } return out; };
  lay(el, svgOf('mm', 700, 670, 'The solar year as a ring, with the month of Ramadan marked'), `<label class="rng" for="mm-y">Year <small id="mm-yo"></small><input type="range" id="mm-y" min="1950" max="2060" value="2026"></label><div class="row"><button type="button" class="main" id="mm-go">Watch 33 years</button></div><p style="margin:14px 0 6px;font-weight:700">Fasting in</p><div class="row" id="mm-c">${D.chips(Object.entries(cities).map(([k, c]) => [k, c[0]]), 'c')}</div>${talk('mm')}`,
  'Calculated with the standard arithmetical calendar. In practice the month begins when the new crescent is seen or announced, so real dates can differ by a day or two between countries.');
  const svg = D.$('#mm', el), C = [350, 320], P = (r, a) => `${(C[0] + r * Math.cos(a)).toFixed(1)} ${(C[1] + r * Math.sin(a)).toFixed(1)}`, ang = d => -Math.PI / 2 + d / 365.25 * 2 * Math.PI;
  const arc = (r1, r2, a, b, c, x = '') => `<path d="M${P(r1, a)}L${P(r2, a)}A${r2} ${r2} 0 ${b - a > Math.PI ? 1 : 0} 1 ${P(r2, b)}L${P(r1, b)}A${r1} ${r1} 0 ${b - a > Math.PI ? 1 : 0} 0 ${P(r1, a)}z" fill="${c}" ${x}/>`;
  const draw = moving => {
    const y = Math.round(year), all = find(y), ghosts = Array.from({length: 33}, (_, i) => find(y - 33 + i)).flat(), lat = cities[city][1];
    svg.innerHTML = `<rect width="700" height="670" fill="#0f3a20"/>${each(60, i => `<circle cx="${(i * 97) % 700}" cy="${(i * 61) % 640}" r="${1 + i % 3 * .6}" fill="#fff" fill-opacity=".45"/>`)}` +
      each(73, i => { const h = light(i * 5 + 2, lat); return arc(222, 222 + (h - 6) * 5.4, ang(i * 5), ang(i * 5 + 5.05), D.mix('#33567f', '#ffd45e', D.clamp((h - 8) / 8.5, 0, 1))); }) +
      MN.map((m, i) => { const a = ang(i * 30.44 + 15), s = ang(i * 30.44); return `<path d="M${P(216, s)}L${P(296, s)}" stroke="#0f3a20" stroke-width="3"/>` + `<text transform="translate(${C[0] + 303 * Math.cos(a)} ${C[1] + 303 * Math.sin(a) + 6})" font-size="18" text-anchor="middle" style="fill:#fff">${m.slice(0, 3)}</text>`; }).join('') +
      ghosts.map(([, s]) => { const d = s - day0(date(s).getUTCFullYear()); return arc(150, 172, ang(d), ang(d + 29.5), '#9fe0b4', 'fill-opacity=".13"'); }).join('') +
      all.map(([, s]) => { const d = s - day0(y); return arc(142, 212, ang(d), ang(d + 29.5), '#fff6d6') + `<path d="M${P(142, ang(d + 15))}L${P(118, ang(d + 15))}" stroke="#fff6d6" stroke-width="3"/>`; }).join('') +
      `<circle cx="350" cy="320" r="112" fill="#1f7a3d"/>` + word(350, 306, y, 58, '#fff') + word(350, 340, all.map(a => `${a[0]} AH`).join(', '), 22, '#d6f0dc') + word(350, 372, 'Ramadan', 20, '#ffe9a8') + word(350, 656, `Outer ring: hours of daylight in ${cities[city][0]}`, 18, '#fff', 'middle', 400);
    D.$('#mm-y', el).value = y; D.$('#mm-yo', el).textContent = y;
    if (moving && y % 3) return;
    const [ah, s] = all[0], d = date(s + .5), hrs = light(s - day0(y) + 15, lat), two = all.length > 1;
    tell('mm', `In ${y} the fast began about ${d.getUTCDate()} ${MN[d.getUTCMonth()]}${two ? ', and again in December' : ''}`, `In ${cities[city][0]} the sun was up for about ${Math.floor(hrs)} hours and ${Math.round(hrs % 1 * 60 / 5) * 5 % 60} minutes in mid-month. ${city === 'jakarta' ? 'Near the equator it hardly changes, so the years are equal there.' : 'Because the month walks through the seasons, every generation gets its short fasts and its long ones.'}`);
  };
  D.$('#mm-y', el).oninput = e => { stop(); year = +e.target.value; draw(); };
  D.$('#mm-go', el).onclick = () => { stop(); const a = Math.min(year, 2027); stop = D.tween(11000, k => { year = a + 33 * k; draw(k < 1); }, () => tell('mm', '33 years, and it is back where it began', 'Eleven days a year adds up to a whole year in about thirty-three. Someone who fasts from childhood to old age meets every season twice. Farmers, meanwhile, kept a second calendar for the sun.')); };
  D.choose(el, '#mm-c button', v => { city = v; draw(); }, 'mecca');
};

/* ---------- Caliphs: the round city ---------- */
D.scenes.roundcity = el => {
  const parts = {
    gates: ['The four gates', 'Named after the places their roads led to: Khurasan, Basra, Kufa and Syria. Each had a bent passage, iron doors and a domed room upstairs, where the caliph could sit and watch the road.'], wall: ['Two walls and a moat', 'The main wall was of huge mud bricks, and some were said to weigh about ninety kilograms. A second wall and a moat filled from canals ran outside it. An open strip between them let the guards ride round.'], homes: ['The ring of houses', 'Officers, clerks and loyal families lived here in streets named after them. Every street could be shut with a gate at night. The caliph trusted his people, up to a point.'], court: ['The empty circle', 'Only the caliph could ride here. The palace of his younger sons and the offices of army, treasury and post stood round the edge.'], palace: ['The palace and the mosque', 'They shared a wall at the exact centre. The palace had a green dome some forty-eight metres high, with a horseman on top that people said turned to face the next rebellion. Lightning brought it down in 941.'], market: ['Karkh, the market town', 'A Byzantine ambassador told the caliph that his enemies were living with him, meaning the crowds in the bazaar. In 774 the shops were moved outside, to the south. There they grew into the real Baghdad.'],
  };
  let pick = 'palace', grow = 0, burn = 1, stop = () => {}, halt = () => {};
  lay(el, svgOf('rc', 700, 660, 'Plan of the round city of Baghdad'), `<div class="blocks" id="rc-c">${D.chips(Object.entries(parts).map(([k, p]) => [k, p[0]]), 'p')}</div><div class="row" style="margin-top:12px"><button type="button" class="main" id="rc-b">Light the circle of ashes</button><button type="button" id="rc-g">Let a century pass</button></div>${talk('rc')}`,
  'Drawn after the accounts of al-Yaqubi and al-Khatib. They disagree on size, and modern estimates of the diameter run from about 2 to 2.7 kilometres. The details are a reconstruction.');
  const svg = D.$('#rc', el), r = D.rand(21), C = [360, 300], towns = Array.from({length: 520}, () => { const a = r() * 2 * Math.PI, d = 262 + Math.abs(r() + r() - 1) * 420; return [C[0] + Math.cos(a) * d, C[1] + Math.sin(a) * d * .98, r(), (d - 262) / 420 + (Math.sin(a) > .3 ? -.25 : .1)]; }).filter(([x, y]) => x > 10 && x < 690 && y > 10 && y < 650 && !(x > 596 - (y - 300) * .12 && x < 668 - (y - 300) * .12) && Math.hypot(x - C[0], y - C[1]) > 254);
  const ring = (R, c, w = 0, x = '') => w ? `<circle cx="${C[0]}" cy="${C[1]}" r="${R}" fill="none" stroke="${c}" stroke-width="${w}" ${x}/>` : `<circle cx="${C[0]}" cy="${C[1]}" r="${R}" fill="${c}" ${x}/>`;
  const homes = each(4, q => each(3, k => each(15, i => { const a = q * 90 + 45 + 9 + i * 5.05, d = 158 + k * 15; return `<rect x="${C[0] - 6}" y="${C[1] - d - 9}" width="${10}" height="11" rx="1" fill="${['#f7e0b0', '#e9c587', '#fbeccb'][(i + k) % 3]}" transform="rotate(${a} ${C})"/>`; })));
  const draw = () => {
    const on = k => pick === k ? 1 : .0, hl = (R, w) => ring(R, '#e0453a', w, 'stroke-opacity=".9" stroke-dasharray="10 7"');
    svg.innerHTML = `<rect width="700" height="660" fill="#d8bd7a"/>${each(14, i => `<path d="M${i * 60 - 40} 0q30 300-20 660" stroke="#b9a45a" stroke-width="10" stroke-opacity=".28" fill="none"/>`)}<path d="M640-10Q560 330 600 670h76Q640 330 712-10z" fill="#4f9db5"/><path d="M660-10Q584 330 622 670" stroke="#fff" stroke-opacity=".35" stroke-width="4" fill="none"/><path d="M-10 520Q200 470 300 560T600 600" stroke="#4f9db5" stroke-width="13" fill="none"/><path d="M-10 90Q120 150 170 60T320-10" stroke="#4f9db5" stroke-width="11" fill="none"/>` +
      towns.filter(t => t[3] < grow).map(([x, y, z]) => `<rect x="${x}" y="${y}" width="${9 + z * 6}" height="${8 + z * 5}" fill="${z > .8 ? '#2fa377' : z > .4 ? '#f3d9a4' : '#c98f52'}" stroke="#8a5a28" stroke-width="1"/>`).join('') + (grow > .5 ? each(2, i => `<path d="M${[580, 588][i]} ${[230, 420][i]}h92" stroke="#8a5a28" stroke-width="8" stroke-dasharray="7 4"/>`) : '') +
      (burn < 1 ? ring(236, '#3a2a1a', 9, 'stroke-dasharray="3 5"') + `<circle cx="${C[0]}" cy="${C[1]}" r="236" fill="none" stroke="#ff7a2d" stroke-width="17" pathLength="1" stroke-dasharray="${burn} 1" transform="rotate(-90 ${C})"/><circle cx="${C[0]}" cy="${C[1]}" r="236" fill="none" stroke="#ffe28a" stroke-width="7" pathLength="1" stroke-dasharray="${burn} 1" transform="rotate(-90 ${C})"/><g transform="translate(${C[0] - 60} ${C[1] + 20})"><path d="M0 0q-4-46 6-62h22q10 16 6 62z" fill="#1c1c1c"/><circle cx="17" cy="-74" r="12" fill="#a5633c"/><path d="M4-78q12-18 26 0z" fill="#fff"/></g>${word(C[0] + 20, C[1] + 58, 'Al-Mansur looks at his city', 19)}` :
        ring(248, '#4f9db5') + ring(236, '#a8743c') + ring(228, '#e9cf98') + ring(218, '#8f5a2a') + ring(204, '#dfb878') + ring(146, '#c9a05c') + ring(136, '#a9b96a') + ring(136, '#7d8f45', 3) + homes +
        each(40, i => `<rect x="${C[0] - 6}" y="${C[1] - 224}" width="12" height="13" fill="#7a4a20" transform="rotate(${i * 9 + 4.5} ${C})"/>`) +
        each(4, i => `<g transform="rotate(${45 + i * 90} ${C})"><rect x="${C[0] - 15}" y="${C[1] - 256}" width="30" height="122" fill="#f7e0b0"/><rect x="${C[0] - 15}" y="${C[1] - 256}" width="30" height="122" fill="none" stroke="#a8743c" stroke-width="3"/><rect x="${C[0] - 24}" y="${C[1] - 234}" width="48" height="26" fill="#fbeccb" stroke="#8f5a2a" stroke-width="3"/><circle cx="${C[0]}" cy="${C[1] - 221}" r="9" fill="#2fa377"/></g>`) +
        each(12, i => `<rect x="${C[0] - 13}" y="${C[1] - 132}" width="26" height="14" fill="#fbeccb" stroke="#a8743c" stroke-width="1.5" transform="rotate(${i * 30 + 15} ${C})"/>`) + `<rect x="${C[0] - 46}" y="${C[1] - 46}" width="92" height="70" fill="#fbeccb" stroke="#8f5a2a" stroke-width="4"/><circle cx="${C[0]}" cy="${C[1] - 11}" r="25" fill="#2fa377"/><circle cx="${C[0]}" cy="${C[1] - 11}" r="13" fill="#5fc79c"/><rect x="${C[0] - 29}" y="${C[1] + 24}" width="58" height="42" fill="#f0d9a4" stroke="#8f5a2a" stroke-width="4"/>${each(3, i => `<path d="M${C[0] - 24} ${C[1] + 34 + i * 10}h48" stroke="#a8743c" stroke-width="2"/>`)}` +
        [['Syria', -152, -178, 'end'], ['Khurasan', 150, -178, 'start'], ['Kufa', -152, 200, 'end'], ['Basra', 150, 200, 'start']].map(([t, x, y, a]) => mapName(C[0] + x * 1.28, C[1] + y * 1.12 + 5, `${t} gate`, 18, a)).join('') + mapName(C[0] - 10, 640, 'Karkh', 20, 'middle') + mapName(676, 336, 'Tigris', 18, 'end', '#134a5c') +
        (pick === 'wall' ? hl(236, 9) : pick === 'homes' ? hl(210, 5) + hl(148, 5) : pick === 'court' ? hl(134, 6) : pick === 'palace' ? `<rect x="${C[0] - 56}" y="${C[1] - 56}" width="112" height="132" fill="none" stroke="#e0453a" stroke-width="7" stroke-dasharray="10 7"/>` : pick === 'gates' ? each(4, i => `<circle cx="${C[0]}" cy="${C[1] - 222}" r="38" fill="none" stroke="#e0453a" stroke-width="7" stroke-dasharray="10 7" transform="rotate(${45 + i * 90} ${C})"/>`) : `<ellipse cx="${C[0]}" cy="608" rx="150" ry="46" fill="none" stroke="#e0453a" stroke-width="7" stroke-dasharray="10 7"/>`));
  };
  D.$('#rc-b', el).onclick = () => { stop(); halt(); grow = 0; tell('rc', 'The year 762', 'The outline was drawn in ashes. Cotton seed soaked in naphtha was laid along it and lit after dark, so that al-Mansur could see the shape of his capital from a height.'); stop = D.tween(3200, k => { burn = Math.min(.999, k); draw(); }, () => { setTimeout(() => { burn = 1; draw(); tell('rc', 'Four years later', 'A hundred thousand workers, the sources say, built it between 762 and 766.'); }, D.calm ? 0 : 900); }); };
  D.$('#rc-g', el).onclick = () => { stop(); halt(); burn = 1; stop = D.tween(5000, k => { grow = k * 1.2; draw(); }, () => tell('rc', 'About 860', 'The city has crossed the river and swallowed its own circle. Estimates run from three hundred thousand people to well over half a million. Within two hundred years the round walls were quarried for bricks.')); };
  D.choose(el, '#rc-c button', v => { pick = v; burn = 1; draw(); tell('rc', ...parts[v]); }, 'palace');
};
