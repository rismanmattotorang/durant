'use strict';
// Book 3 scenes: the map, and chapters 1 to 4.
const ink3 = Object.fromEntries(BOOK.chapters.map(c => [c.id, c.field]));
const svgOf = (id, w, h, label, extra = '') => `<svg id="${id}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" ${extra}></svg>`;
const each = (n, g) => Array.from({length: n}, (_, i) => g(i)).join('');

/* ---------- Map ---------- */
D.scenes.atlas = el => {
  const civ = [
    ['etruscans', 'Etruria', 'tarquinia', -800, -270], ['republic', 'Rome', 'rome', -753, 476], ['hannibal', 'Carthage', 'carthage', -800, -146], ['household', 'Corinth', 'corinth', -700, 400], ['caesar', 'Gaul', 'gaul', -400, 476],
    ['roads', 'London', 'londinium', 47, 410], ['pompeii', 'Pompeii', 'pompeii', -600, 79], ['silk', 'Alexandria', 'alexandria', -331, 476], ['silk', 'Palmyra', 'palmyra', -40, 273], ['kings', 'The Danube', 'carnuntum', 6, 400], ['jesus', 'Jerusalem', 'jerusalem', -800, 476], ['church', 'Antioch', 'antioch', -300, 476], ['crisis', 'Split', 'split', 295, 476], ['constantine', 'Constantinople', 'byzantium', -660, 476],
  ];
  const trips = [
    [-616, 'tarquinia', 'rome', 'Etruscan kings at Rome, by tradition'], [-390, 'gaul', 'rome', 'Gauls sack Rome'], [-264, 'rome', 'syracuse', 'Rome crosses into Sicily and meets Carthage'], [-218, 'newcarthage', 'turin', 'Hannibal marches from Spain over the Alps'],
    [-202, 'syracuse', 'zama', 'Scipio carries the war to Africa'], [-146, 'corinth', 'rome', 'Greek art and teachers are shipped to Rome'], [-58, 'rome', 'gaul', 'Caesar invades Gaul'], [-48, 'rome', 'alexandria', 'Caesar follows Pompey to Egypt'], [-20, 'alexandria', 'rome', 'Egyptian grain feeds the capital'],
    [43, 'gaul', 'londinium', 'Claudius invades Britain'], [60, 'jerusalem', 'rome', 'Paul is brought to Rome'], [101, 'rome', 'sirmium', 'Trajan marches on Dacia'], [165, 'ctesiphon', 'rome', 'Plague returns with the army'], [260, 'ctesiphon', 'antioch', 'Persia captures an emperor'], [324, 'rome', 'byzantium', 'Constantine moves the capital'],
  ];
  const off = {tarquinia: [-13, 2, 'end'], rome: [14, -6], carthage: [-14, 6, 'end'], corinth: [-13, 16, 'end'], gaul: [-14, 6, 'end'], londinium: [14, -6], pompeii: [13, 20], alexandria: [-14, 22, 'end'], palmyra: [14, 6], carnuntum: [14, -4], jerusalem: [14, 14], antioch: [-14, 4, 'end'], split: [14, -6], byzantium: [14, -8]};
  D.atlas(el, {P: MAP.pts, civ, trips, off, colors: ink3, min: -800, max: 480, start: 115, box: [130, 84, 850, 470], land: 'land-3.svg', look: .5, label: 'Map of the Mediterranean, Europe and the Near East', bend: () => .18, fade: 90, gap: 45, grow: 28, say: 'Important now', none: 'Villages of huts on the hills above the Tiber.',
    note: 'Spans are approximate and show when each place matters most in this book. Most of them are still inhabited.'});
};

// Makes drawn shapes work like buttons, for mouse and keyboard.
const press = (g, go) => { g.onclick = go; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }; };
// A sharp canvas that follows the size of its box. draw(ctx) works in w by h units.
const sheet = (cv, w, h, draw) => {
  const g = cv.getContext('2d'); cv.style.cssText = `display:block;width:100%;aspect-ratio:${w}/${h}`;
  const paint = () => { const k = cv.width / w; g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, w, h); draw(g); };
  new ResizeObserver(() => { const c = Math.round(cv.clientWidth * Math.min(2, devicePixelRatio || 1)); if (c && c !== cv.width) { cv.width = c; cv.height = Math.round(c * h / w); paint(); } }).observe(cv);
  return paint;
};

