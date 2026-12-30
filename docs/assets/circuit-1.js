'use strict';
// Book 14 scenes: the map, and chapters 1 to 3.
const ink14 = Object.fromEntries(BOOK.chapters.map(c => [c.id, c.field]));
// The draughtsman's tools come from the opening voyage. sh is a filled shape with a line, fl is flat colour, ln is a line, box is a solid.
const {f: each, sh, fl, ln, at, flip, ci, re, rr, glow, tx, mono, iso, box, onL, onR, onT, cyl, slab, chip, container, crane, ship, volcano, dome, imp, crt, arcade, disc, voyager, tower, phone, palm, tree, man, crowd, wafer, padlock, stars, tape, eniac, lit, dim, N, HUE} = D.circuit;
const {INK, TEAL, DTEAL, ORG, CREAM, GRN, MUST, RED, PALE, SAND, GREY, STEEL, PHOS, AMB, NIGHT, ROSE, BLUE, LEAF, WHITE, GOLD, BROWN} = D.circuit.C;
const PAPER = '#f3e8cc';
const svgOf = (id, w, h, label, extra = '') => `<svg id="${id}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" style="display:block;width:100%" ${extra}></svg>`;
// The plate on which every picture of this book is printed: paper with a faint grid, or a dark board.
const plate = (w, h, tone = PAPER) => fl(re(0, 0, w, h), tone) + ln(each(Math.ceil(w / 32), i => `M${i * 32} 0V${h}`) + each(Math.ceil(h / 32), i => `M0 ${i * 32}H${w}`), 1, tone === PAPER ? TEAL : '#7fd0c0', .13) + ln(re(8, 8, w - 16, h - 16), 1.6, tone === PAPER ? GRN : MUST, .55);
const lay = (el, pic, side, note, wide = '') => { el.innerHTML = `<div class="split"><div class="pic ${wide}">${pic}</div><div>${side}</div></div><p class="fine">${note}</p>`; };
const talk = id => `<div aria-live="polite" style="margin-top:16px"><p class="say" id="${id}-s"></p><p id="${id}-p"></p></div>`;
const tell = (id, a, b = '') => { D.$(`#${id}-s`).textContent = a; D.$(`#${id}-p`).textContent = b; };
const press = (g, go) => { g.onclick = go; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }; };
const btn = (id, t, main = '') => `<button type="button" id="${id}"${main ? ' class="main"' : ''}>${t}</button>`;
const slider = (id, text, min, max, val, step = 1) => `<label class="rng" style="margin-top:12px"><span>${text}</span><small id="${id}-o"></small><input id="${id}" type="range" min="${min}" max="${max}" value="${val}" step="${step}"></label>`;
const sub = t => `<p style="margin:14px 0 8px"><b>${t}</b></p>`;
const row = (h, top = 0) => `<div class="row"${top ? ' style="margin-top:14px"' : ''}>${h}</div>`;
// A pressable thing inside a picture, and a way to redraw it without losing the keyboard's place.
const hot = (key, val, label, g) => `<g data-${key}="${val}" tabindex="0" role="button" aria-label="${label}" style="cursor:pointer">${g}</g>`;
const again = (svg, key, html, go) => { const f = svg.contains(document.activeElement) ? document.activeElement.getAttribute('data-' + key) : null; svg.innerHTML = html; if (go) D.$$(`[data-${key}]`, svg).forEach(g => press(g, () => go(g.getAttribute('data-' + key)))); if (f !== null) D.$(`[data-${key}="${f}"]`, svg)?.focus({preventScroll: true}); };
const keep = b => { if (document.activeElement === document.body) b?.focus(); };
const num = n => Math.round(n).toLocaleString('en-GB');
const spot = (e, el, w, h) => { const b = el.getBoundingClientRect(); return [(e.clientX - b.left) * w / b.width, (e.clientY - b.top) * h / b.height]; };
// A sharp canvas that follows the size of its box. draw(ctx) works in w by h units.
const sheet = (cv, w, h, draw) => {
  let was = 0; const g = cv.getContext('2d'); cv.style.cssText += `;display:block;width:100%;aspect-ratio:${w}/${h}`;
  const paint = () => { const k = cv.width / w; g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, w, h); draw(g); };
  new ResizeObserver(() => { const c = Math.round(cv.clientWidth * Math.min(2, devicePixelRatio || 1)); if (c && c !== was) { was = cv.width = c; cv.height = Math.round(c * h / w); paint(); } }).observe(cv);
  return paint;
};
// Reads a table of [year, value] pairs between its rows.
const along = (t, x, log = false) => { if (x <= t[0][0]) return t[0][1]; for (let i = 1; i < t.length; i++) if (x <= t[i][0]) { const [a, u] = t[i - 1], [b, v] = t[i], k = (x - a) / (b - a); return log ? u * (v / u) ** k : u + (v - u) * k; } return t.at(-1)[1]; };
// A small label on a card.
const card = (x, y, t, s = 17, c = CREAM, k = INK) => { const w = String(t).length * s * .56 + 20; return sh(rr(x - w / 2, y - s * .5 - 7, w, s + 14, 5), c, 1.4) + tx(x, y + s * .36, t, s, k); };
const path = p => 'M' + p.map(a => a.map(N).join(' ')).join('L');

