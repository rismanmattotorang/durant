'use strict';
// Book 6 scenes: the map, and chapters 1 to 5.
const ink6 = Object.fromEntries(BOOK.chapters.map(c => [c.id, c.field]));
const INK = '#241711';
const svgOf = (id, w, h, label, extra = '') => `<svg id="${id}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" ${extra}></svg>`;
const each = (n, g) => Array.from({length: n}, (_, i) => g(i)).join('');
// The usual layout: a picture on the left, controls and an explanation on the right, a note below.
const lay = (el, pic, side, note, wide = '') => { el.innerHTML = `<div class="split"><div class="pic ${wide}">${pic}</div><div>${side}</div></div><p class="fine">${note}</p>`; };
const talk = id => `<div aria-live="polite" style="margin-top:16px"><p class="say" id="${id}-s"></p><p id="${id}-p"></p></div>`;
const tell = (id, a, b = '') => { D.$(`#${id}-s`).textContent = a; D.$(`#${id}-p`).textContent = b; };
const word = (x, y, t, s = 18, c = INK, at = 'middle', w = 700) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="${w}" text-anchor="${at}" stroke="none" style="fill:${c}">${t}</text>`;
// A name on a map, with a pale edge so it reads over any colour.
const mapName = (x, y, t, s = 17, at = 'start', c = INK) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="700" text-anchor="${at}" style="fill:${c};paint-order:stroke;stroke:#fff;stroke-width:4px;stroke-linejoin:round">${t}</text>`;
const press = (g, go) => { g.onclick = go; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }; };
// A sharp canvas that follows the size of its box. draw(ctx) works in w by h units.
const sheet = (cv, w, h, draw) => {
  const g = cv.getContext('2d'); cv.style.cssText = `display:block;width:100%;aspect-ratio:${w}/${h}`;
  const paint = () => { const k = cv.width / w; g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, w, h); draw(g); };
  new ResizeObserver(() => { const c = Math.round(cv.clientWidth * Math.min(2, devicePixelRatio || 1)); if (c && c !== cv.width) { cv.width = c; cv.height = Math.round(c * h / w); paint(); } }).observe(cv);
  return paint;
};
// On a phone a wide picture scrolls sideways. This keeps the action in view while it plays.
const follow = (pic, k) => { const p = pic.closest('.pic'), go = () => p.scrollLeft = (p.scrollWidth - p.clientWidth) * D.clamp(k, 0, 1); if (p) p.clientWidth ? go() : requestAnimationFrame(go); };
// The look of a woodcut: one dark contour round everything, and shading made of parallel lines.
const cut = (s, w = 2.4) => `<g stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round">${s}</g>`;
const grave = (id, gap = 6, w = 1.3, ang = 45, col = INK) => `<pattern id="${id}" width="${gap}" height="${gap}" patternUnits="userSpaceOnUse" patternTransform="rotate(${ang})"><path d="M0 0V${gap}" stroke="${col}" stroke-width="${w * 2}"/></pattern>`;
const dark = (id, d, o = .8) => `<path d="${d}" fill="url(#${id})" fill-opacity="${o}" stroke="none"/>`;
const slider = (id, text, min, max, val, step = 1) => `<label class="rng" style="margin-top:12px"><span>${text}</span><small id="${id}-o"></small><input id="${id}" type="range" min="${min}" max="${max}" value="${val}" step="${step}"></label>`;
// A person in the dress of the time, seen from the front. The feet stand at x, y.
const folk = (x, y, s, coat, hat = '#8c1f2c', skin = '#e6b48c', extra = '') => `<g transform="translate(${x} ${y}) scale(${s})" stroke="${INK}" stroke-width="${(2 / Math.max(s, .55)).toFixed(1)}" stroke-linejoin="round" stroke-linecap="round"><path d="M-9 0v-26h7V0zM3 0v-26h7V0z" fill="#4a3a34"/><path d="M-16-20q-3-34 6-46h20q9 12 7 46z" fill="${coat}"/><circle cy="-77" r="10" fill="${skin}"/><path d="M-13-79q0-15 13-15t14 13q-6-3-13-2t-14 4z" fill="${hat}"/>${extra}</g>`;

/* ---------- Map ---------- */
D.scenes.atlas = el => {
  const civ = [
    ['wyclif', 'Oxford', 'oxford', 1360, 1420], ['joan', 'Orléans', 'orleans', 1415, 1453], ['burgundy', 'Ghent', 'ghent', 1384, 1482], ['hus', 'Prague', 'prague', 1402, 1436], ['gutenberg', 'Mainz', 'mainz', 1450, 1470], ['ottomans', 'Constantinople', 'constantinople', 1389, 1565],
    ['portugal', 'Lisbon', 'lisbon', 1415, 1540], ['spain', 'Granada', 'granada', 1481, 1520], ['newworld', 'Palos', 'palos', 1492, 1522], ['erasmus', 'Basel', 'basel', 1514, 1536], ['durer', 'Nuremberg', 'nuremberg', 1494, 1528], ['luther', 'Wittenberg', 'wittenberg', 1517, 1546],
    ['peasants', 'Memmingen', 'memmingen', 1524, 1526], ['zwingli', 'Zürich', 'zurich', 1519, 1535], ['calvin', 'Geneva', 'geneva', 1536, 1564], ['more', 'London', 'london', 1509, 1558], ['tudors', 'Morebath', 'morebath', 1520, 1574], ['north', 'Stockholm', 'stockholm', 1520, 1560],
    ['russia', 'Moscow', 'moscow', 1462, 1565], ['rabelais', 'Lyon', 'lyon', 1532, 1553], ['copernicus', 'Frombork', 'frombork', 1510, 1543], ['trent', 'Trent', 'trent', 1545, 1563],
  ];
  const trips = [
    [1347, 'oxford', 'canterbury', 'Chaucer’s road, a generation early'], [1381, 'canterbury', 'london', 'The rebels march on London'], [1415, 'london', 'agincourt', 'Henry V goes to France'], [1415, 'prague', 'constance', 'Jan Hus travels with a safe-conduct'], [1429, 'orleans', 'reims', 'Joan takes a king to be crowned'], [1462, 'mainz', 'venice', 'Printers leave Mainz, and take the craft south'], [1492, 'granada', 'salonica', 'Families driven from Spain find a home'],
    [1492, 'palos', 'lisbon', 'Columbus comes home by way of Lisbon'], [1521, 'wittenberg', 'worms', 'Luther is called to answer'], [1523, 'copenhagen', 'stockholm', 'Sweden breaks away'], [1526, 'constantinople', 'mohacs', 'Süleyman defeats Hungary'], [1529, 'zurich', 'marburg', 'Zwingli goes to meet Luther'], [1536, 'paris', 'geneva', 'Calvin means to stay one night'],
    [1539, 'frombork', 'nuremberg', 'A pupil takes a book to the printer'], [1552, 'moscow', 'kazan', 'Ivan takes Kazan'], [1559, 'geneva', 'edinburgh', 'Knox goes home'],
  ].filter(t => t[0] !== 1347);
  const off = {oxford: [-14, -4, 'end'], orleans: [-14, 4, 'end'], ghent: [-14, 0, 'end'], prague: [14, 4], mainz: [-14, -2, 'end'], constantinople: [0, 28, 'middle'], lisbon: [-14, 6, 'end'], granada: [14, 8], palos: [-12, 20, 'end'], basel: [-14, 4, 'end'], nuremberg: [14, 4], wittenberg: [14, -4], memmingen: [14, 14], zurich: [12, 18], geneva: [-12, 18, 'end'], london: [14, -6], morebath: [-14, 10, 'end'], stockholm: [14, 4], moscow: [14, 4], lyon: [-14, 8, 'end'], frombork: [14, 0], trent: [14, 14]};
  D.atlas(el, {P: MAP.pts, civ, trips, off, colors: ink6, min: 1360, max: 1565, start: 1521, box: [150, 40, 900, 600], land: 'land-6.svg', look: .42, label: 'Map of Europe from Lisbon to Moscow', bend: () => .16, fade: 9, gap: 7, grow: 6, say: 'Important now', none: 'The bells ring, the fields are full, and there is only one church in the West.',
    note: 'Spans are approximate and show when each place matters most in this book. Lines join the first and last place of a journey, not the road itself. The traveller in chapter 20 has a map of his own.'});
};