/* ---------- Etruscans: the sixteen houses of the sky ---------- */
D.scenes.liver = el => {
  const gods = [
    ['Tinia', 'The sky father, close to Jupiter. He owns three houses.'], ['Tinia', 'His second house, shared with a power called Thufltha.'], ['Tinia', 'His third house. A bolt from here was a serious word.'], ['Uni', 'Queen of the gods, close to Juno.'],
    ['Tecvm', 'A name nobody can yet place with confidence.'], ['Lvsl', 'Almost nothing is known of this god.'], ['Nethuns', 'God of wells and water, close to Neptune.'], ['Catha', 'A power of the sun or the dawn.'],
    ['Fufluns', 'God of wine and growing things, like Bacchus.'], ['Selvans', 'Keeper of boundaries and woods, like Silvanus.'], ['Lethns', 'He appears often on the liver, and is a riddle everywhere.'], ['Tluscv', 'Known from this liver and little else.'],
    ['Cel', 'Mother earth. A month was named after her.'], ['Culsu, Alpan', 'Names linked with doors and gifts. The reading is disputed.'], ['Vetis', 'A dark lord below, like the Roman Veiovis.'], ['Cilens', 'A power of night and fate, beside the northern gate.'],
  ];
  const omen = i => i < 4 ? ['The best of signs', 'North-east was the most fortunate quarter of the sky. The general would march.'] : i < 8 ? ['A fair sign', 'The east was the lucky side, though less strongly towards the south.'] : i < 12 ? ['A doubtful sign', 'The west was unlucky. A careful priest would ask for a second bolt.'] : ['The worst of signs', 'North-west belonged to fate and the world below. The meeting would be cancelled.'];
  el.innerHTML = `<div class="split"><div class="pic">${svgOf('lv', 700, 600, 'The sky divided into sixteen houses')}</div><div><div aria-live="polite"><p class="say" id="lv-s"></p><p id="lv-p"></p><p id="lv-o"></p></div>
    <div class="row"><button type="button" class="main" id="lv-go">Call down lightning</button><button type="button" id="lv-t">Test it on 200 storms</button></div><div id="lv-r" aria-live="polite" style="margin-top:20px"></div></div></div>
    <p class="fine">God names follow the outer rim of the Piacenza liver, and several readings are disputed. Lucky and unlucky quarters follow Pliny the Elder.</p>`;
  const svg = D.$('#lv', el), C = [350, 300], P = (r, a) => `${(C[0] + r * Math.cos(a)).toFixed(1)} ${(C[1] + r * Math.sin(a)).toFixed(1)}`, A = i => -Math.PI / 2 + i * Math.PI / 8;
  const tone = ['#ffd98a', '#f0a765', '#c9693f', '#7d2c17'];
  svg.innerHTML = `<rect width="700" height="600" fill="#241a3a"/>${each(60, i => `<circle cx="${(i * 97) % 700}" cy="${(i * 61) % 600}" r="${1 + i % 3 * .5}" fill="#fff" fill-opacity=".5"/>`)}` +
    gods.map((g, i) => { const a = A(i), b = A(i + 1), m = (a + b) / 2, dark = i > 9; return `<g class="node" data-i="${i}" tabindex="0" role="button" aria-label="House ${i + 1}, ${g[0]}"><path d="M${P(148, a)}L${P(258, a)}A258 258 0 0 1 ${P(258, b)}L${P(148, b)}A148 148 0 0 0 ${P(148, a)}z" fill="${tone[i >> 2]}" stroke="#241a3a" stroke-width="4"/><text x="${C[0] + 236 * Math.cos(m)}" y="${C[1] + 236 * Math.sin(m) + 6}" font-size="19" font-weight="700" text-anchor="middle" style="fill:${dark ? '#fff' : '#3a1c10'}">${i + 1}</text><text transform="translate(${C[0] + 188 * Math.cos(m)} ${C[1] + 188 * Math.sin(m) + 6}) rotate(${(m * 180 / Math.PI + 90 + 360) % 360 > 90 && (m * 180 / Math.PI + 90 + 360) % 360 < 270 ? m * 180 / Math.PI - 90 : m * 180 / Math.PI + 90})" font-size="${g[0].length > 9 ? 13 : 18}" text-anchor="middle" style="fill:${dark ? '#fff' : '#3a1c10'}">${g[0].split(',')[0]}</text></g>`; }).join('') +
    `<circle cx="350" cy="300" r="140" fill="#3c2c58"/><path d="M262 330Q236 240 300 208q40-22 84 2 70 20 76 92 4 66-60 90-40 14-70-14-50 0-68-48z" fill="#b07d3e"/><path d="M262 330q18 48 68 48 30 28 70 14 64-24 60-90-10 60-66 66-46 0-62-22-40 10-70-16z" fill="#7d5522"/><path d="M330 214v170M276 262q60 30 178 10M282 330q70-20 170 10M392 214v170" stroke="#5e3d15" stroke-width="4" fill="none"/><path d="M352 262l22-34 18 38z" fill="#e2b46a"/><ellipse cx="304" cy="300" rx="20" ry="26" fill="#c9934e"/><text x="350" y="430" font-size="17" text-anchor="middle" style="fill:#fff">The bronze liver</text>
    ${[['North', 350, 32], ['East', 640, 306], ['South', 350, 588], ['West', 60, 306]].map(([t, x, y]) => `<text x="${x}" y="${y}" font-size="21" font-weight="700" text-anchor="middle" style="fill:#fff">${t}</text>`).join('')}<path id="lv-b" fill="#fff6c8" stroke="#f4b52e" stroke-width="3" stroke-linejoin="round" opacity="0"/><rect id="lv-f" width="700" height="600" fill="#fff" opacity="0" pointer-events="none"/>`;
  let stop = () => {};
  const show = (i, flash = true) => {
    const [n, t] = gods[i], [o, w] = omen(i), m = (A(i) + A(i + 1)) / 2, b = D.$('#lv-b', el), fl = D.$('#lv-f', el);
    D.$('#lv-s', el).textContent = `House ${i + 1}: ${n}. ${o}`; D.$('#lv-p', el).textContent = t; D.$('#lv-o', el).textContent = w;
    D.$$('[data-i]', svg).forEach((g, k) => g.style.opacity = k === i ? 1 : .78);
    const x = C[0] + 270 * Math.cos(m), y = C[1] + 270 * Math.sin(m), px = -Math.sin(m) * 16, py = Math.cos(m) * 16, q = (k, s) => `${x + (C[0] - x) * k + px * s} ${y + (C[1] - y) * k + py * s}`;
    b.setAttribute('d', `M${q(0, -.6)}L${q(.42, 1.1)}L${q(.36, .1)}L${q(.95, .2)}L${q(.5, -1.3)}L${q(.56, -.2)}L${q(.05, -1.7)}z`); stop();
    if (flash) stop = D.tween(900, k => { b.setAttribute('opacity', 1); fl.setAttribute('opacity', D.calm ? 0 : Math.max(0, .5 - k * 1.4)); }); else b.setAttribute('opacity', 1);
  };
  D.$$('[data-i]', svg).forEach((g, i) => press(g, () => show(i)));
  D.$('#lv-go', el).onclick = () => show(Math.random() * 16 | 0);
  D.$('#lv-t', el).onclick = () => {
    const n = [[0, 0], [0, 0]]; for (let i = 0; i < 200; i++) { const good = Math.random() < .5 ? 0 : 1; n[good][0]++; if (Math.random() < .5) n[good][1]++; }
    const [a, b] = n.map(([t, k]) => Math.round(k / t * 100));
    D.$('#lv-r', el).innerHTML = `<div class="race"><div><b>After lucky lightning, things went well</b><b>${a}%</b><span class="lane"><i style="width:${a}%;background:#e0a23a"></i></span></div><div><b>After unlucky lightning, things went well</b><b>${b}%</b><span class="lane"><i style="width:${b}%;background:#a34c2b"></i></span></div></div><p class="fine">A simulation in which lightning knows nothing about the future. Run it again and the small gap changes size and side. A priest who remembers only the hits would never notice.</p>`;
  };
  show(1, false);
};