/* ---------- Map ---------- */
D.scenes.atlas = el => {
  const civ = [
    ['paper', 'Bletchley', 'bletchley', 1945, 1946], ['paper', 'Manchester', 'manchester', 1948, 1954], ['paper', 'Princeton', 'princeton', 1945, 1957], ['eniac', 'Philadelphia', 'philadelphia', 1945, 1955], ['switch', 'Murray Hill', 'murrayhill', 1947, 1956], ['switch', 'Dallas', 'dallas', 1954, 1962], ['switch', 'Palo Alto', 'stanford', 1956, 1971], ['switch', 'Shiprock', 'shiprock', 1965, 1975],
    ['bit', 'Murray Hill', 'murrayhill', 1948, 1956], ['dartmouth', 'Dartmouth', 'hanover', 1956, 1964], ['dartmouth', 'Cambridge, Mass.', 'cambridgema', 1959, 1974], ['box', 'Newark', 'newark', 1956, 1966], ['box', 'Rotterdam', 'rotterdam', 1966, 1990], ['box', 'Saigon', 'saigon', 1967, 1973], ['box', 'Singapore', 'singapore', 1972, 2012],
    ['curve', 'Mauna Loa', 'maunaloa', 1958, 2012], ['curve', 'Montreal', 'montreal', 1987, 1990], ['curve', 'Halley Bay', 'antarctic', 1984, 1988], ['lo', 'Los Angeles', 'losangeles', 1969, 1983], ['lo', 'Utah', 'utah', 1969, 1975], ['lo', 'Washington', 'washington', 1966, 1983],
    ['play', 'Sunnyvale', 'sunnyvale', 1972, 1983], ['play', 'The Bronx', 'bronx', 1973, 1985], ['play', 'Düsseldorf', 'dusseldorf', 1970, 1982], ['play', 'Tokyo', 'tokyo', 1978, 1995], ['play', 'Moscow', 'moscow', 1984, 1989], ['pox', 'Eastern Nigeria', 'ogoja', 1966, 1969], ['pox', 'Bangladesh', 'bangladesh', 1973, 1976], ['pox', 'Merca', 'merca', 1977, 1980], ['pox', 'Paris', 'paris', 1983, 1987], ['pox', 'Mumbai', 'bombay', 2000, 2006],
    ['garage', 'Albuquerque', 'albuquerque', 1975, 1979], ['garage', 'Palo Alto', 'stanford', 1973, 1984], ['lock', 'Stanford', 'stanford', 1975, 1980], ['lock', 'Cheltenham', 'cheltenham', 1969, 1976], ['voyager', 'Canaveral', 'canaveral', 1977, 1979], ['voyager', 'Pasadena', 'pasadena', 1977, 1991], ['voyager', 'Yogyakarta', 'yogya', 1971, 1977],
    ['stones', 'Xiaogang', 'xiaogang', 1978, 1984], ['stones', 'Shenzhen', 'shenzhen', 1980, 2012], ['stones', 'Beijing', 'beijing', 1976, 1992], ['petrov', 'Moscow', 'moscow', 1983, 1988], ['petrov', 'Colorado', 'colorado', 1979, 1983], ['petrov', 'Chernobyl', 'chernobyl', 1986, 1988], ['island', 'Hsinchu', 'hsinchu', 1976, 2012],
    ['wall', 'Gdańsk', 'gdansk', 1980, 1989], ['wall', 'Leipzig', 'leipzig', 1989, 1990], ['wall', 'Berlin', 'berlin', 1987, 1991], ['wall', 'Prague', 'prague', 1989, 1993], ['wall', 'Srebrenica', 'srebrenica', 1992, 1996], ['wall', 'Moscow', 'moscow', 1989, 1993], ['web', 'Geneva', 'geneva', 1989, 1995], ['web', 'Illinois', 'illinois', 1993, 1996],
    ['cape', 'Cape Town', 'capetown', 1990, 1999], ['cape', 'Pretoria', 'pretoria', 1994, 1999], ['cape', 'Kigali', 'kigali', 1994, 1996], ['genome', 'Cambridge', 'cambridge', 1990, 2003], ['genome', 'Bermuda', 'bermuda', 1996, 1998], ['genome', 'Santa Cruz', 'santacruz', 2000, 2003], ['genome', 'Baltimore', 'baltimore', 1998, 2003],
    ['reformasi', 'Bangkok', 'bangkok', 1997, 1999], ['reformasi', 'Jakarta', 'jakarta', 1997, 2004], ['reformasi', 'Dili', 'dili', 1999, 2002], ['reformasi', 'Aceh', 'aceh', 2004, 2006], ['reformasi', 'New York', 'newyork', 2007, 2011], ['deep', 'Baltimore', 'baltimore', 1990, 1998], ['deep', 'Geneva', 'geneva', 1995, 1998], ['deep', 'Geneva', 'geneva', 2010, 2012],
    ['common', 'Helsinki', 'helsinki', 1991, 1997], ['common', 'Stanford', 'stanford', 1996, 2004], ['pocket', 'Nairobi', 'nairobi', 2007, 2012], ['pocket', 'Sidi Bouzid', 'tunis', 2010, 2012], ['pocket', 'Cairo', 'cairo', 2011, 2012],
  ];
  const trips = [
    [1946, 'philadelphia', 'princeton', 'The drawings of a new kind of machine go round. They are not secret enough for a patent'], [1950, 'bletchley', 'manchester', 'Turing asks whether machines can think'], [1956, 'newark', 'houston', 'Fifty-eight boxes sail for Texas'], [1958, 'w_la', 'maunaloa', 'An instrument goes up a volcano'],
    [1966, 'w_atlanta', 'ogoja', 'Vaccine goes to Nigeria, and there is too little of it'], [1969, 'losangeles', 'stanford', 'L, O, and then the computer falls over'], [1973, 'washington', 'losangeles', 'Two men think about how to join networks'], [1974, 'saigon', 'osaka', 'Empty boxes come home by way of Japan, full of radios'], [1976, 'w_newyork', 'w_taipei', 'Nineteen engineers bring home a chip that is out of date'],
    [1979, 'shenzhen', 'hongkong', 'Young people swim to Hong Kong at night'], [1983, 'colorado', 'washington', 'Two years of false alarms are looked into'], [1987, 'eindhoven', 'geneva', 'Philips puts money into a factory in Taiwan'], [1989, 'budapest', 'berlin', 'The wire is cut in Hungary, and people walk out'], [1990, 'geneva', 'cambridge', 'The web has one server and a label not to turn it off'], [1993, 'geneva', 'helsinki', 'The web is given to everybody'],
    [1994, 'capetown', 'pretoria', 'A prisoner becomes president'], [1996, 'w_london', 'bermuda', 'Rivals agree to publish within a day'], [1998, 'bangkok', 'jakarta', 'A crisis comes down the coast'], [2001, 'bombay', 'kinshasa', 'The same medicine, for a dollar a day'], [2004, 'aceh', 'bangkok', 'A wave crosses the ocean'],
    [2007, 'nairobi', 'w_london', 'Money goes home by text'], [2008, 'w_newyork', 'w_tokyo', 'A bank fails, and the news goes round in an hour'], [2011, 'tunis', 'cairo', 'A film on a telephone crosses a border'],
  ];
  const off = {philadelphia: [-12, 16, 'end'], murrayhill: [-14, -6, 'end'], princeton: [14, 14], dallas: [14, 6], stanford: [14, -6], shiprock: [14, 6], hanover: [-12, -8, 'end'], cambridgema: [-8, -16, 'end'], newark: [14, 2], losangeles: [14, 12], utah: [14, 4], washington: [-14, 10, 'end'], sunnyvale: [14, 10], bronx: [-12, -10, 'end'], albuquerque: [14, 14], canaveral: [-14, 4, 'end'], pasadena: [14, -4], colorado: [14, 2], illinois: [-14, 4, 'end'], santacruz: [14, 14], baltimore: [-14, 0, 'end'], newyork: [-14, 0, 'end'], bletchley: [12, -12], manchester: [-10, -14, 'middle'], cheltenham: [-6, 24, 'middle'], cambridge: [14, 2], rotterdam: [12, -12], dusseldorf: [14, 14], moscow: [-14, 4, 'end'], paris: [-10, 24, 'middle'], chernobyl: [-6, 26, 'middle'], gdansk: [14, -6], leipzig: [-14, 6, 'end'], berlin: [14, 0], prague: [14, 12], srebrenica: [-14, 4, 'end'], geneva: [-14, 8, 'end'], helsinki: [-14, 2, 'end'],
    tokyo: [-14, 4, 'end'], singapore: [14, 14], saigon: [14, 4], yogya: [6, 24, 'middle'], xiaogang: [-14, 4, 'end'], shenzhen: [-14, 4, 'end'], beijing: [-14, -4, 'end'], hsinchu: [-6, -16, 'middle'], bangkok: [14, 4], jakarta: [0, 24, 'middle'], dili: [0, 24, 'middle'], aceh: [14, -4], maunaloa: [14, 6], antarctic: [14, 0], montreal: [14, -8], ogoja: [-14, 4, 'end'], merca: [14, 6], bangladesh: [14, 4], bombay: [-14, 4, 'end'], capetown: [-14, 4, 'end'], pretoria: [14, 4], kigali: [-14, 6, 'end'], nairobi: [14, 6], tunis: [-14, 4, 'end'], cairo: [14, 4], bermuda: [14, 4]};
  D.atlas(el, {P: MAP.pts, civ, trips, off, colors: ink14, min: 1945, max: 2012, start: 1970, box: [0, 0, 1200, 640], land: 'land-14.svg', look: 0, label: 'Four maps: America, Europe, East and Southeast Asia, and the world', bend: () => .16, fade: 3, gap: 2, grow: 2, say: 'Important now', none: 'The computers are cooling down, and somebody is having an idea.',
    note: 'Spans are approximate and show when each place matters most in this book. Lines join the first and last place of a journey, not the road itself. Halley Bay in Antarctica lies further south than this map goes, and is marked at its lower edge.'});
  el.insertAdjacentHTML('beforeend', '<style>#map .off text{display:none}</style>'); D.$('#map-y', el).step = 1;
};