/* ---------- Wyclif: the poll tax ---------- */
D.scenes.poll = el => {
  // name, grown-ups in the house, pence earned a day, tax by rank in 1379 (pence for the household), coat
  const H = [['Sir John', 5, 60, 480, '#8a2f3f'], ['The franklin', 4, 20, 80, '#2456a6'], ['The miller', 3, 10, 12, '#6a6a5a'], ['The reeve', 3, 8, 12, '#2f7a5a'], ['The smith', 2, 6, 6, '#5a4636'], ['The carpenter', 2, 5, 6, '#a8703a'], ['The brewer', 2, 5, 6, '#c9a052'], ['The weaver', 3, 6, 6, '#6a4a86'],
    ...[['Ploughman', 3, 5], ['Ploughman', 2, 3], ['Shepherd', 1, 2.5], ['Labourer', 3, 5], ['Labourer', 2, 4], ['Labourer', 4, 6], ['Widow', 1, 1.5], ['Widow', 2, 2], ['Maidservant', 1, 1.5], ['Cowman', 2, 3], ['Thatcher', 2, 5], ['Labourer', 3, 4]].map((h, i) => [...h, 4 * Math.ceil(h[1] / 2), ['#a8562c', '#7a6a4a', '#8a8f6a', '#9a5a4a'][i % 4]])];
  lay(el, svgOf('po', 760, 600, 'A village of twenty households. A bar over each shows how many days of work its tax costs'), `<div class="row" id="po-c">${D.chips([['1377', '1377: a groat each'], ['1379', '1379: by rank'], ['1381', '1381: a shilling each']], 'rule')}</div><div id="po-h">${slider('po-k', 'How much the rich help the poor', 0, 100, 0)}</div>${talk('po')}<div class="row" style="margin-top:14px"><button type="button" class="main" id="po-go">Send in the collector</button></div>`,
    'The village is invented, and so are its wages. The rules are real. A groat was four pence, and a shilling was twelve. In the real returns of 1381, about a third of the taxpayers of 1377 had vanished from the lists. The rebellion began that summer.');
  const svg = D.$('#po', el), help = D.$('#po-k', el);
  let rule = '1377', k = 0, stop = () => {};
  const work = () => {
    const heads = H.reduce((s, h) => s + h[1], 0), hp = help.value / 100, inc = H.reduce((s, h) => s + h[2], 0);
    return H.map(h => {
      const flat = h[1] * 12, fair = heads * 12 * h[2] / inc, owe = rule === '1377' ? h[1] * 4 : rule === '1379' ? h[3] : Math.max(4 * Math.ceil(h[1] / 2), flat + (fair - flat) * hp), days = owe / h[2];
      const hide = h[1] < 2 || days < 4 ? 0 : Math.min(h[1] - 1, days > 6.5 ? 2 : 1); return {owe, days, hide, paid: owe * (1 - hide / h[1])};
    });
  };
  const draw = () => {
    const w = work(), tax = w.reduce((s, x) => s + x.paid, 0), heads = H.reduce((s, h) => s + h[1], 0), gone = w.reduce((s, x) => s + x.hide, 0);
    svg.innerHTML = `<defs>${grave('po-g')}</defs><rect width="760" height="600" fill="#cfe0b8"/><path d="M0 0h760v64Q400 96 0 60z" fill="#a9cbd8"/><path d="M0 62Q200 20 420 74T760 50v40H0z" fill="#8fb07a"/>` + cut(`<path d="M640 74V26l16-18 16 18v48zM672 74V48h50v26z" fill="#e9dcc0"/><path d="M656 8V-6" fill="none"/>`, 2) + H.map((h, i) => {
      const x = 80 + i % 5 * 150, y = 196 + Math.floor(i / 5) * 119, big = i ? i < 4 ? 1.02 : .86 : 1.26, q = w[i], bar = D.clamp(q.days, 0, 13) / 13 * 74 * k, col = q.days > 6.5 ? '#b8301e' : q.days >= 4 ? '#d98a1f' : '#2f7a4a';
      return `<g transform="translate(${x} ${y})">` + cut(`<g transform="scale(${big})"><path d="M-46 0v-34h62V0z" fill="${i ? '#f2e4c4' : '#d8d0bc'}"/><path d="M-54-32l14-34h50l14 34z" fill="${i > 3 ? '#c9a052' : '#a8462c'}"/>${dark('po-g', 'M-14-32l0-34h24l14 34z')}<path d="M-24 0v-20h14V0z" fill="#5a3a24"/></g>`, 2)
        + each(h[1], j => { const off = j >= h[1] - q.hide; return `<g opacity="${off ? 1 - .82 * k : 1}">${folk(30 + j * 15 - (h[1] > 3 ? 8 : 0), 8 + (j % 2) * 4, .43, off ? '#b9b9a4' : h[4], j % 2 ? '#fff' : '#5a4636')}</g>`; })
        + (k ? `<rect x="-52" y="${-52 * big - 26}" width="78" height="13" rx="3" fill="#fff" stroke="${INK}" stroke-width="1.6"/><rect x="-51" y="${-52 * big - 25}" width="${Math.max(2, bar)}" height="11" rx="2" fill="${col}"/>${word(32, -52 * big - 14, `${q.days < 9.95 ? q.days.toFixed(1).replace('.0', '') : Math.round(q.days)} d`, 15, INK, 'start')}` : '') + word(-12, 25, h[0], 14, INK, 'middle', 600) + '</g>';
    }).join('');
    D.$('#po-k-o', el).textContent = `${help.value}%`; D.$('#po-h', el).hidden = rule !== '1381';
    if (!k) return tell('po', 'Twenty households', 'Choose a rule, then send the collector round. A bar will show how many days of work each household owes.');
    const hard = w.filter(x => x.days > 6.5).length, sh = Math.round(tax / 12);
    if (rule === '1377') tell('po', `${sh} shillings. ${gone ? gone + ' people have vanished' : 'Everyone is counted'}.`, `Four pence from the knight, and four pence from the widow. ${gone ? 'It is small enough to pay, and a few already think of ways not to.' : 'It is small enough to pay. Nobody likes it, and nobody hides.'}`);
    else if (rule === '1379') tell('po', `${sh} shillings, and ${gone ? 'few' : 'nobody'} in hiding.`, 'The knight pays for himself and hardly notices. This looks fair, but in the whole country there are few knights and lords, and many people understated their rank. It raised less than the king’s ministers had hoped.');
    else tell('po', `${sh} shillings. ${gone} of ${heads} people have vanished.`, `${hard ? `For ${hard} household${hard > 1 ? 's' : ''} the tax is more than a week’s work.` : 'Nobody owes more than a week’s work.'} ${help.value < 35 ? 'So the list grows shorter. A daughter is visiting an aunt, and a son was never born. When the collectors come back to count again, the village has had enough.' : 'The law did say that the strong should help the weak, village by village. It worked where somebody rich lived there. In most villages nobody did.'}`);
  };
  const go = () => { stop(); k = 0; draw(); stop = D.tween(1500, v => { k = v; draw(); }); };
  D.choose(el, '[data-rule]', v => { rule = v; stop(); if (k) go(); else draw(); }, '1377');
  help.oninput = () => { stop(); k = 1; draw(); }; D.$('#po-go', el).onclick = go;
};