/* ---------- The Republic: voting by centuries ---------- */
D.scenes.centuries = el => {
  const cls = [['Cavalry', 18, 'The richest men, voting first'], ['First class', 82, 'Full armour, plus the engineers'], ['Second class', 20, 'Good land'], ['Third class', 20, 'Some land'], ['Fourth class', 20, 'A little land'], ['Fifth class', 32, 'A garden plot, plus the musicians'], ['Without property', 1, 'Everyone else, in one group']];
  const vote = [0, 0, 1, 1, 1, 1, 1], colr = ['#a5281f', '#2f6f8f'];
  el.innerHTML = `<div class="split"><div class="pic">${svgOf('ce', 700, 560, 'One hundred and ninety-three voting groups')}</div><div><div id="ce-c" class="blocks"></div><div class="row" style="margin-top:14px"><button type="button" class="main" id="ce-go">Open the poll</button></div><div aria-live="polite" style="margin-top:16px"><p class="say" id="ce-s"></p><p id="ce-p"></p></div></div></div><p class="fine">The arrangement of the third century BC, simplified. It was reformed before 200 BC and stayed unequal. In a real election the groups of one class could disagree.</p>`;
  const svg = D.$('#ce', el), say = (a, b) => { D.$('#ce-s', el).textContent = a; D.$('#ce-p', el).textContent = b; }; let stop = () => {};
  const dots = []; let y = 40; cls.forEach(([, n], c) => { const per = 25, rows = Math.ceil(n / per); for (let i = 0; i < n; i++) dots.push([c, 178 + (i % per) * 20.5, y + (i / per | 0) * 26]); y += rows * 26 + 29; });
  const draw = (k, end) => { let a = [0, 0]; svg.innerHTML = '<rect width="700" height="560" fill="#f6e6cf"/>' + dots.map(([c, x, yy], i) => { const on = i < k; if (on) a[vote[c]]++; return `<rect x="${x - 8}" y="${yy - 10}" width="16" height="20" rx="3" fill="${on ? colr[vote[c]] : end ? '#e3cfae' : '#cdb48c'}"/>`; }).join('') +
    cls.map(([n], c) => { const d = dots.find(x => x[0] === c); return `<text x="160" y="${d[2] + 6}" font-size="19" font-weight="700" text-anchor="end" style="fill:#3a1c16">${n}</text>`; }).join('') + `<text x="20" y="540" font-size="22" font-weight="700" style="fill:${colr[0]}">Red: ${a[0]}</text><text x="150" y="540" font-size="22" font-weight="700" style="fill:${colr[1]}">Blue: ${a[1]}</text><text x="680" y="540" font-size="19" text-anchor="end" style="fill:#3a1c16">97 of 193 wins</text>`; return a; };
  const chips = () => { D.$('#ce-c', el).innerHTML = cls.map(([n, k, t], i) => `<button type="button" data-c="${i}" aria-label="${n} votes ${vote[i] ? 'blue' : 'red'}. Change"><i style="background:${colr[vote[i]]}"></i><span><b>${n}</b>, ${k} ${k > 1 ? 'votes' : 'vote'}. ${t}.</span></button>`).join(''); D.$$('[data-c]', el).forEach(b => b.onclick = () => { const i = +b.dataset.c; stop(); vote[i] ^= 1; chips(); D.$(`[data-c="${i}"]`, el).focus(); draw(0); say('Ready to vote', 'Select a class to change its mind, then open the poll.'); }); };
  D.$('#ce-go', el).onclick = () => {
    stop(); let end = dots.length; const a = [0, 0]; for (let i = 0; i < dots.length; i++) if (++a[vote[dots[i][0]]] === 97) { end = i + 1; break; }
    const last = dots[end - 1][0]; say('The groups are called in order of wealth', 'Each one files past and casts a single vote.');
    stop = D.tween(end * 24, k => draw(Math.round(end * k), k === 1), () => { const never = cls.slice(last + 1).map(c => c[0].toLowerCase()); say(`${a[0] >= 97 ? 'Red' : 'Blue'} wins after ${end} votes`, last < 2 ? 'The rich agreed, so the counting stopped. Nobody from the second class down was even called.' : never.length ? `The poll closed before anyone asked: ${never.join(', ')}.` : 'It took every group in the city. That almost never happened.'); });
  };
  chips(); draw(0); say('Ready to vote', 'Cavalry and first class favour red. Everybody else wants blue. Who wins?');
};