/* ---------- 1936: a Turing machine ---------- */
D.scenes.tape = el => {
  // Rules: state and what is read, then what is written, where to go (1 is right), and the next state. _ is an empty square.
  const T = {
    inc: {name: 'Add one', start: '1011', at: 0, q: 'go', say: 'It adds one to a number written in ones and noughts.', rules: [['go', '0', '0', 1, 'go'], ['go', '1', '1', 1, 'go'], ['go', '_', '_', -1, 'carry'], ['carry', '1', '0', -1, 'carry'], ['carry', '0', '1', -1, 'stop'], ['carry', '_', '1', -1, 'stop']], end: s => `1011 is eleven, and ${s} is twelve. No part of the machine knows what a number is.`},
    sum: {name: 'Two and three', start: '11+111', at: 0, q: 'find', say: 'Two strokes, a cross and three strokes. It has to leave five.', rules: [['find', '1', '1', 1, 'find'], ['find', '+', '1', 1, 'end'], ['end', '1', '1', 1, 'end'], ['end', '_', '_', -1, 'wipe'], ['wipe', '1', '_', -1, 'stop']], end: s => `${s.length} strokes are left. It filled the gap, and wiped one stroke off the end.`},
    bee: {name: 'The busy beaver', start: '', at: 0, q: 'A', say: 'Three states and an empty tape. How long can it work before it stops?', rules: [['A', '_', '1', 1, 'B'], ['A', '1', '1', 1, 'stop'], ['B', '_', '_', 1, 'C'], ['B', '1', '1', 1, 'B'], ['C', '_', '1', -1, 'C'], ['C', '1', '1', -1, 'A']], end: () => 'Six strokes, and no machine with three states can leave more and still stop. With five states the champion takes 47,176,870 steps, which was proved only in 2024. Nobody knows the answer for six.'},
  };
  lay(el, svgOf('tp-v', 640, 420, 'A paper tape with squares, and a machine above it that reads one square'), row(D.chips(Object.entries(T).map(([k, v]) => [k, v.name]), 'tp')) + '<div id="tp-t" style="margin-top:14px;overflow-x:auto"></div>' + row(btn('tp-1', 'One step', 1) + btn('tp-r', 'Run') + btn('tp-0', 'Start again'), 1) + talk('tp'), 'The marks differ from Turing’s own, and the idea does not. A square with nothing in it is written as an empty box in the table. Any computer is a machine of this kind with a longer table and, unlike his, a tape that ends.');
  const v = D.$('#tp-v', el); let k = 'inc', cells, pos, q, n, timer = 0;
  const rule = () => T[k].rules.find(r => r[0] === q && r[1] === (cells[pos] || '_'));
  const show = () => {
    const S = 68, x0 = 320 - S / 2; let h = plate(640, 420, '#0f4a4c');
    h += each(13, i => { const c = pos + i - 6, x = x0 + (i - 6) * S, on = i === 6; return sh(re(x, 236, S, 74), on ? '#fff3c4' : CREAM, 1.6) + (cells[c] && cells[c] !== '_' ? mono(x + S / 2, 290, cells[c], 46, INK, 'middle') : '') + fl(ci(x + S / 2, 322, 4), '#0f4a4c'); }) + fl(re(0, 310, 640, 24), CREAM) + ln('M0 334H640', 1.6) + each(26, i => fl(ci(((i * 34 - pos * S) % 646 + 646) % 646, 322, 4), '#0f4a4c'));
    h += glow(320, 200, 130, 'a', .45) + sh('M296 206H344L320 232z', RED) + at(320, 168, 1.35, box(-46, -34, 0, 92, 68, 66, ORG) + onL(-46, 34, 66, sh(re(8, 9, 76, 36), '#08261f', 1.4) + mono(46, 34, q, q.length > 4 ? 18 : 22, PHOS, 'middle')) + onR(46, 34, 66, each(4, i => fl(ci(12 + i * 13, 22, 4), i === n % 4 ? AMB : INK))));
    h += tx(24, 392, `Steps: ${n}`, 21, CREAM, 'start') + tx(616, 392, 'The tape has no end', 18, PALE, 'end');
    v.innerHTML = h;
    const now = rule(); D.$('#tp-t', el).innerHTML = `<table style="border-collapse:collapse;width:100%;font-size:17px"><tr>${['State', 'Reads', 'Writes', 'Goes', 'Then'].map(t => `<th style="text-align:left;padding:3px 8px">${t}</th>`).join('')}</tr>${T[k].rules.map(r => `<tr style="${r === now ? `background:${MUST};color:#241800;font-weight:700` : ''}">${[r[0], r[1] === '_' ? '☐' : r[1], r[2] === '_' ? '☐' : r[2], r[3] > 0 ? 'right' : 'left', r[4]].map(c => `<td style="padding:3px 8px;border-top:1px solid color-mix(in oklab,currentColor 25%,transparent)">${c}</td>`).join('')}</tr>`).join('')}</table>`;
  };
  const text = () => { const ks = Object.keys(cells).map(Number).sort((a, b) => a - b); return ks.map(i => cells[i]).join('').replace(/_/g, ''); };
  const halt = () => { clearInterval(timer); timer = 0; D.$('#tp-r', el).textContent = 'Run'; };
  const step = () => { const r = rule(); if (!r) return halt(); cells[pos] = r[2]; pos += r[3]; q = r[4]; n++; show(); if (q === 'stop') { halt(); D.$('#tp-1', el).disabled = D.$('#tp-r', el).disabled = true; keep(D.$('#tp-0', el)); tell('tp', `It has stopped after ${n} steps.`, T[k].end(text())); } else if (!timer) tell('tp', `State “${q}”.`, 'It looks at one square, and the table tells it the rest.'); };
  const reset = () => { halt(); cells = {}; [...T[k].start].forEach((c, i) => cells[i] = c); pos = T[k].at; q = T[k].q; n = 0; D.$('#tp-1', el).disabled = D.$('#tp-r', el).disabled = false; show(); tell('tp', T[k].say, 'The coloured line of the table is the rule that comes next.'); };
  D.$('#tp-1', el).onclick = () => { halt(); step(); }; D.$('#tp-0', el).onclick = reset;
  D.$('#tp-r', el).onclick = () => { if (timer) return halt(); if (D.calm) { while (q !== 'stop') step(); return; } D.$('#tp-r', el).textContent = 'Pause'; timer = setInterval(step, 420); };
  D.choose(el, '[data-tp]', x => { k = x; reset(); }, 'inc');
};