/* ---------- Wyclif: the Great Vowel Shift ---------- */
D.scenes.vowels = el => {
  // Each stop: year, resonances at the start and end of the vowel, and a hint in modern spelling.
  const V = {i: [280, 2250], I: [390, 1950], e: [400, 2100], E: [550, 1850], a: [760, 1450], O: [560, 880], o: [400, 760], u: [300, 720], U: [430, 1050], x: [500, 1450]};
  const W = {
    time: [['i', 'i', 'teem'], ['I', 'i', 'tuh-eem'], ['x', 'i', 'tuh-eem'], ['a', 'I', 'time']], house: [['u', 'u', 'hoose'], ['U', 'u', 'huh-oose'], ['x', 'u', 'huh-oose'], ['a', 'U', 'house']], name: [['a', 'a', 'nahm-uh'], ['a', 'E', 'nam'], ['E', 'E', 'nem'], ['e', 'I', 'name']],
    meet: [['e', 'e', 'mate'], ['i', 'i', 'meet'], ['i', 'i', 'meet'], ['i', 'i', 'meet']], moon: [['o', 'o', 'moan'], ['u', 'u', 'moon'], ['u', 'u', 'moon'], ['u', 'u', 'moon']], boat: [['O', 'O', 'bawt'], ['O', 'O', 'bawt'], ['o', 'o', 'bohr-t, without the r'], ['x', 'U', 'boat']],
  }, Y = [1400, 1500, 1600, 2026];
  el.innerHTML = `<div data-own-sound><div class="split"><div class="pic">${svgOf('vo', 720, 540, 'A mouth in profile and a chart of vowels')}</div><div><div class="row" id="vo-w">${D.chips(Object.keys(W).map(w => [w, w]), 'word')}</div>${slider('vo-y', 'Year', 1400, 2026, 1400)}${talk('vo')}<div class="row" style="margin-top:14px"><button type="button" class="main" id="vo-go">Say the vowel</button><button type="button" id="vo-all">Hear six hundred years</button></div></div></div><p class="fine">The sound is only the vowel, made from two resonances of the throat and mouth. Real vowels vary from region to region, and the dates are rounded. Nobody recorded Chaucer. We know his vowels from rhymes, spelling, and the languages that English borrowed from.</p></div>`;
  const svg = D.$('#vo', el), yr = D.$('#vo-y', el); let w = 'time', beat = 0, stop = () => {}, hush = () => {}, timers = [];
  const at = y => { const i = y >= 2026 ? 2 : y >= 1600 ? 2 : y >= 1500 ? 1 : 0, u = (y - Y[i]) / (Y[i + 1] - Y[i]), a = W[w][i], b = W[w][i + 1], m = (p, q) => [0, 1].map(j => D.lerp(V[p][j], V[q][j], u)); return {s: m(a[0], b[0]), e: m(a[1], b[1]), hint: u < .5 ? a[2] : b[2]}; };
  const X = f2 => 700 - (f2 - 600) / 1800 * 300, YY = f1 => 70 + (f1 - 240) / 560 * 330;
  const px = f2 => 380 + (2400 - f2) / 1800 * 300;
  const draw = () => {
    const y = +yr.value, v = at(y), f = [0, 1].map(j => D.lerp(v.s[j], v.e[j], beat)), jaw = (f[0] - 280) / 480 * 24, front = D.clamp((f[1] - 700) / 1550, 0, 1), high = 1 - D.clamp((f[0] - 280) / 480, 0, 1), round = f[1] < 1100 ? (1100 - f[1]) / 400 : 0;
    const tx = 118 + front * -44, ty = 262 - high * 44 + jaw * .5;
    svg.innerHTML = `<defs>${grave('vo-g', 7)}</defs><rect width="720" height="540" fill="#e9dcc0"/><rect x="348" y="24" width="352" height="430" rx="10" fill="#fff8e6" stroke="${INK}" stroke-width="2.4"/>` + cut(`<path d="M320 540V120Q300 20 180 24 74 28 64 120q-2 34-8 52l-36 52q-6 12 14 14l12 2q-2 18 2 30l${-4 - round * 9} 8 14 8z" fill="#eec09a"/>
      <path d="M58 286L${46 - round * 8} ${290 + jaw} ${60 - round * 4} ${304 + jaw}q-8 20 0 40 10 24 60 22 34 2 44 40v136h180V300z" fill="#eec09a"/><path d="M60 284Q90 238 150 236 196 238 214 280 226 330 220 420l-34 0Q190 372 160 ${350 + jaw * .4}L64 ${306 + jaw}z" fill="#7a2f3a"/>
      <path d="M76 ${312 + jaw}Q${tx - 24} ${ty - 2} ${tx + 6} ${ty} ${tx + 64} ${ty + 6} 186 330 192 370 184 400 150 ${352 + jaw * .4} 100 ${334 + jaw}z" fill="#d9707a"/><path d="M66 284h14v14h-12zM68 ${304 + jaw}h12v-12h-10z" fill="#fff"/>
      <path d="M120 118q18-12 36 0M126 134q14-10 26 0" fill="none"/><path d="M64 118Q60 10 190 12 330 16 326 160l-30 50q-6-90-60-120-90-10-172 28z" fill="#5a3a24"/>${dark('vo-g', 'M200 14q130 6 126 146l-30 50q-6-90-60-120z')}<path d="M264 196q-20-26-34 0 0 30 24 40" fill="#e6b48c"/>`) +
      word(524, 50, 'The map of vowels', 18) + [['tongue forward', 432, 440], ['tongue back', 624, 440]].map(([t, x, q]) => word(x, q, t, 14, '#5a4a3a', 'middle', 500)).join('') + `<path d="M${px(2350)} ${YY(270)}L${px(620)} ${YY(270)}L${px(1150)} ${YY(790)}L${px(1650)} ${YY(790)}z" fill="#f2e2b8" stroke="${INK}" stroke-width="2"/>` +
      [['ee', 'i'], ['ay', 'e'], ['eh', 'E'], ['ah', 'a'], ['aw', 'O'], ['oh', 'o'], ['oo', 'u'], ['uh', 'x']].map(([t, q]) => `<circle cx="${px(V[q][1])}" cy="${YY(V[q][0])}" r="16" fill="#fff" stroke="${INK}" stroke-width="1.6"/>${word(px(V[q][1]), YY(V[q][0]) + 5, t, 14)}`).join('') +
      `<path d="M${Array.from({length: 33}, (_, i) => { const q = at(1400 + i / 32 * 626); return `${px(q.s[1]).toFixed(1)} ${YY(q.s[0]).toFixed(1)}`; }).join('L')}" fill="none" stroke="#1f6b52" stroke-width="4" stroke-dasharray="3 8" stroke-linecap="round"/><path d="M${px(v.s[1])} ${YY(v.s[0])}L${px(v.e[1]) + .1} ${YY(v.e[0])}" stroke="#b8301e" stroke-width="7" stroke-linecap="round"/><circle cx="${px(f[1])}" cy="${YY(f[0])}" r="12" fill="#b8301e" stroke="#fff" stroke-width="3"/>
      <g transform="translate(524 498)">${word(0, 0, `“${w}” in ${y}`, 24)}</g>`;
    D.$('#vo-y-o', el).textContent = y;
    const far = Math.abs(v.s[1] - v.e[1]) + Math.abs(v.s[0] - v.e[0]) * 2 > 260;
    tell('vo', `Something like “${v.hint}”`, far ? 'The tongue starts in one place and ends in another. This is a glide, two vowels in one breath, and the spelling never caught up with it.' : y < 1450 ? 'The spelling is honest. One vowel, held long, much as it would be read in Italian today.' : 'One steady vowel, but the tongue has climbed. When one vowel moved up, the one below it moved up too.');
  };
  const say = () => { const v = at(+yr.value); hush(); stop(); hush = D.sing?.(128, 1, .9, 0, [v.s, v.e]) || (() => {}); stop = D.tween(1000, u => { beat = D.clamp((u - .3) / .45, 0, 1); draw(); }, () => setTimeout(() => { beat = 0; draw(); }, 200)); };
  const halt = () => { timers.forEach(clearTimeout); timers = []; };
  D.choose(el, '[data-word]', v => { w = v; halt(); beat = 0; draw(); }, 'time');
  yr.oninput = () => { halt(); draw(); }; D.$('#vo-go', el).onclick = () => { halt(); say(); };
  D.$('#vo-all', el).onclick = () => { halt(); [1400, 1500, 1600, 1750, 2026].forEach((y, i) => timers.push(setTimeout(() => { yr.value = y; draw(); say(); }, i * 1500))); };
};