/* ---------- Hannibal: Cannae ---------- */
D.scenes.cannae = el => {
  const W = 1000, H = 640, rnd = D.rand(12), men = [];
  const steps = [['The lines meet', 'The Romans stack their infantry deep, to punch through the middle. Hannibal puts his weakest troops there, bulging forward, and his African veterans back on the wings.'], ['The centre gives way', 'The bulge flattens and then bends inwards. The Romans think they are winning, and crowd into the gap.'], ['The cavalry clears the sides', 'Hannibal’s heavy horse breaks the Roman cavalry by the river, rides round behind the army, and scatters the cavalry on the far wing.'], ['The Africans turn inwards', 'The veterans were never pushed back. They simply face left and right, and find themselves on both flanks of the Roman column.'], ['The bag is closed', 'The cavalry strikes from behind. Men in the middle cannot lift their arms. Livy counts about 48,000 Roman dead, and Polybius counts about 70,000.']];
  const put = (n, f) => { for (let i = 0; i < n; i++) men.push({...f(i), j: [(rnd() - .5) * 7, (rnd() - .5) * 7], late: rnd()}); };
  // Every group lists where a man stands at the start and at each of the five steps.
  put(440, i => { const u = (i % 40) / 39 * 2 - 1, v = (i / 40 | 0) / 10; return {c: 0, at: [[500 + u * 235, 205 - v * 95], [500 + u * 215, 290 - v * 100 + (1 - u * u) * 62], [500 + u * 185, 300 - v * 110 + (1 - u * u) * 84], [500 + u * 152, 304 - v * 120 + (1 - u * u) * 92], [500 + u * 128, 300 - v * 112 + (1 - u * u) * 84]]}; });
  put(40, i => { const x = 148 + (i % 8) * 13, y = 190 - (i / 8 | 0) * 14; return {c: 0, h: 1, gone: 1, at: [[x, y], [x, y + 60], [x - 40 - i * 3, y - 170], [x - 160, y - 330], [x - 160, y - 330]]}; });
  put(56, i => { const x = 772 + (i % 9) * 13, y = 190 - (i / 9 | 0) * 14; return {c: 0, h: 1, gone: 1, at: [[x, y], [x, y + 34], [x + 30 + i * 2, y - 130], [x + 200, y - 330], [x + 200, y - 330]]}; });
  put(210, i => { const u = (i % 42) / 41 * 2 - 1, v = (i / 42 | 0) * 11; return {c: 1, at: [[500 + u * 230, 330 + v - (1 - u * u) * 62], [500 + u * 226, 340 + v + (1 - u * u) * 42], [500 + u * 214, 330 + v + (1 - u * u) * 92], [500 + u * 180, 330 + v + (1 - u * u) * 100], [500 + u * 160, 322 + v + (1 - u * u) * 98]]}; });
  for (const s of [-1, 1]) put(84, i => { const a = i % 7, b = i / 7 | 0; return {c: 2, at: [[500 + s * (243 + a * 10), 352 + b * 11], [500 + s * (243 + a * 10), 344 + b * 11], [500 + s * (236 + a * 10), 300 + b * 13], [500 + s * (178 + a * 11), 216 + b * 15], [500 + s * (150 + a * 11), 200 + b * 15]]}; });
  put(72, i => { const x = 118 + (i % 6) * 13, y = 360 + (i / 6 | 0) * 13; return {c: 1, h: 1, at: [[x, y], [x, y - 66], [600 + (i % 18) * 12, 70 + (i / 18 | 0) * 14], [560 + (i % 18) * 12 - 160, 92 + (i / 18 | 0) * 14], [500 + ((i % 24) - 11.5) * 11, 148 + (i / 24 | 0) * 14]]}; });
  put(48, i => { const x = 818 + (i % 8) * 14, y = 372 + (i / 8 | 0) * 14; return {c: 3, h: 1, at: [[x, y], [x, y - 96], [x + 10, y - 200], [x + 90, y - 300], [x + 130, y - 330]]}; });
  el.innerHTML = `<div class="pic wide"><canvas id="cn" role="img" aria-label="A plan of the battle of Cannae"></canvas></div><div class="river-ui flat"><button class="main" type="button" id="cn-go">Play</button><input type="range" id="cn-t" min="0" max="100" value="0" aria-label="Time in the battle"><output id="cn-o"></output></div><div aria-live="polite"><p class="say" id="cn-s"></p><p id="cn-p" style="max-width:44em"></p></div>
    <div class="row" id="cn-b"></div><p class="fine">Red is Rome. Blue is Hannibal’s Gauls, Spaniards and heavy horse, purple his African infantry and gold the Numidian riders. One dot stands for one to two hundred men. Distances are not to scale, and the site is still debated.</p>`;
  const cv = D.$('#cn', el), t = D.$('#cn-t', el), colr = ['#b3261e', '#1d5e8c', '#6d3a7a', '#c98a1c']; let k = 0, on = false, then = 0, shown = -1;
  const paint = sheet(cv, W, H, g => {
    g.fillStyle = '#e9d9a8'; g.fillRect(0, 0, W, H); g.fillStyle = '#dcc88e'; for (let i = 0; i < 30; i++) g.fillRect((i * 173) % W, (i * 97) % H, 70, 5);
    g.strokeStyle = '#7fb5c6'; g.lineWidth = 46; g.lineCap = 'round'; g.beginPath(); g.moveTo(150, -20); g.bezierCurveTo(60, 160, 120, 330, 40, 660); g.stroke(); g.fillStyle = '#2b5a6b'; g.font = 'italic 20px "Alegreya Sans"'; g.save(); g.translate(74, 330); g.rotate(-1.5); g.fillText('River Aufidus', -50, 0); g.restore();
    const p = k * 4, i = Math.min(3, p | 0), f = p - i, e = f * f * (3 - 2 * f);
    for (const m of men) {
      const [a, b] = [m.at[i], m.at[i + 1]], x = a[0] + (b[0] - a[0]) * e + m.j[0], y = a[1] + (b[1] - a[1]) * e + m.j[1], dead = m.c === 0 && !m.gone && p > 3 && (p - 3) * .86 > m.late;
      g.globalAlpha = dead ? .3 : m.gone && p > 2.2 ? Math.max(0, 1 - (p - 2.2)) : 1; g.fillStyle = dead ? '#5b2a26' : colr[m.c]; g.beginPath(); m.h ? g.ellipse(x, y, 6, 4, 0, 0, 7) : g.arc(x, y, dead ? 3 : 4.3, 0, 7); g.fill();
    }
    g.globalAlpha = 1; g.fillStyle = '#3a1c16'; g.font = '700 22px "Alegreya Sans"'; g.textAlign = 'center'; g.fillText('Rome', 500, 42); g.fillText('Carthage', 500, 590); g.textAlign = 'left';
  });
  const tell = () => { const i = Math.min(4, Math.round(k * 4)); if (i !== shown) { shown = i; D.$('#cn-s', el).textContent = steps[i][0]; D.$('#cn-p', el).textContent = steps[i][1]; D.$('#cn-o', el).textContent = `${i + 1} of 5`; D.$$('#cn-b button', el).forEach((b, j) => b.setAttribute('aria-pressed', j === i)); } t.value = k * 100; paint(); };
  const play = v => { on = v; D.$('#cn-go', el).textContent = v ? 'Pause' : 'Play'; };
  D.$('#cn-b', el).innerHTML = steps.map((s, i) => `<button type="button" data-k="${i}">${i + 1}. ${s[0]}</button>`).join('');
  D.$$('#cn-b button', el).forEach((b, i) => b.onclick = () => { play(false); const from = k; D.tween(900, x => { k = from + (i / 4 - from) * x; tell(); }); });
  D.$('#cn-go', el).onclick = () => { if (k >= 1) k = 0; play(!on); }; t.oninput = () => { play(false); k = t.value / 100; tell(); };
  D.loop(cv, now => { if (on) { k = Math.min(1, k + Math.min(60, now - then) / 22000); tell(); if (k >= 1) play(false); } then = now; });
  tell();
};