/* ---------- 1940: the crib ---------- */
D.scenes.crib = el => {
  const C = 'JXWTAEPTSKERWNBZTOELQM', W = 'WETTER', last = C.length - W.length, bad = p => [...W].map((c, i) => c === C[p + i]);
  const good = Array.from({length: last + 1}, (_, p) => p).filter(p => !bad(p).some(Boolean));
  lay(el, svgOf('cr-v', 704, 400, 'A line of secret letters with the word WETTER sliding below it', 'style="min-width:640px"'), slider('cr-i', 'Where the word begins', 1, last + 1, 3) + row(btn('cr-t', 'It could stand here', 1) + btn('cr-f', 'It cannot'), 1) + talk('cr'), 'The secret message here is made up. The rule is real: because of a mirror at the end of its wiring, Enigma never turned a letter into itself. Bletchley’s guesses were called cribs, and the weather report was sent every morning.', 'wide');
  const v = D.$('#cr-v', el), i = D.$('#cr-i', el), seen = {};
  const show = () => {
    const p = i.value - 1, b = bad(p), S = 29; D.$('#cr-i-o', el).textContent = `letter ${p + 1}`; i.setAttribute('aria-valuetext', `letter ${p + 1}, over ${C.slice(p, p + 6)}`);
    v.innerHTML = plate(704, 400) + tx(352, 52, 'What the radio heard', 19, GRN) + [...C].map((c, k) => sh(re(33 + k * S, 74, S, 46), k >= p && k < p + 6 ? '#fff3c4' : CREAM, 1.3) + mono(33 + k * S + S / 2, 106, c, 25, INK, 'middle')).join('')
      + [...W].map((c, k) => { const x = 33 + (p + k) * S, clash = b[k] && seen[p]; return (clash ? glow(x + S / 2, 132, 46, 'r') : '') + sh(re(x, 146, S, 46), clash ? RED : TEAL, 1.6) + mono(x + S / 2, 178, c, 25, WHITE, 'middle') + ln(`M${x + S / 2} 122V144`, 2, clash ? RED : GRN); }).join('')
      + tx(352, 222, 'The guess: WETTER, weather', 19, GRN)
      + Array.from({length: last + 1}, (_, k) => sh(ci(48 + k * 38, 268, 13), seen[k] ? (good.includes(k) ? LEAF : RED) : CREAM, k === p ? 4 : 1.5) + tx(48 + k * 38, 274, k + 1, 15, seen[k] ? WHITE : INK)).join('')
      + at(352, 368, .6, each(6, a => { const x = -360 + a * 126; return box(-40, -16, 0, 80, 32, 54, BROWN) .replace(/^/, `<g transform="translate(${x + 40} 0)">`) + onL(-40, 16, 54, each(6, k => sh(ci(12 + (k % 3) * 27, 14 + (k / 3 | 0) * 26, 10), [RED, MUST, CREAM][(a + k) % 3], 1.2))) + '</g>'; }));
  };
  const judge = yes => { const p = i.value - 1, ok = good.includes(p); seen[p] = 1; show(); const left = good.filter(k => !seen[k]).length, done = Object.keys(seen).length;
    const clash = [...W].filter((c, k) => bad(p)[k])[0];
    tell('cr', yes === ok ? 'Right.' : 'Look again.', (ok ? 'No letter meets itself. The guess may stand here, and so it goes to the machine.' : `${clash} would stand over ${clash}. Enigma could not do that, so the word is not here.`) + (left ? ` ${done} of ${last + 1} places are tested.` : ` That was the last possible place. ${good.length} of ${last + 1} are left for the bombe, which tries out all the settings for each.`)); };
  i.oninput = () => { show(); tell('cr', 'Compare each pair.', 'If a letter stands over the same letter, the guess is wrong here.'); };
  D.$('#cr-t', el).onclick = () => judge(true); D.$('#cr-f', el).onclick = () => judge(false); i.oninput();
};