/* ---------- Joan: the mud of Agincourt ---------- */
D.scenes.mud = el => {
  lay(el, '<canvas id="mu" role="img" aria-label="A muddy field between two woods, with French knights walking towards the English line"></canvas>', `${slider('mu-r', 'Rain in the night', 0, 100, 80)}${slider('mu-a', 'Weight of armour', 0, 35, 27)}${slider('mu-d', 'Depth of the crowd', 1, 30, 18)}${talk('mu')}<div class="row" style="margin-top:14px"><button type="button" class="main" id="mu-go">Walk 250 metres</button></div>`,
    'This is a simple model. Walking in plate armour costs about twice the energy of walking without it, as tests on treadmills have shown, and sticky ploughland costs more again. Numbers at Agincourt are disputed, so this field counts men only as dots.');
  const cv = D.$('#mu', el), R = D.rand(1415), men = Array.from({length: 420}, () => ({x: R(), y: R(), q: R(), w: R()})), trees = Array.from({length: 90}, () => [R(), R(), R()]), furrow = Array.from({length: 40}, () => R());
  let t = 0, stop = () => {}, on = false;
  const vals = () => { const r = D.$('#mu-r', el).value / 100, a = +D.$('#mu-a', el).value, d = +D.$('#mu-d', el).value; const cost = (1 + a / 27 * 1.15) * (1 + r * 1.1), speed = 4.6 / Math.pow(cost, .85), mins = .25 / speed * 60, sink = 2 + r * 18 + a * r * .22, tired = D.clamp((cost - 1) / 3.6, 0, 1), fall = D.clamp(tired * .34 + Math.max(0, d - 6) / 24 * (.12 + r * .42) - .06, 0, .85); return {r, a, d, cost, speed, mins, sink, tired, fall}; };
  const paint = sheet(cv, 760, 600, g => {
    const v = vals(), mud = D.mix('#a89a5a', '#6d4a2a', v.r); g.fillStyle = mud; g.fillRect(0, 0, 760, 600);
    g.strokeStyle = 'rgba(36,23,17,.28)'; g.lineWidth = 2; for (let i = 0; i < 40; i++) { const y = 70 + i * 12; g.beginPath(); g.moveTo(90, y); g.bezierCurveTo(260, y + 8 * furrow[i], 480, y - 8 * furrow[i], 670, y + 3); g.stroke(); }
    if (v.r > .2) for (let i = 0; i < 26 * v.r; i++) { g.fillStyle = 'rgba(190,215,225,.55)'; g.beginPath(); g.ellipse(150 + trees[i][0] * 460, 110 + trees[i][1] * 380, 10 + trees[i][2] * 18, 4 + trees[i][2] * 4, 0, 0, 7); g.fill(); }
    // The English line, with stakes and bowmen on both wings.
    const edge = y => D.lerp(150, 90, (y - 70) / 430); g.lineJoin = g.lineCap = 'round';
    for (let i = 0; i < 44; i++) { const x = 168 + i * 9.9, wing = i < 14 || i > 29; g.strokeStyle = INK; g.lineWidth = 1.4; g.fillStyle = wing ? '#3f7a4a' : '#c4ccd2'; g.beginPath(); g.arc(x, 74 + (i % 2) * 9, 5, 0, 7); g.fill(); g.stroke(); if (wing) { g.lineWidth = 2.2; g.beginPath(); g.moveTo(x, 98); g.lineTo(x + 3, 112); g.stroke(); } }
    // Men on foot. They set off at the bottom, and the wood squeezes them together.
    const front = D.lerp(470, 128, t), depth = Math.min(v.d * 6.4, 150);
    let down = 0; const n = Math.min(420, 60 + v.d * 12);
    men.slice(0, n).forEach((m, i) => {
      const lane = i % 38 / 37, row = Math.floor(i / 38) / Math.max(1, n / 38), y = Math.min(590, front + row * depth + m.y * 5), fallen = m.q < v.fall * D.clamp(t * 1.2 - .08, 0, 1) * (row < .55 ? 1.25 : .7);
      const fy = fallen ? Math.max(y, 132 + m.w * 200) : y, L = edge(fy) + 18, x = L + lane * (760 - 2 * L) + (m.x - .5) * 7; if (fallen) down++;
      g.strokeStyle = INK; g.lineWidth = 1.3; g.fillStyle = fallen ? D.mix(mud, '#8a7a62', .5) : v.a > 14 ? ['#dfe5e8', '#c4ccd2', '#b9c6d2'][i % 3] : ['#a8462c', '#2456a6', '#c9a052'][i % 3]; g.beginPath(); fallen ? g.ellipse(x, fy, 8, 3.6, m.w * 3, 0, 7) : g.arc(x, y + Math.sin(t * 90 + i) * (on ? 1.2 : 0), 5.4, 0, 7); g.fill(); g.stroke();
    });
    // Arrows fall while they walk.
    if (on && t > .1) { g.strokeStyle = '#fff'; g.lineWidth = 1.6; for (let i = 0; i < 60; i++) { const u = (t * 14 + men[i].x) % 1, x = 170 + men[i].y * 420, x2 = x + (men[i].q - .5) * 90, y = D.lerp(96, front + 20 + men[i].w * 60, u); g.beginPath(); g.moveTo(D.lerp(x, x2, u), y); g.lineTo(D.lerp(x, x2, u + .03), y + 11); g.stroke(); } }
    // The two woods.
    trees.forEach(([a, b, c], i) => { const y = 60 + b * 470, L = edge(y), x = i % 2 ? a * (L - 6) : 760 - a * (L - 6), s = 15 + c * 9; g.fillStyle = ['#3f6a3a', '#4f7a3a', '#2f5a3a'][i % 3]; g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill(); g.stroke(); g.lineWidth = 1; for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(x + 2 + k * 4, y - s * .5 + k * 2); g.lineTo(x - 4 + k * 4, y + s * .5); g.stroke(); } });
    // A boot, close up.
    g.save(); g.beginPath(); g.arc(650, 490, 92, 0, 7); g.fillStyle = '#cfe0e8'; g.fill(); g.clip(); const s = v.sink * 2.2, y = 512; g.save(); g.translate(0, s); g.fillStyle = v.a > 14 ? '#c4ccd2' : '#8a5a34'; g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(632, y - 130); g.lineTo(668, y - 130); g.lineTo(666, y - 24); g.quadraticCurveTo(702, y - 16, 712, y); g.lineTo(628, y); g.closePath(); g.fill(); g.stroke(); if (v.a > 14) for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(632, y - 40 - i * 18); g.lineTo(667, y - 38 - i * 18); g.stroke(); } g.restore();
    g.fillStyle = mud; g.fillRect(550, y, 200, 90); g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(550, y); g.quadraticCurveTo(610, y - 4, 626, y - s * .16); g.moveTo(712, y - s * .16); g.quadraticCurveTo(730, y - 3, 752, y); g.stroke(); g.restore(); g.lineWidth = 4; g.beginPath(); g.arc(650, 490, 92, 0, 7); g.stroke();
    g.font = '700 17px ' + getComputedStyle(cv).fontFamily; g.textAlign = 'center'; g.fillStyle = '#fff'; g.fillText(`${Math.round(v.sink)} cm deep`, 650, 556); g.fillStyle = 'rgba(255,248,230,.94)'; g.fillRect(230, 14, 300, 34); g.fillStyle = INK; g.fillText(t ? `${Math.round(t * 250)} metres walked` : 'The English line, behind stakes', 380, 37);
  });
  const say = () => {
    const v = vals(); D.$('#mu-r-o', el).textContent = ['none', 'some', 'steady', 'heavy', 'all night'][Math.min(4, Math.floor(v.r * 4.99))]; D.$('#mu-a-o', el).textContent = `${v.a} kg`; D.$('#mu-d-o', el).textContent = `${v.d} ${v.d > 1 ? 'ranks' : 'rank'}`;
    if (t < 1) return tell('mu', `${v.mins.toFixed(1)} minutes under the arrows`, `Each step costs ${v.cost.toFixed(1)} times what it would on a dry road without armour.`);
    const pc = Math.round(v.fall * 100); tell('mu', pc < 12 ? 'They arrive, and they can fight' : pc < 35 ? 'They arrive out of breath' : 'They arrive, and cannot lift their arms', pc < 12 ? 'On dry ground, in a thin line, this is an ordinary battle. The bowmen would be in great trouble.' : pc < 35 ? 'Some are down. A man in good armour can stand up again quickly, if there is room and firm ground. Take either away and he cannot.' : `About ${pc} in every hundred are down in this model. The first ranks fall, and the ranks behind push on, because they cannot see. Men drowned in mud under their friends. The arrows did harm. The field did more.`);
  };
  const reset = () => { stop(); on = false; t = 0; paint(); say(); };
  ['r', 'a', 'd'].forEach(x => D.$(`#mu-${x}`, el).oninput = reset);
  D.$('#mu-go', el).onclick = () => { reset(); on = true; stop = D.tween(1400 + vals().mins * 480, v => { t = v; paint(); }, () => { on = false; t = 1; paint(); say(); }); };
  say();
};

/* ---------- Joan: the questions ---------- */
D.scenes.trial = el => {
  const Q = [
    ['Are you in the grace of God?', 'The Church taught that nobody can be sure of this. “Yes” is a sin of pride. “No” is a confession.', [['Yes, I am.', 'Heresy. You claim to know what only God can know.', 1], ['No, I am not.', 'Then your voices cannot come from God. You have said it yourself.', 1], ['I would rather not answer.', 'They write down that she refuses, and they ask again.', 0]], '“If I am not, may God place me there; if I am, may God so keep me.”', 'A witness remembered later that the men who questioned her were stupefied.'],
    ['Does Saint Margaret speak English?', 'If the saint takes a side in the war, then Joan’s God is a politician. If the saint does not, why is Joan here?', [['She speaks every language.', 'Then she comforts the English too, and you have no cause.', 0], ['I do not understand languages.', 'Then how do you know what she said?', 1], ['She speaks like us.', 'They ask you to repeat her words in front of the court.', 0]], '“Why should she speak English, when she is not on the English side?”', 'It is funny. It is also dangerous, because she has now said that heaven has a side.'],
    ['When Saint Michael came to you, was he naked?', 'They want her to describe a body. A demon can wear one.', [['Yes.', 'A shameful vision. Angels do not send those.', 1], ['I did not look.', 'You said before that you saw him clearly.', 1], ['He wore armour.', 'Then who made it? They have twenty more questions about the armour.', 0]], '“Do you think God has not wherewithal to clothe him?”', 'She answers with a question. She often did.'],
    ['Which did you love better, your banner or your sword?', 'A woman who loves a sword has shed blood. A banner may be a magic charm.', [['The sword. It won battles.', 'You have killed, against the nature of a woman and the law of the Church.', 1], ['Neither.', 'You carried both every day for a year.', 0], ['The banner. It brought luck.', 'So it was enchanted. Who enchanted it?', 1]], '“Better, forty times better, my banner than my sword!”', 'She said that she carried the banner so that she would not have to kill anyone, and that she never had.'],
  ];
  lay(el, svgOf('jt', 760, 560, 'Joan stands before a court of clerics in Rouen castle'), `<p class="fine" id="jt-n" style="margin:0 0 6px"></p>${talk('jt').replace('margin-top:16px', '')}<div id="jt-c" class="row" style="margin-top:12px;flex-direction:column;align-items:stretch"></div><div class="row" style="margin-top:14px"><button type="button" class="main" id="jt-go" hidden>Next question</button></div>`,
    'The questions and her answers come from the record of the trial, in the old translation by T. Douglas Murray (1902). The other replies are invented, to show how the questions were built. She was about nineteen, and she had no lawyer.');
  const svg = D.$('#jt', el), box = D.$('#jt-c', el), go = D.$('#jt-go', el); let i = 0, lean = 0, said = '', stop = () => {};
  const clerk = (x, y, s, c, h, n) => `<g transform="translate(${x + lean * (380 - x) * .06} ${y + lean * 10}) scale(${s}) rotate(${lean * (380 - x) * .02})">` + cut(`<path d="M-30 60Q-34-6-12-14h24q22 8 18 74z" fill="${c}"/><circle cy="-30" r="16" fill="${['#eec09a', '#e2ae86', '#f2cda8'][n % 3]}"/>${n % 4 === 0 ? `<path d="M-15-38Q-14-70 0-78 14-70 15-38z" fill="#fff"/><path d="M0-78v40M-14-50h28" fill="none" stroke="#c9952c"/>` : `<path d="M-19-28q-4-26 19-28 23 2 19 28-8-14-19-14t-19 14z" fill="${h}"/>`}<path d="M-7-32h4M4-32h4M-4-21h8" fill="none"/>`, 2.2) + '</g>';
  const draw = () => {
    svg.innerHTML = `<defs>${grave('jt-g', 7)}</defs><rect width="760" height="560" fill="#6d6256"/>` + cut(`${each(3, k => `<path d="M${120 + k * 210} 200V70q50-60 100 0v130z" fill="#cfe2ea"/><path d="M${170 + k * 210} 200V40M${120 + k * 210} 120h100" fill="none"/>`)}<path d="M0 330V200h760v130z" fill="#4a3222"/><path d="M0 420V292h760v128z" fill="#6d4a2e"/>${dark('jt-g', 'M0 330h760v90H0z', .5)}`) +
      each(11, k => clerk(50 + k * 66, 176, .84, ['#8a2f3f', '#3a2f3a', '#5a4a3a'][k % 3], ['#3a2f3a', '#8a2f3f'][k % 2], k + 1)) + cut(`<path d="M0 252h760v46H0z" fill="#7a5638"/>`) + each(10, k => clerk(84 + k * 66, 262, .96, ['#3a2f3a', '#f2ecdc', '#8a2f3f', '#2f3f5a'][k % 4], ['#241f28', '#8a2f3f', '#5a4a3a'][k % 3], k * 2 + (k === 4 ? 0 : 1))) + cut(`<path d="M0 344h760v52H0z" fill="#8a6442"/><path d="M0 396h760v164H0z" fill="#b9a88a"/>${each(6, k => `<path d="M${k * 160 - 60} 396L${k * 210 - 160} 560" fill="none" stroke-opacity=".35"/>`)}`) +
      `<g transform="translate(380 536)">` + cut(`<path d="M-66 0h132l-10-30h-112z" fill="#7a5638"/><path d="M-22-28v-52h18v52zM4-28v-52h18v52z" fill="#3a3a44"/><path d="M-30-70q-6-70 14-84h32q20 14 14 84z" fill="#2f3f5a"/><path d="M-28-140q-18 30 6 54M28-140q18 30-6 54" fill="none" stroke-width="11" stroke="#2f3f5a"/><path d="M-13-88h26" stroke="#8d959c" stroke-width="7"/><circle cx="0" cy="-88" r="7" fill="none" stroke="#8d959c" stroke-width="4"/><circle cy="-176" r="21" fill="#f2cda8"/><path d="M-24-172q-6-34 24-36 30 2 24 36-8-20-24-20t-24 20z" fill="#3a2418"/>`) + '</g>' +
      (said ? `<g transform="translate(574 436)"><path d="M-160-24l-34-42 52 32z" fill="#fff"/><rect x="-170" y="-34" width="350" height="${Math.ceil(said.length / 34) * 24 + 26}" rx="14" fill="#fff"/>${wrap(said, 36).map((l, k) => word(5, -4 + k * 24, l, 17)).join('')}</g>` : '');
  };
  const wrap = (s, n) => s.split(' ').reduce((a, w) => { (a.at(-1) + ' ' + w).length > n && a.at(-1) ? a.push(w) : a[a.length - 1] = (a.at(-1) + ' ' + w).trim(); return a; }, ['']);
  const move = to => { stop(); const a = lean; stop = D.tween(700, v => { lean = a + (to - a) * v; draw(); }); };
  const ask = () => { const q = Q[i]; said = ''; move(0); D.$('#jt-n', el).textContent = `Question ${i + 1} of ${Q.length}`; tell('jt', q[0], q[1]); go.hidden = true; box.innerHTML = q[2].map((a, k) => `<button type="button" data-a="${k}">${a[0]}</button>`).join('') + '<button type="button" data-a="x">Hear what Joan said</button>'; D.$$('[data-a]', box).forEach(b => b.onclick = () => pick(b.dataset.a)); };
  const pick = a => { const q = Q[i]; if (a === 'x') { said = q[3]; move(-.5); tell('jt', q[3], q[4]); go.hidden = false; go.textContent = i < Q.length - 1 ? 'Next question' : 'Ask again from the start'; go.focus({preventScroll: true}); return; } const r = q[2][a]; said = r[0]; move(r[2] ? 1 : .4); tell('jt', r[2] ? 'The trap closes' : 'You are still standing', r[1]); D.$$('[data-a]', box).forEach(b => b.setAttribute('aria-pressed', b.dataset.a === a)); };
  go.onclick = () => { i = (i + 1) % Q.length; ask(); D.$('button', box).focus({preventScroll: true}); };
  draw(); ask();
};