/* ---------- Stoic Rome: the pocket abacus ---------- */
const roman = n => { const f = (n, s = '') => { for (const [v, t] of [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]) while (n >= v) { s += t; n -= v; } return s; }; return n >= 4000 ? `<span style="text-decoration:overline">${f(n / 1000 | 0)}</span>${f(n % 1000)}` : f(n); };
D.scenes.abacus = el => {
  const jobs = [[225, 'A legionary under Caesar earned 225 denarii a year. Set that number.'], [450, 'Now pay two of them. Do not clear the beads. Add another 225.'], [44, 'Set the year in which Caesar was killed, counted back from ours.'], [1944, 'Set the year in which Durant published this volume.']];
  let v = [0, 0, 0, 0], job = 0;
  el.innerHTML = `<div class="split"><div class="pic">${svgOf('ab', 560, 520, 'A Roman pocket abacus with four columns')}</div><div><p class="dim" style="margin:0">On the beads</p><p id="ab-n" style="font:800 clamp(40px,5vw,62px)/1.05 var(--display);margin:0;overflow-wrap:anywhere" aria-live="polite"></p><p id="ab-a" style="font-size:22px;margin:4px 0 20px"></p><p class="say" id="ab-s" aria-live="polite"></p><p id="ab-p"></p><div class="row"><button type="button" class="main" id="ab-next" hidden>Next task</button><button type="button" id="ab-clear">Clear the beads</button></div></div></div>
    <p class="fine">Each bead in a long slot counts one. The single bead above it counts five. Numbers from four thousand up carry a bar that multiplies by a thousand. The real pocket abacus had columns up to millions, and extra slots for fractions of an ounce.</p>`;
  const svg = D.$('#ab', el), X = c => 86 + c * 129;
  svg.innerHTML = `<rect width="560" height="520" rx="8" fill="#6b4a18"/><rect x="12" y="12" width="536" height="496" rx="10" fill="#c99a45"/><path d="M12 22a10 10 0 0 1 10-10h516a10 10 0 0 1 10 10v8H12z" fill="#e6bf72"/>${each(4, c => `<rect x="${X(c) - 13}" y="36" width="26" height="126" rx="13" fill="#3a270c"/><rect x="${X(c) - 13}" y="222" width="26" height="270" rx="13" fill="#3a270c"/><text x="${X(c)}" y="206" font-size="34" font-weight="700" text-anchor="middle" style="fill:#3a270c;font-family:var(--display)">${'MCXI'[c]}</text>`)}<g id="ab-b"></g>`;
  const beads = []; for (let c = 0; c < 4; c++) for (let k = -1; k < 4; k++) beads.push([c, k]);
  D.$('#ab-b', el).innerHTML = beads.map(([c, k], i) => `<g class="node" data-b="${i}" tabindex="0" role="button" style="transition:transform .28s cubic-bezier(.3,1.3,.5,1)"><circle r="31" fill="#fff" fill-opacity="0"/><circle r="28" fill="#8c2f1e"/><circle r="28" cx="-3" cy="-3" fill="#c65a3a"/><circle r="9" cx="-11" cy="-12" fill="#ffd9b8" fill-opacity=".8"/></g>`).join('');
  const gs = D.$$('[data-b]', el), names = ['thousands', 'hundreds', 'tens', 'ones'], num = () => v.reduce((a, d) => a * 10 + d, 0);
  const draw = () => {
    beads.forEach(([c, k], i) => { const d = v[c], n = d % 5, on = k < 0 ? d > 4 : k < n, y = k < 0 ? (on ? 134 : 64) : (on ? 250 : 292) + k * 57; gs[i].style.transform = `translate(${X(c)}px,${y}px)`; gs[i].setAttribute('aria-pressed', on); gs[i].setAttribute('aria-label', `${names[c]}, ${k < 0 ? 'five' : 'bead ' + (k + 1)}`); });
    const n = num(); D.$('#ab-n', el).innerHTML = n ? roman(n) : 'Nothing'; D.$('#ab-a', el).textContent = n ? n.toLocaleString('en') : 'Rome had a word for nothing, nulla, and no numeral for it.';
    const ok = n === jobs[job][0]; D.$('#ab-s', el).textContent = ok ? 'Correct.' : jobs[job][1]; D.$('#ab-p', el).textContent = ok ? ['Three digits, and seven letters to write them.', 'Two fives make ten, so you had to carry. You did it without thinking about the letters at all.', 'XLIV. Taking one from the five was optional in Rome, and many stones say XXXXIIII.', 'Six letters for the four digits we write. The beads did not care either way.'][job] : 'Tap a bead to slide it. Beads count when they touch the bar in the middle.'; D.$('#ab-next', el).hidden = !ok;
  };
  beads.forEach(([c, k], i) => press(gs[i], () => { const d = v[c], n = d % 5, up = d > 4 ? 5 : 0; v[c] = k < 0 ? n + 5 - up : up + (k < n ? k : k + 1); draw(); }));
  D.$('#ab-clear', el).onclick = () => { v = [0, 0, 0, 0]; draw(); };
  D.$('#ab-next', el).onclick = () => { job = (job + 1) % jobs.length; if (job !== 1) v = [0, 0, 0, 0]; draw(); };
  draw();
};