/* ---------- 1946: cables ---------- */
D.scenes.plug = el => {
  const OUT = {a: ['Counter A', 150, 206], b: ['Counter B', 380, 206], two: ['Always 2', 552, 206]}, IN = {a: ['into A', 92, 206], b: ['into B', 322, 206]};
  let plug = {a: null, b: null}, from = null, A = 1, B = 0, list = [], timer = 0;
  lay(el, svgOf('pl-v', 640, 430, 'Two counters and a source of the number two, with sockets for cables'), sub('Take a cable from') + row(D.chips([['a', 'Counter A'], ['b', 'Counter B'], ['two', 'Always 2']], 'pf')) + sub('Plug it') + row(D.chips([['a', 'into A'], ['b', 'into B']], 'pt')) + row(btn('pl-g', 'Send ten pulses', 1) + btn('pl-0', 'Pull out the cables'), 1) + talk('pl'), 'At each pulse every counter adds what its cable brings, both at the same moment. Counter A begins with 1 and counter B with nothing. ENIAC had twenty counters of ten figures. This is a simplification, and the women had no drawing as tidy as this one.');
  const v = D.$('#pl-v', el), COL = {a: ORG, b: LEAF, two: MUST};
  const show = () => {
    const unit = (x, t, n, c) => sh(re(x, 64, 176, 196), c, 2.4) + fl(re(x, 64, 176, 10), '#ffffff', .2) + tx(x + 88, 98, t, 19, CREAM) + sh(re(x + 18, 110, 140, 54), '#08261f', 2) + mono(x + 88, 149, n, 34, AMB, 'middle') + each(10, i => fl(ci(x + 26 + i * 13.800, 178, 4), i < n % 10 || (n && !(n % 10)) ? AMB : '#0c2b27'));
    const sock = (x, y, c, on) => sh(ci(x, y, 15), STEEL, 2) + fl(ci(x, y, 8), on ? c : INK);
    v.innerHTML = plate(640, 430, '#cfe0d4') + unit(34, 'Counter A', A, GRN) + unit(264, 'Counter B', B, GRN) + sh(re(494, 64, 116, 196), DTEAL, 2.4) + tx(552, 98, 'Always', 19, CREAM) + mono(552, 152, '2', 44, AMB, 'middle')
      + Object.entries(IN).map(([k, [t, x, y]]) => sock(x, y + 6, COL[plug[k]], plug[k])).join('') + Object.entries(OUT).map(([k, [t, x, y]]) => sock(x + (k === 'a' ? 2 : 0), y + 6, COL[k], from === k || Object.values(plug).includes(k))).join('')
      + Object.entries(plug).filter(e => e[1]).map(([k, s]) => { const [, x, y] = OUT[s], [, u, w] = IN[k], d = 70 + Math.abs(x - u) * .16, p = `M${x} ${y + 6}C${x} ${y + d} ${u} ${w + d} ${u} ${w + 6}`; return ln(p, 11) + ln(p, 7, COL[s]); }).join('')
      + [...Object.values(IN).map(a => ['in', a]), ...Object.values(OUT).map(a => ['out', a])].map(([t, a]) => tx(a[1], a[2] + 47, t, 17, CREAM, 'middle', 700, `paint-order:stroke;stroke:${GRN};stroke-width:5px`)).join('')
      + at(34, 334, 1, sh(re(0, 0, 576, 66), CREAM, 1.6) + each(24, i => fl(ci(12 + i * 24, 58, 2.6), INK)) + (list.length ? list.map((n, i) => mono(30 + i * 57.500, 38, n, String(n).length > 3 ? 17 : 23, i === list.length - 1 ? RED : INK, 'middle')).join('') : tx(288, 38, 'Counter B is printed here after each pulse', 18, GRN)));
  };
  const name = {a: 'Counter A', b: 'Counter B', two: 'The two'};
  const reset = () => { clearInterval(timer); A = 1; B = 0; list = []; D.$('#pl-g', el).disabled = false; show(); };
  const end = () => { D.$('#pl-g', el).disabled = false; const a = plug.a, b = plug.b;
    if (a === 'two' && b === 'a') tell('pl', 'The square numbers.', 'Counter A walks through the odd numbers, 1, 3, 5, 7, and counter B adds them up. You have programmed ENIAC without writing a word.');
    else if (!a && !b) tell('pl', 'Nothing happened.', 'A machine without a program is a warm room.');
    else if (!b) tell('pl', 'Counter B heard nothing.', 'It needs a cable. The squares are the sum of the odd numbers: 1, then 1 + 3, then 1 + 3 + 5.');
    else tell('pl', 'It counted, but not the squares.', a === 'b' && b === 'a' ? 'Each counter adds the other, and so they double. It is a program, only a different one.' : 'The squares are the sum of the odd numbers. Which counter could walk through 1, 3, 5, 7?'); };
  D.$('#pl-g', el).onclick = () => { reset(); D.$('#pl-g', el).disabled = true; const go = () => { const g = {a: A, b: B, two: 2}, x = plug.a ? g[plug.a] : 0, y = plug.b ? g[plug.b] : 0; A += x; B += y; list.push(B); show(); if (list.length > 9) { clearInterval(timer); end(); keep(D.$('#pl-g', el)); } }; if (D.calm) while (list.length < 10) go(); else timer = setInterval(go, 340); };
  D.$('#pl-0', el).onclick = () => { plug = {a: null, b: null}; reset(); tell('pl', 'All the cables are out.', 'On the real machine this took a day.'); };
  D.choose(el, '[data-pf]', k => { from = k; show(); }, 'a');
  D.$$('[data-pt]', el).forEach(b => b.onclick = () => { plug[b.dataset.v] = from; reset(); tell('pl', `${name[from]} now goes into ${b.dataset.v.toUpperCase()}.`, 'Send the pulses, and read the strip.'); });
  reset(); tell('pl', 'No cable is plugged in.', 'You want 1, 4, 9, 16 and so on out of counter B. The machine can only add.');
};