/* ---------- Burgundy: the room in the mirror ---------- */
D.scenes.mirror = el => {
  lay(el, '<canvas id="mi" role="img" aria-label="A round mirror that reflects a room with a window, a couple and a painter"></canvas>', `<div class="row" id="mi-c">${D.chips([['curved', 'Curved mirror'], ['flat', 'Flat mirror']], 'glass')}</div>${slider('mi-b', 'Bulge of the glass', 10, 100, 70)}${slider('mi-x', 'Move the couple', -100, 100, 0)}${slider('mi-z', 'Bring them closer', 0, 100, 55)}${talk('mi')}`,
    'The room is our own, in the spirit of the Arnolfini portrait. For each point of the glass, the page follows one ray of light back into the room, and asks what it hits. Van Eyck had to do this with a brush, on a mirror about as wide as a coin.');
  const cv = D.$('#mi', el), N = 260, src = document.createElement('canvas'); src.width = src.height = N; const sg = src.getContext('2d', {willReadFrequently: true}), img = sg.createImageData(N, N);
  let flat = false;
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const C = {wood: hex('#8a5a34'), wood2: hex('#744a2a'), wall: hex('#b9a27e'), ceil: hex('#6d4a30'), beam: hex('#4a3020'), sky: hex('#d6ecf4'), leaf: hex('#6f9a5a'), red: hex('#b8301e'), red2: hex('#8f2115'), green: hex('#2f7a4a'), green2: hex('#23603a'), black: hex('#241f28'), skin: hex('#eec09a'), white: hex('#fff6e6'), blue: hex('#2456a6'), door: hex('#d9c8a0'), brown: hex('#5a3a28'), gold: hex('#e8b83a')};
  // The room: x from -2 to 2, y from 0 (floor) to 3, z from 0 (the mirror) to 6. The mirror hangs at y = 1.6.
  const person = (dx, y, w) => { // returns a colour, or null for a miss. dx is measured from the middle of the person
    const lady = w === 1, a = Math.abs(dx);
    if (w === 2 || w === 3) { if (y > 1.52 && y < 1.78 && (dx * dx + (y - 1.64) ** 2) < .015) return C.skin; if (y > 1.66 && y < 1.86 && a < .15) return w === 2 ? C.red : C.blue; if (y < 1.52 && a < .17 + (1.52 - y) * .1) return w === 2 ? C.blue : C.red2; return null; }
    if (lady) { if (y > 1.36 && y < 1.62 && dx * dx + (y - 1.48) ** 2 < .014) return C.skin; if (y > 1.32 && y < 1.7 && a < .19) return C.white; if (y < 1.36 && a < .17 + (1.36 - y) * .32) return dx > .06 ? C.green2 : C.green; return null; }
    if (y > 1.52 && y < 1.8 && dx * dx + (y - 1.66) ** 2 < .016) return C.skin; if (y > 1.7 && y < 2 && a < .27 - Math.abs(y - 1.86) * .3) return C.black; if (y < 1.54 && y > .5 && a < .2 + (1.54 - y) * .22) return dx > .05 ? C.black : C.brown; if (y <= .5 && a < .15 && a > .03) return C.black; return null;
  };
  const cast = (ox, oy, dx, dy, dz, px, pz) => {
    const ps = [[px - .42, pz, 1, 0], [px + .42, pz, 0, 1], [-.12, 5.7, 2, 2], [.2, 5.86, 3, 3]];
    // The wall that the ray meets first.
    let t = 1e9, col = C.wall, sh = 1; const tr = (q, c, s) => { if (q > .001 && q < t) { t = q; col = c; sh = s; } };
    if (dy < 0) { const q = -oy / dy, x = ox + dx * q, z = dz * q; tr(q, (Math.floor((x + 9) * 3) + 0) % 2 ? C.wood : C.wood2, D.clamp(1.15 - z * .07, .55, 1.15)); }
    if (dy > 0) { const q = (3 - oy) / dy, z = dz * q; tr(q, z % 1 < .28 ? C.beam : C.ceil, D.clamp(1 - z * .06, .5, 1)); }
    if (dx < 0) { const q = (-2 - ox) / dx, y = oy + dy * q, z = dz * q, win = z > 1 && z < 2.7 && y > .95 && y < 2.55; tr(q, win ? (Math.abs(z - 1.85) < .04 || Math.abs(y - 1.75) < .04) ? C.beam : y < 1.35 ? C.leaf : C.sky : C.wall, win ? 1.12 : .74); }
    if (dx > 0) { const q = (2 - ox) / dx, y = oy + dy * q, z = dz * q, bed = z > .8 && z < 3.4 && y < 2.4; tr(q, bed ? (z * 5 % 1 < .3 ? C.red2 : C.red) : C.wall, bed ? .95 : D.clamp(1.12 - Math.abs(z - 2) * .12, .6, 1.12)); }
    if (dz > 0) { const q = 6 / dz, x = ox + dx * q, y = oy + dy * q, door = Math.abs(x) < .62 && y < 2.3; tr(q, door ? C.door : C.wall, door ? 1.05 : .72); }
    ps.sort((a, b) => a[1] - b[1]);
    for (const [cx, z, w] of ps) { const q = z / dz; if (dz <= 0 || q > t) continue; const y = oy + dy * q, x = ox + dx * q; if (y < 0) continue; const c = person(x - cx, y, w); if (c) { col = c; sh = D.clamp(1.06 - (x + 2) * .08, .7, 1.06); break; } }
    return [col, sh];
  };
  const trace = () => {
    const b = D.$('#mi-b', el).value / 100, px = D.$('#mi-x', el).value / 100 * 1.15, pz = 4.2 - D.$('#mi-z', el).value / 100 * 3, d = img.data, eye = 3.1;
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const u = (i + .5) / N * 2 - 1, v = 1 - (j + .5) / N * 2, k = (j * N + i) * 4, r2 = u * u + v * v; if (r2 > 1) { d[k + 3] = 0; continue; }
      // The eye stands in front of the glass. A bulging glass turns the ray by twice the tilt of its surface.
      const R = .3, sx = u * R, sy = v * R, s = flat ? 0 : b * .74, nx = u * s, ny = v * s, nz = Math.sqrt(1 - nx * nx - ny * ny), ix = sx / eye, iy = sy / eye, L = Math.hypot(ix, iy, 1), vx = ix / L, vy = iy / L, vz = -1 / L, dot = vx * nx + vy * ny + vz * nz;
      const [c, h] = cast(sx, 1.6 + sy, vx - 2 * dot * nx, vy - 2 * dot * ny, vz - 2 * dot * nz, px, pz), g = h * (1 - .16 * r2 * r2);
      d[k] = c[0] * g; d[k + 1] = c[1] * g; d[k + 2] = c[2] * g; d[k + 3] = 255;
    }
    sg.putImageData(img, 0, 0);
  };
  const paint = sheet(cv, 640, 640, g => {
    trace(); g.fillStyle = '#8a7a5e'; g.fillRect(0, 0, 640, 640); g.strokeStyle = 'rgba(36,23,17,.12)'; g.lineWidth = 2; for (let i = 0; i < 60; i++) { g.beginPath(); g.moveTo(i * 24 - 400, 0); g.lineTo(i * 24 - 100, 640); g.stroke(); }
    g.save(); g.translate(320, 320); g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 4; g.fillStyle = 'rgba(30,15,5,.35)'; g.beginPath(); g.arc(10, 14, 300, 0, 7); g.fill(); g.fillStyle = '#6d3a1c'; g.beginPath(); for (let i = 0; i < 20; i++) { const a = i * Math.PI / 10, q = i % 2 ? 280 : 304; g[i ? 'lineTo' : 'moveTo'](q * Math.cos(a), q * Math.sin(a)); } g.closePath(); g.fill(); g.stroke(); g.fillStyle = '#c9852a'; g.beginPath(); g.arc(0, 0, 212, 0, 7); g.fill(); g.stroke();
    for (let i = 0; i < 10; i++) { g.save(); g.rotate(i * Math.PI / 5 + Math.PI / 10); g.translate(248, 0); g.rotate(Math.PI / 2); g.fillStyle = '#e8b83a'; g.beginPath(); g.arc(0, 0, 25, 0, 7); g.fill(); g.stroke(); g.fillStyle = ['#2456a6', '#b8301e', '#2f7a4a'][i % 3]; g.beginPath(); g.arc(0, 0, 18, 0, 7); g.fill(); g.lineWidth = 2.4; g.fillStyle = '#fff6e6'; g.beginPath(); g.arc(0, -6, 4, 0, 7); g.fill(); g.fillRect(-4, -2, 8, 12); g.lineWidth = 4; g.restore(); }
    g.imageSmoothingQuality = 'high'; g.save(); g.beginPath(); g.arc(0, 0, 200, 0, 7); g.clip(); g.drawImage(src, -200, -200, 400, 400); if (!flat) { const h = g.createRadialGradient(-80, -100, 4, -80, -100, 90); h.addColorStop(0, 'rgba(255,255,255,.75)'); h.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = h; g.fillRect(-200, -200, 400, 400); } g.restore(); g.beginPath(); g.arc(0, 0, 200, 0, 7); g.stroke(); g.restore();
  });
  const go = () => {
    const b = +D.$('#mi-b', el).value, x = +D.$('#mi-x', el).value, z = +D.$('#mi-z', el).value; D.$('#mi-b', el).closest('label').style.opacity = flat ? .45 : 1; D.$('#mi-b', el).disabled = flat;
    D.$('#mi-b-o', el).textContent = flat ? 'flat' : b < 35 ? 'slight' : b < 75 ? 'round' : 'like a ball'; D.$('#mi-x-o', el).textContent = Math.abs(x) < 10 ? 'middle' : x < 0 ? 'by the window' : 'by the bed'; D.$('#mi-z-o', el).textContent = z < 30 ? 'far' : z < 70 ? 'near' : 'very near'; paint();
    if (flat) tell('mi', 'A flat mirror shows one piece', 'You see two people, and a strip of the wall behind them. To see the window you would have to move your head.');
    else if (b < 35) tell('mi', 'The edges begin to gather', 'A slight bulge brings in the window on one side and the bed on the other. Straight beams start to bend.');
    else if (z > 75) tell('mi', 'Near things swell, far things shrink', 'The couple now fill the glass, and the door behind them is a crumb. Van Eyck painted this exactly, without a formula for it.');
    else tell('mi', 'The whole room in one small circle', 'Window, floor, beams and bed are all there. In the doorway between the couple stand two more people, one in red and one in blue. One of them may be the painter, or it may be you.');
  };
  ['b', 'x', 'z'].forEach(k => D.$(`#mi-${k}`, el).oninput = go); D.choose(el, '[data-glass]', v => { flat = v === 'flat'; go(); }, 'curved');
};