/* ---------- 1952: the compiler ---------- */
D.scenes.compile = el => {
  const T = {
    pay: ['MULTIPLY HOURS BY RATE GIVING PAY.', [['Fetch what is in box 12, the hours', '0001 01100'], ['Multiply it by what is in box 13, the rate', '0100 01101'], ['Put the answer into box 14, the pay', '0010 01110']]],
    one: ['ADD 1 TO VISITORS.', [['Fetch what is in box 20, the visitors', '0001 10100'], ['Add the number one', '0011 00001'], ['Put it back into box 20', '0010 10100']]],
    iff: ['IF SOUP IS LESS THAN 10 ORDER SOUP.', [['Fetch what is in box 7, the soup', '0001 00111'], ['Take away ten', '0101 01010'], ['If it is not below nothing, skip one line', '0110 00001'], ['Set the order lamp to one', '0111 00001'], ['Go on with the next sentence', '0000 00000']]],
  };
  lay(el, svgOf('cm-v', 640, 460, 'A sentence in English turned into steps, and the steps into holes'), row(D.chips([['pay', 'Work out the pay'], ['one', 'Count a visitor'], ['iff', 'Order more soup']], 'cm')) + row(btn('cm-n', 'Translate one line', 1) + btn('cm-a', 'All of it'), 1) + talk('cm'), 'The sentences are close to COBOL, which was made in 1959. The code of ones and noughts is invented for this picture. Each real machine had its own, and that is why one wanted a translator: the same English could then run on all of them.');
  const v = D.$('#cm-v', el); let k = 'pay', n = 0;
  const show = () => {
    const [s, L] = T[k], H = 56;
    v.innerHTML = plate(640, 460, '#f0dcc0') + sh(rr(26, 26, 588, 60, 8), WHITE, 2) + mono(320, 63, s, 21, INK, 'middle') + ln('M320 88V112M310 103L320 114 330 103', 3)
      + L.map((l, i) => { const y = 124 + i * H, on = i < n; return `<g opacity="${on ? 1 : .22}">` + sh(re(26, y, 354, 46), on ? CREAM : '#e8d8bc', 1.5) + tx(38, y + 29, l[0], l[0].length > 40 ? 15.500 : 17, INK, 'start', 600) + ln(`M382 ${y + 23}h22m-8-7l8 7-8 7`, 2.6) + sh(re(410, y, 204, 46), on ? DTEAL : '#b9c4b0', 1.5) + (on ? each(9, j => { const c = l[1].replace(' ', '')[j], x = 428 + j * 20 + (j > 3 ? 10 : 0); return c === '1' ? glow(x, y + 23, 17, 'g', .8) + fl(ci(x, y + 23, 6.500), PHOS) : ln(ci(x, y + 23, 6), 1.6, PHOS, .5); }) : '') + '</g>'; }).join('')
      + tx(203, 428, 'What it means', 18, GRN) + tx(512, 428, 'What the machine sees', 18, GRN);
  };
  const say = () => { const L = T[k][1]; D.$('#cm-n', el).disabled = D.$('#cm-a', el).disabled = n >= L.length; if (n >= L.length) keep(D.$('[data-cm][aria-pressed=true]', el)); tell('cm', !n ? 'One sentence for a person.' : n < L.length ? L[n - 1][0] + '.' : `One sentence, ${L.length} orders for the machine.`, !n ? 'The machine cannot read it. Somebody has to take it apart.' : n < L.length ? 'A lit lamp is a one, and an empty ring is a nought. The first four say what to do, and the rest say with what.' : 'Hopper’s idea was that the machine could do this translation itself. People told her that computers could only do arithmetic. She answered by showing that translation is arithmetic, if you do enough of it.'); show(); };
  D.$('#cm-n', el).onclick = () => { n++; say(); }; D.$('#cm-a', el).onclick = () => { n = T[k][1].length; say(); }; D.choose(el, '[data-cm]', x => { k = x; n = 0; say(); }, 'pay');
};