/* ---------- Hus: wagons ---------- */
D.scenes.wagons = el => {
  lay(el, svgOf('wa', 760, 560, 'A ring of wagons on a hill, seen from above, with knights riding at it'), `<div class="row" id="wa-c">${D.chips([['hill', 'On a hill'], ['plain', 'On the plain']], 'ground')}${''}</div><div class="row" id="wa-k" style="margin-top:8px">${D.chips([['yes', 'Chained wheel to wheel'], ['no', 'Not chained']], 'chain')}</div>${slider('wa-g', 'Crossbows and hand-guns in each cart', 0, 20, 4)}<p class="fine" id="wa-f"></p>${talk('wa')}<div class="row" style="margin-top:14px"><button type="button" class="main" id="wa-go">Let the knights come</button></div>`,
    'The numbers are a model. A real war wagon carried about twenty people with crossbows, a few guns, long flails and pikes, and two drivers. When the attack broke, a gate opened and horsemen rode out. The Hussite wagons are why the Czech word píšťala, a pipe, may have become “pistol”.');
  const svg = D.$('#wa', el); let hill = true, chain = true, t = 0, stop = () => {}, res = null; const R = D.rand(1420), K = Array.from({length: 30}, (_, i) => ({a: -2.5 + R() * 1.9 + (i % 3 - 1) * .1, d: R() * 90, q: R(), w: R()}));
  const calc = () => { const s = +D.$('#wa-g', el).value, m = 20 - s, shot = 1 - Math.exp(-s / 20 * (hill ? 3 : 1.7)), reach = 1 - shot, hold = D.clamp(m / 20 * 1.5, 0, 1) * (chain ? 1 : .4), broke = reach * (1 - hold); return {s, m, shot, reach, hold, broke, win: broke < .17}; };
  const draw = () => {
    const c = calc(), cx = 400, cy = 370, rx = 150, ry = 92, cart = i => { const a = i / 14 * Math.PI * 2 - Math.PI / 2 + .1; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a), a]; };
    const knights = K.map((k, i) => {
      const dead = k.q < c.shot, far = 1.24 + (dead ? .25 + k.w * .7 : 0), ride = D.clamp(t * 1.7 - k.d / 300, 0, 1), into = !dead && t > .6 && res && !res.win && k.w < res.broke * 1.7, away = !dead && !into && t > .75 ? (t - .75) * 4 : 0, end = into ? 1.24 - .85 * D.clamp((t - .6) / .3, 0, 1) : far + away * 1.1, r = D.lerp(3.2, end, into || away ? 1 : ride), x = cx + rx * r * Math.cos(k.a), y = cy + ry * r * 1.1 * Math.sin(k.a), down = dead && ride >= .98;
      return {y, s: `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(x > cx ? -1 : 1) * (away ? -1 : 1) * .62} ${.62})">` + cut(down ? `<path d="M-30 4q10-16 40-10 20 2 26 10-30 8-66 0z" fill="#8a7a5e"/><path d="M-6-4h20v8H-6z" fill="#c4ccd2"/>` : `<path d="M-30 20l4-28q-10-20 10-24h34q10-14 24-22l4 14 8 10-12 4-10 16-2 30h-7l-2-22h-32l-6 22z" fill="${['#6d4a2e', '#241f28', '#b9a88a', '#8a5a34'][i % 4]}"/><path d="M-10-30q-2-34 10-38 14 4 10 38z" fill="#c4ccd2"/><circle cy="-76" r="9" fill="#dfe5e8"/><path d="M4-50L60-62" fill="none" stroke-width="4"/><path d="M-18-26h34v18h-34z" fill="${['#2456a6', '#b8301e', '#e8b83a'][i % 3]}"/>`, 3.4) + '</g>'};
    });
    const carts = Array.from({length: 14}, (_, i) => { const [x, y, a] = cart(i); return {y: y + 4, s: `<g transform="translate(${x} ${y})">` + cut(`<path d="M-32-24h64l-6 26h-52z" fill="#a8703a"/><path d="M-32-24h64v-9h-64z" fill="#c98a4a"/>${each(4, j => `<path d="M${-20 + j * 13}-24l2 24" fill="none"/>`)}<circle cx="-19" cy="5" r="11" fill="#8a5a2c"/><circle cx="19" cy="5" r="11" fill="#8a5a2c"/>${each(4, j => `<path d="M${-22 + j * 14}-34q-2-16 6-18 8 2 6 18z" fill="${j < c.s / 5 ? '#4f7a5a' : '#a8462c'}"/><circle cx="${-16 + j * 14}" cy="-56" r="5" fill="#eec09a"/>${j < c.s / 5 ? '' : `<path d="M${-12 + j * 14}-46l8-26" fill="none"/>`}`)}${chain ? `<path d="M30 4q8 8 16 2" fill="none" stroke="#5a6068" stroke-width="4" stroke-dasharray="4 3"/>` : ''}`, 1.8) + (t > .22 && t < .7 && c.s && Math.sin(a) < .6 ? `<circle cx="${26 * Math.cos(a)}" cy="${-40 + 26 * Math.sin(a)}" r="${7 + 5 * Math.sin(t * 80 + i * 2)}" fill="#fff" fill-opacity=".85"/>` : '') + '</g>'}; });
    const chalice = `<g transform="translate(${cx} ${cy - 20})">` + cut(`<path d="M0 60V-90" stroke-width="5"/><path d="M2-90q50 14 84-4-12 30 4 56-46 14-88 0z" fill="#241f28"/><path d="M30-74h34q-2 20-14 22v10h8v6H36v-6h8v-10q-12-2-14-22z" fill="#d9543a"/>`) + '</g>';
    svg.innerHTML = `<defs>${grave('wa-g2', 8)}</defs><rect width="760" height="560" fill="#b9c98a"/><rect width="760" height="120" fill="#cfe2ea"/><path d="M0 116Q160 70 330 110T760 96v40H0z" fill="#8aa06a"/>${hill ? `<ellipse cx="${cx}" cy="${cy + 40}" rx="330" ry="196" fill="#a3b872"/><ellipse cx="${cx}" cy="${cy + 26}" rx="250" ry="150" fill="#90a85e"/>${dark('wa-g2', `M${cx + 90} ${cy - 100}A250 150 0 0 1 ${cx + 60} ${cy + 172}Q${cx + 240} ${cy + 60} ${cx + 90} ${cy - 100}z`, .35)}` : each(12, i => `<path d="M${i * 66} ${170 + i % 3 * 120}q14-10 30 0" stroke="#7f945a" stroke-width="3" fill="none"/>`)}` +
      [...knights, ...carts, {y: cy, s: chalice}].sort((a, b) => a.y - b.y).map(o => o.s).join('');
  };
  const say = () => {
    const c = calc(); D.$('#wa-g-o', el).textContent = `${c.s} of 20`; D.$('#wa-f', el).textContent = `The other ${c.m} hold flails, pikes and shields.`;
    if (t < 1) return tell('wa', 'Farmers, carts and a hill', 'Shooters stop knights before they arrive. Flails stop the ones who do arrive. You need both.');
    const g = Math.round(c.shot * 100);
    tell('wa', c.win ? 'The ring holds' : c.m < 6 ? 'Nobody left to swing a flail' : !chain ? 'They ride in between the carts' : 'Too many of them reached the carts', c.win ? `The shooters stop ${g} in every hundred. The rest meet chained wheels and flails, and turn away. A knight costs a village a year’s income. A cart costs a cart.` : c.m < 6 ? 'You put almost everyone on bows and guns. They take time to load, and a horse does not wait.' : !chain ? 'One gap is a door. The chains were not decoration.' : `Only ${g} in every hundred were stopped on the way. ${hill ? 'Try more shooters.' : 'Riding uphill would have slowed them. Try the hill, or more shooters.'}`);
  };
  const reset = () => { stop(); t = 0; res = null; draw(); say(); };
  D.$('#wa-g', el).oninput = reset; D.choose(el, '[data-ground]', v => { hill = v === 'hill'; reset(); }, 'hill'); D.choose(el, '[data-chain]', v => { chain = v === 'yes'; reset(); }, 'yes');
  D.$('#wa-go', el).onclick = () => { reset(); res = calc(); stop = D.tween(5200, v => { t = v; draw(); }, () => { t = 1; draw(); say(); }); };
};

/* ---------- Gutenberg: the mould ---------- */
D.scenes.mould = el => {
  const wide = {I: 30, J: 36, L: 50, E: 52, F: 50, T: 54, S: 48, P: 52, B: 56, R: 58, Z: 54, C: 60, A: 64, V: 62, X: 62, Y: 58, U: 62, K: 60, D: 66, G: 66, H: 70, N: 70, O: 70, Q: 70, M: 82, W: 88};
  lay(el, svgOf('mo', 760, 600, 'A hand mould, a tray of metal type and a sheet of paper'), `<label class="rng">Your word<input id="mo-w" type="text" maxlength="8" value="WORD" autocomplete="off" style="font:inherit;padding:.5em .7em;border:1.5px solid currentColor;border-radius:8px;background:transparent;color:inherit;width:100%;box-sizing:border-box"></label>${slider('mo-m', 'Width of the mould', 24, 96, 40)}${talk('mo')}<div class="row" style="margin-top:14px"><button type="button" class="main" id="mo-go">Pour the metal</button><button type="button" id="mo-auto">Set the width for me</button><button type="button" id="mo-re">Melt it all</button></div>`,
    'The metal was about four parts lead, with tin and antimony. It melted at a low heat, set in a moment and hardly shrank. A caster could make a few hundred good letters a day, and a page of the Bible needed more than two thousand.');
  const svg = D.$('#mo', el), inp = D.$('#mo-w', el), m = D.$('#mo-m', el), go = D.$('#mo-go', el), auto = D.$('#mo-auto', el); let cast = [], pour = 0, print = 0, stop = () => {}, busy = false;
  const text = () => inp.value.toUpperCase().replace(/[^A-Z]/g, ''), next = () => text()[cast.length];
  const good = q => Math.abs(q.w - wide[q.c] - 6) <= 7;
  const glyph = (c, x, y, s, col, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -1 : 1} 1)"><text font-size="${s}" text-anchor="middle" stroke="none" style="fill:${col};font-family:var(--display);font-weight:700">${c}</text></g>`;
  const draw = () => {
    const c = next(), w = +m.value, L = 230 - w / 2, Rr = 230 + w / 2, tot = Array.from(text()).reduce((s, ch, i) => s + (cast[i]?.w ?? wide[ch] + 6), 0), k = Math.min(1, 520 / tot);
    let x = 380 + tot * k / 2; const types = cast.map(q => { const W = q.w * k; x -= W; const bad = !good(q); return `<g transform="translate(${x} 338)">${cut(`<path d="M0 0h${W}v84H0z" fill="${bad ? '#d9a59a' : '#c9d0d4'}"/><path d="M0 0l10-10h${W}l-10 10z" fill="#eef2f4"/><path d="M${W} 0l10-10v84l-10 10z" fill="#8d959c"/>`, 2)}<clipPath id="mo-c${x | 0}"><rect width="${W}" height="84"/></clipPath><g clip-path="url(#mo-c${x | 0})">${glyph(q.c, W / 2, 62, 78 * k, INK, true)}</g></g>`; }).join('');
    let u = 380 - tot * k / 2; const inked = cast.map(q => { const W = q.w * k, s = glyph(q.c, u + W / 2, 556, 78 * k, INK, false), id = 'mo-p' + (u | 0); const o = `<clipPath id="${id}"><rect x="${u}" y="470" width="${W}" height="110"/></clipPath><g clip-path="url(#${id})">${s}</g>${W - wide[q.c] * k > 14 ? '' : ''}`; u += W; return o; }).join('');
    svg.innerHTML = `<defs>${grave('mo-g', 7)}</defs><rect width="760" height="600" fill="#5a4636"/><rect y="312" width="760" height="132" fill="#4a3628"/>` +
      cut(`<path d="M${L - 120} 76h120v176h-120z" fill="#b57a44"/><path d="M${Rr} 76h120v176h-120z" fill="#c98a4a"/>${dark('mo-g', `M${Rr + 60} 76h60v176h-60z`)}<path d="M${L - 18} 92h18v146h-18zM${Rr} 92h18v146h-18z" fill="#9aa0a6"/><path d="M${L - 18} 92l-26-34M${Rr + 18} 92l26-34" fill="none" stroke-width="5"/><path d="M${L} 238h${w}v20H${L}z" fill="#c9852a"/>`) + (c ? `<rect x="${L}" y="92" width="${w}" height="146" fill="#241711"/><rect x="${L}" y="${238 - 146 * pour}" width="${w}" height="${146 * pour}" fill="${D.mix('#f2b04a', '#c9d0d4', D.clamp(pour * 1.6 - .6, 0, 1))}"/>${cut(`<path d="M${230 - wide[c] / 2} 270v14M${230 + wide[c] / 2} 270v14M${230 - wide[c] / 2} 277h${wide[c]}" fill="none" stroke="#fff"/>`)}${word(230, 304, `the letter ${c} needs this much`, 15, '#fff', 'middle', 600)}${busy ? `<path d="M230 20V${238 - 146 * pour}" stroke="#f2b04a" stroke-width="9" stroke-linecap="round"/><path d="M200 24q-60 4-90-20" stroke="${INK}" stroke-width="7" fill="none"/>` : ''}` : '') +
      (c ? `<g transform="translate(560 164)">${cut(`<path d="M-70-84H70V84H-70z" fill="#c9852a"/>${dark('mo-g', 'M30-84h40V84H30z', .5)}`)}<g transform="translate(0 34)">${glyph(c, 0, 0, 104, '#7a4a12', false)}</g>${word(0, 116, 'the matrix, struck in copper', 15, '#fff', 'middle', 600)}</g>` : word(380, 170, 'Every letter is cast.', 30, '#fff')) + types + (cast.length ? '' : word(380, 390, 'The stick is empty', 18, '#d9c8a8', 'middle', 500)) +
      `<g transform="translate(0 ${D.lerp(84, 0, print)})">` + cut(`<path d="M90 468h580v132H90z" fill="#fbf3df"/>`) + `<g opacity="${print}">${inked}</g></g>`;
    m.nextElementSibling; D.$('#mo-m-o', el).textContent = c ? (Math.abs(w - wide[c] - 6) <= 7 ? 'fits' : w < wide[c] ? 'too narrow' : 'too wide') : 'done'; go.textContent = c ? 'Pour the metal' : 'Print the word'; auto.disabled = m.disabled = !c;
  };
  const say = () => { const c = next(); if (!text()) return tell('mo', 'Type a word', 'Use up to eight letters.'); if (c) return tell('mo', cast.length ? `Now cast the ${c}` : `First, the ${c}`, cast.length ? (good(cast.at(-1)) ? 'That one is clean. It will sit close to its neighbour.' : cast.at(-1).w < wide[cast.at(-1).c] ? 'The last letter was cut off at the edge. The mould was too narrow for it.' : 'The last letter has a wide shoulder, and will leave a hole in the word.') : 'An I is thin and a W is wide. The two halves of the mould slide, so that one tool can cast both. That was the secret.'); tell('mo', 'The type is set', 'Read it. The letters are backwards, and the word runs from right to left. Now print it.'); };
  const reset = () => { stop(); busy = false; go.disabled = false; cast = []; pour = print = 0; draw(); say(); };
  inp.oninput = reset; m.oninput = draw; auto.onclick = () => { const c = next(); if (c) { const a = +m.value, b = wide[c] + 6; stop(); stop = D.tween(400, v => { m.value = a + (b - a) * v; draw(); }); } };
  D.$('#mo-re', el).onclick = reset;
  go.onclick = () => { if (busy || !text()) return; const c = next(); busy = true; go.disabled = true; if (c) stop = D.tween(1100, v => { pour = v; draw(); }, () => { cast.push({c, w: +m.value}); pour = 0; busy = false; go.disabled = false; if (document.activeElement === document.body) go.focus(); draw(); say(); }); else { stop = D.tween(900, v => { print = v; draw(); }, () => { busy = false; go.disabled = false; if (document.activeElement === document.body) go.focus(); const bad = cast.filter(q => !good(q)).length; tell('mo', bad ? 'It prints, and it limps' : 'It could have been printed yesterday', bad ? `${bad === 1 ? 'One letter does' : bad + ' letters do'} not fit. The eye trips there. Melt it and try again, which is the other good thing about lead.` : 'Now wash the type, put it back in its case, and make a different page from the same letters.'); }); } };
  draw(); say();
};