/* ---------- 1947: switches that add ---------- */
D.scenes.gates = el => {
  let mode = 'and', a = 0, b = 0;
  lay(el, svgOf('gt-v', 640, 420, 'Switches, wires and lamps'), row(D.chips([['and', 'AND'], ['or', 'OR'], ['add', 'Add them']], 'gt')) + sub('The two inputs') + row(btn('gt-a', 'A is off') + btn('gt-b', 'B is off')) + talk('gt'), 'A transistor is used here as what it is in a computer: a switch that is turned by a current, and not by a finger. In the lower circuit of the adder each input moves two switches at once, one opening while the other closes, like the light on a staircase.');
  const v = D.$('#gt-v', el);
  const wire = (d, on) => ln(d, 8) + ln(d, 4.500, on ? AMB : GREY), sw = (x, y, on, live, t, c) => fl(re(x, y - 8, 74, 16), '#cfe0d4') + ln(on ? `M${x + 6} ${y}H${x + 68}` : `M${x + 6} ${y}L${x + 60} ${y - 34}`, 9) + ln(on ? `M${x + 6} ${y}H${x + 68}` : `M${x + 6} ${y}L${x + 60} ${y - 34}`, 5, on ? c : STEEL) + sh(ci(x + 4, y, 7), c, 1.6) + sh(ci(x + 70, y, 7), c, 1.6) + tx(x + 37, y + 34, t, 20, INK);
  const bulb = (x, y, on, t) => (on ? glow(x, y, 80, 'a') : '') + sh(ci(x, y, 24), on ? '#fff0b0' : '#7d9088', 2) + ln(`M${x - 9} ${y + 8}l5-16 4 10 4-10 5 16`, 2, on ? RED : INK) + tx(x, y + 50, t, 19, INK), cell = (x, y) => sh(re(x - 14, y - 30, 28, 60), ORG, 2) + sh(re(x - 6, y - 38, 12, 8), GOLD, 1.4) + tx(x, y + 7, '+', 22, INK);
  const andC = (y, t) => { const w = a && b; return wire(`M60 ${y}H150`, 1) + wire(`M220 ${y}H330`, a) + wire(`M400 ${y}H540`, w) + sw(148, y, a, 1, 'A', TEAL) + sw(328, y, b, a, 'B', RED) + cell(60, y) + bulb(562, y, w, t); };
  const show = () => {
    let h = plate(640, 420, '#cfe0d4');
    if (mode === 'and') h += andC(200, 'lamp');
    if (mode === 'or') { const w = a || b; h += wire('M60 200H170M170 130V270M170 130H250M170 270H250', 1) + wire('M320 130H400V200', a) + wire('M320 270H400V200', b) + wire('M400 200H540', w) + sw(248, 130, a, 1, 'A', TEAL) + sw(248, 270, b, 1, 'B', RED) + cell(60, 200) + bulb(562, 200, w, 'lamp'); }
    if (mode === 'add') { const p = a && !b, q = !a && b, w = p || q; h += tx(36, 44, 'Both? Then carry one to the left', 19, GRN, 'start') + andC(100, 'twos') + ln('M20 182H620', 1.4, GRN, .5) + tx(36, 214, 'Exactly one of them?', 19, GRN, 'start') + wire('M60 300H130M130 262V344M130 262H176M130 344H176', 1) + wire('M246 262H330', a) + wire('M400 262H470V302', p) + wire('M246 344H330', !a) + wire('M400 344H470V302', q) + wire('M470 302H540', w) + sw(174, 262, a, 1, 'A', TEAL) + sw(328, 262, !b, a, 'not B', RED) + sw(174, 344, !a, 1, 'not A', TEAL) + sw(328, 344, b, !a, 'B', RED) + cell(60, 300) + bulb(562, 302, w, 'ones'); }
    v.innerHTML = h;
  };
  const say = () => { D.$('#gt-a', el).textContent = `A is ${a ? 'on' : 'off'}`; D.$('#gt-b', el).textContent = `B is ${b ? 'on' : 'off'}`; [['a', a], ['b', b]].forEach(([k, x]) => D.$(`#gt-${k}`, el).setAttribute('aria-pressed', !!x)); show();
    if (mode === 'and') tell('gt', a && b ? 'The lamp is on.' : 'The lamp is off.', a && b ? 'In a row, both must be closed. That is all that AND means.' : 'The current has to pass both switches, one after the other.');
    if (mode === 'or') tell('gt', a || b ? 'The lamp is on.' : 'The lamp is off.', a || b ? 'Side by side, one road is enough. That is OR.' : 'There are two roads, and both are closed.');
    if (mode === 'add') tell('gt', `${a} + ${b} = ${a && b ? '10, which is two' : a || b ? '1' : '0'}`, a && b ? 'In writing with two figures there is no sign for two. So the ones go dark, and one is carried to the left.' : 'The upper lamp counts the twos, and the lower lamp the ones. Turn both on.'); };
  D.$('#gt-a', el).onclick = () => { a = 1 - a; say(); }; D.$('#gt-b', el).onclick = () => { b = 1 - b; say(); }; D.choose(el, '[data-gt]', m => { mode = m; say(); }, 'and');
};

/* ---------- 1965: Moore's line ---------- */
D.scenes.moore = el => {
  const P = [[1971, 2300, '4004'], [1978, 29000, '8086'], [1985, 275000, '386'], [1993, 3.1e6, 'Pentium'], [2000, 42e6, 'Pentium 4'], [2006, 291e6, 'Core 2'], [2012, 7.1e9, 'the largest of 2012']], OLD = [[1959, 1], [1962, 8], [1963, 16], [1964, 32], [1965, 64]];
  lay(el, svgOf('mo-v', 640, 460, 'A graph of the number of parts on a chip against the year'), slider('mo-m', 'The number doubles every', 10, 40, 12) + row(btn('mo-b', 'Show what happened', 1), 1) + talk('mo'), 'The upright scale is squeezed: each line is a hundred times the one below. The dots are single well-known chips, with counts as their makers gave them. The points up to 1965 are close to those in Moore’s own graph, where he counted parts of every kind.');
  const v = D.$('#mo-v', el), m = D.$('#mo-m', el), X = y => 78 + (y - 1958) / 56 * 536, Y = n => 392 - Math.log10(n) / 13 * 344; let open = false;
  const show = () => {
    const q = +m.value, at12 = 64 * 2 ** (47 * 12 / q), w = q % 12 ? `${q} months` : q === 12 ? 'year' : `${q / 12} years`; D.$('#mo-m-o', el).textContent = q === 12 ? '12 months' : `${q} months`;
    const lab = {0: '1', 2: '100', 4: '10,000', 6: '1 million', 8: '100 million', 10: '10,000 m.', 12: '1 million m.'}, top = 1e13, yEnd = Math.min(2013, 1965 + Math.log2(top / 64) * q / 12);
    v.innerHTML = plate(640, 460) + Object.entries(lab).map(([e, t]) => ln(`M78 ${N(Y(10 ** e))}H614`, 1.2, GRN, .3) + tx(72, Y(10 ** e) + 5, t, 13.500, GRN, 'end', 600)).join('') + [1960, 1970, 1980, 1990, 2000, 2010].map(y => ln(`M${X(y)} 392v8`, 2) + tx(X(y), 422, y, 17)).join('') + ln('M78 392H614', 2.4)
      + ln(`M${X(1965)} ${N(Y(64))}L${N(X(yEnd))} ${N(Y(64 * 2 ** ((yEnd - 1965) * 12 / q)))}`, 6, ORG) + OLD.map(([y, n]) => sh(ci(X(y), Y(n), 7), TEAL, 1.6)).join('') + tx(X(1966) + 6, Y(20), 'Moore’s five points', 17, DTEAL, 'start')
      + (open ? P.map(([y, n, t], i) => sh(ci(X(y), Y(n), 9), RED, 2) + (i < 6 ? tx(X(y) + 13, Y(n) + 20, t, 15.500, INK, 'start') : tx(X(y) + 6, Y(n) - 18, 'the largest, 2012', 15.500, INK, 'end'))).join('') : '');
    const big = at12 > 1e12 ? `${num(at12 / 1e12)} million million` : at12 > 1e9 ? `${num(at12 / 1e9)} thousand million` : at12 > 1e6 ? `${num(at12 / 1e6)} million` : num(at12);
    tell('mo', `By 2012 that makes ${big} parts.`, !open ? 'Moore began with a doubling every twelve months, and looked only ten years ahead. Choose your own line, and then uncover the chips.' : q < 18 ? 'Too steep. He saw that himself, and in 1975 made it two years.' : q <= 24 ? 'That is about what came true, for nearly half a century. The line was a guess, and then a plan.' : 'Too flat. The makers were faster, because each knew that the others would be.');
  };
  m.oninput = show; D.$('#mo-b', el).onclick = () => { open = !open; D.$('#mo-b', el).textContent = open ? 'Hide the chips' : 'Show what happened'; show(); }; show();
};