/* ---------- Gutenberg: scribe and press ---------- */
D.scenes.copies = el => {
  lay(el, svgOf('cs', 760, 560, 'A scribe and a press, each with a growing pile of books'), `${slider('cs-n', 'Copies wanted', 0, 100, 22)}${slider('cs-q', 'How many you manage to sell', 5, 100, 100)}${talk('cs')}<div class="row" style="margin-top:14px" id="cs-c">${D.chips([['1', 'One'], ['3', 'Three'], ['100', 'A hundred'], ['1025', '1,025']], 'n')}</div>`,
    'The prices come from the shop of the nuns of San Jacopo di Ripoli in Florence, which printed Plato in 1483: three florins to set and print a sheaf of five sheets in 1,025 copies. A scribe asked about one florin for one copy of the same sheaf. Paper is left out for both.');
  const svg = D.$('#cs', el), n = D.$('#cs-n', el), sl = D.$('#cs-q', el); let show = [1, 1];
  const copies = () => Math.round(Math.pow(1025, n.value / 100)), fl = v => v >= 10 ? Math.round(v).toLocaleString('en') : v >= .1 ? v.toFixed(v % 1 ? 1 : 0) : v.toFixed(3);
  const pile = (x, y, k, col) => { const c = Math.min(k, 60), per = 12, cols = Math.ceil(c / per); return each(c, i => `<path d="M${x + Math.floor(i / per) * 38} ${y - i % per * 11}h32v-9h-32z" fill="${[col, D.mix(col, '#ffffff', .25)][i % 2]}"/>`) + ''; };
  const draw = () => {
    const c = copies(), sold = Math.max(1, Math.round(c * sl.value / 100)), S = c, P = 3, sPer = 1, pPer = P / sold, top = Math.log10(1026), X = q => 92 + Math.log10(q) / top * 610, Y = v => 516 - (Math.log10(v) + 3) / 3.5 * 170;
    svg.innerHTML = `<defs>${grave('cs-g', 7)}</defs><rect width="760" height="310" fill="#d9c8a8"/><rect y="250" width="760" height="60" fill="#9a7a52"/><rect y="310" width="760" height="250" fill="#fff8e6"/>` + cut(`<path d="M380 0v310" fill="none"/>
      <path d="M58 250v-74h96l-16 74z" fill="#8a5a34"/><path d="M52 176l110-34 6 14-108 34z" fill="#c98a4a"/><path d="M70 164l74-24 4 10-74 24z" fill="#fff"/><path d="M4 262q-6-92 22-108h26q20 16 18 108z" fill="#4a5a6a"/><circle cx="40" cy="132" r="18" fill="#eec09a"/><path d="M20 130q-2-24 20-26 22 2 20 26-6-8-10-10H28q-6 4-8 10z" fill="#c9a052"/><path d="M52 176l50-18" stroke="#4a5a6a" stroke-width="11" fill="none"/><path d="M104 158l14-34" stroke="#fff" stroke-width="5"/><path d="M104 158l14-34" fill="none" stroke-width="1.6"/>
      <path d="M404 266V80h16v186zM506 266V80h16v186zM396 80h134V64H396zM404 128h118v12H404z" fill="#b57a44"/><path d="M455 140h16v38h-16z" fill="#9aa0a6"/><path d="M430 178h66v12h-66zM410 206h106v16H410z" fill="#c98a4a"/><path d="M426 200h74v6h-74z" fill="#fff"/><path d="M470 152l76-22" fill="none" stroke-width="6"/>${dark('cs-g', 'M506 266V80h16v186z')}
      ${pile(186, 254, c, '#8a2f3f')}${pile(560, 254, c, '#1f6b52')}`, 1.8) + word(24, 34, 'The scribe', 20, INK, 'start') + word(404, 34, 'The press', 20, INK, 'start') + word(280, 292, `${c.toLocaleString('en')} florin${c > 1 ? 's' : ''}`, 19, '#fff') + word(640, 292, '3 florins', 19, '#fff') + (c > 60 ? word(366, 112, `and ${(c - 60).toLocaleString('en')} more`, 15, INK, 'end', 600) + word(746, 112, `and ${(c - 60).toLocaleString('en')} more`, 15, INK, 'end', 600) : '') +
      word(24, 336, 'Cost of each copy sold, in florins', 16, INK, 'start') + [1, 10, 100, 1000].map(q => `<path d="M${X(q)} 340V516" stroke="#d9ccb0"/>${word(X(q), 538, q.toLocaleString('en'), 14, '#5a4a3a', 'middle', 500)}`).join('') + [3, 1, .1, .01].map(v => `<path d="M92 ${Y(v)}H702" stroke="#d9ccb0"/>${word(84, Y(v) + 5, v, 14, '#5a4a3a', 'end', 500)}`).join('') +
      `<path d="M${X(1)} ${Y(1)}H${X(1025)}" stroke="#8a2f3f" stroke-width="4"/><path d="M${X(1)} ${Y(3)}L${X(1025)} ${Y(3 / 1025)}" stroke="#1f6b52" stroke-width="4" fill="none"/><circle cx="${X(c)}" cy="${Y(1)}" r="8" fill="#8a2f3f" stroke="#fff" stroke-width="2"/><circle cx="${X(c)}" cy="${Y(Math.max(.0011, pPer))}" r="9" fill="#1f6b52" stroke="#fff" stroke-width="2"/>${word(X(1025), Y(1) - 10, 'by hand', 16, '#8a2f3f', 'end')}${word(X(3.4), Y(3 / 3.4) + 34, 'printed', 16, '#1f6b52', 'end')}${word(397, 556, 'copies', 14, '#5a4a3a', 'middle', 500)}`;
    D.$('#cs-n-o', el).textContent = c.toLocaleString('en'); D.$('#cs-q-o', el).textContent = `${sold.toLocaleString('en')}`; D.$$('[data-n]', el).forEach(b => b.setAttribute('aria-pressed', +b.dataset.v === c));
    tell('cs', pPer > 1.001 ? 'Call the scribe' : pPer > .999 ? 'They cost the same' : `Print. Each copy costs ${Math.round(1 / pPer).toLocaleString('en')} times less.`, pPer > 1.001 ? c < 3 ? 'For one or two copies nobody should cut, cast and set all that type.' : `You printed ${c.toLocaleString('en')} and sold ${sold}. The rest are waste paper. This is how printers went bankrupt, Gutenberg among them.` : pPer > .999 ? 'At three copies the lines cross. After that the press costs almost nothing more, and the scribe starts again from the first word.' : `A book by hand is made for one reader who asked for it. A printed book is made first, and must go out to look for ${sold.toLocaleString('en')} readers. That changes what gets written.`);
  };
  n.oninput = sl.oninput = draw; D.$$('[data-n]', el).forEach(b => b.onclick = () => { const a = +n.value, to = Math.log(+b.dataset.v) / Math.log(1025) * 100; D.tween(500, v => { n.value = a + (to - a) * v; draw(); }, () => { n.value = to; draw(); }); }); draw();
};
