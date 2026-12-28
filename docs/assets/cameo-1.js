'use strict';
// Book 10 scenes: the map, and chapters 1 to 4.
const ink10 = Object.fromEntries(BOOK.chapters.map(c => [c.id, c.field]));
// The potter's tools come from the opening journey: pc is one piece of white relief, lo is thin clay that lets the ground shine through.
const {pc, lo, sh, ln, at, flip, ci, re, door, fig, beads, swag, laurel, man, lady, child, bust, tree, cypress, cloud, house, candle, book, dish, balloon, WHITE, INK, SHADE, GOLD, CLAY} = D.jasper, oval = D.jasper.el;
const BRICK = '#c8674a', LEAF = '#8fb58a', SKY = '#8fb9de', ROSE = '#d98a9c', NIGHT = '#1c2747', BROWN = '#8a5f45', DARK = '#6a4a3c';
const svgOf = (id, w, h, label, extra = '') => `<svg id="${id}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" style="display:block;width:100%" ${extra}></svg>`;
const each = (n, g) => Array.from({length: n}, (_, i) => g(i)).join('');
// The usual layout: a picture on the left, controls and an explanation on the right, a note below.
const lay = (el, pic, side, note, wide = '') => { el.innerHTML = `<div class="split"><div class="pic ${wide}">${pic}</div><div>${side}</div></div><p class="fine">${note}</p>`; };
const talk = id => `<div aria-live="polite" style="margin-top:16px"><p class="say" id="${id}-s"></p><p id="${id}-p"></p></div>`;
const tell = (id, a, b = '') => { D.$(`#${id}-s`).textContent = a; D.$(`#${id}-p`).textContent = b; };
const word = (x, y, t, s = 18, c = WHITE, a = 'middle', w = 700) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="${w}" text-anchor="${a}" style="fill:${c}">${t}</text>`;
// Words with a dark edge, for names on a busy picture.
const edged = (x, y, t, s = 17, a = 'middle', c = WHITE, e = '#14233c') => `<text x="${x}" y="${y}" font-size="${s}" font-weight="700" text-anchor="${a}" style="fill:${c};paint-order:stroke;stroke:${e};stroke-width:4px;stroke-linejoin:round">${t}</text>`;
const press = (g, go) => { g.onclick = go; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }; };
const btn = (id, t, main = '') => `<button type="button" id="${id}"${main ? ' class="main"' : ''}>${t}</button>`;
// A sharp canvas that follows the size of its box. draw(ctx) works in w by h units.
const sheet = (cv, w, h, draw) => {
  let was = 0; const g = cv.getContext('2d'); cv.style.cssText += `;display:block;width:100%;aspect-ratio:${w}/${h}`;
  const paint = () => { const k = cv.width / w; g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, w, h); draw(g); };
  new ResizeObserver(() => { const c = Math.round(cv.clientWidth * Math.min(2, devicePixelRatio || 1)); if (c && c !== was) { was = cv.width = c; cv.height = Math.round(c * h / w); paint(); } }).observe(cv);
  return paint;
};
// Where a pointer is, in the units of an svg or of a canvas that is w by h.
const spot = (e, el, w, h) => { const b = el.getBoundingClientRect(); return [(e.clientX - b.left) * w / b.width, (e.clientY - b.top) * h / b.height]; };
// On a phone a wide picture scrolls sideways. This keeps the action in view while it plays.
const follow = (pic, k) => { const p = pic.closest('.pic'), go = () => p.scrollLeft = (p.scrollWidth - p.clientWidth) * D.clamp(k, 0, 1); if (p) p.clientWidth ? go() : requestAnimationFrame(go); };
const slider = (id, text, min, max, val, step = 1) => `<label class="rng" style="margin-top:12px"><span>${text}</span><small id="${id}-o"></small><input id="${id}" type="range" min="${min}" max="${max}" value="${val}" step="${step}"></label>`;
// After a button is switched off the keyboard would lose its place. This gives it somewhere to go.
const keep = b => { if (document.activeElement === document.body) b?.focus(); };
// A tablet of coloured stoneware with a row of beads along the edge.
const clay = (w, h, c, o = .1) => `<path d="M0 0H${w}V${h}H0z" fill="${c}"/><path d="M0 0H${w}V${h * .5}Q${w * .5} ${h * .3} 0 ${h * .62}z" fill="#fff" fill-opacity="${o}"/>`;
const rim = (w, h) => `<path d="${re(7, 7, w - 14, h - 14)}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"/>${beads(re(15, 15, w - 30, h - 30), 5, WHITE, 12)}`;
// A pressable thing inside a picture.
const hot = (attr, label, g, extra = '') => `<g ${attr} tabindex="0" role="button" aria-label="${label}" style="cursor:pointer" ${extra}>${g}</g>`;
// Redraws a picture and gives the keyboard its place back. key is a data attribute, without "data-".
const again = (svg, key, html) => { const f = svg.contains(document.activeElement) ? document.activeElement.getAttribute('data-' + key) : null; svg.innerHTML = html; if (f !== null) D.$(`[data-${key}="${f}"]`, svg)?.focus(); };
const num = n => Math.round(n).toLocaleString('en-GB');

/* ---------- Map ---------- */
D.scenes.atlas = el => {
  const civ = [
    ['wanderer', 'Geneva', 'geneva', 1712, 1728], ['wanderer', 'Dijon', 'dijon', 1749, 1756], ['emile', 'Montmorency', 'montmorency', 1756, 1762], ['outcast', 'Wootton', 'wootton', 1766, 1767], ['outcast', 'Ermenonville', 'ermenonville', 1777, 1789], ['war', 'Leuthen', 'leuthen', 1756, 1763], ['deluge', 'Versailles', 'versailles', 1745, 1774],
    ['italy', 'Venice', 'venice', 1725, 1770], ['italy', 'Milan', 'milan', 1761, 1786], ['iberia', 'Lisbon', 'lisbon', 1750, 1777], ['iberia', 'Madrid', 'madrid', 1759, 1789], ['joseph', 'Vienna', 'vienna', 1765, 1789], ['haydn', 'Eszterháza', 'eszterhaza', 1761, 1789], ['mozart', 'Salzburg', 'salzburg', 1756, 1781], ['mozart', 'Prague', 'prague', 1786, 1789],
    ['islam', 'Istanbul', 'constantinople', 1718, 1754], ['catherine', 'St Petersburg', 'petersburg', 1762, 1789], ['catherine', 'Kherson', 'kherson', 1778, 1789], ['poland', 'Warsaw', 'warsaw', 1764, 1789], ['poland', 'Medzhybizh', 'medzhybizh', 1740, 1760], ['lessing', 'Berlin', 'berlin', 1743, 1786], ['lessing', 'Wolfenbüttel', 'wolfenbuttel', 1770, 1781], ['kant', 'Königsberg', 'konigsberg', 1755, 1789],
    ['goethe', 'Frankfurt', 'frankfurt', 1749, 1775], ['goethe', 'Weimar', 'weimar', 1775, 1789], ['steam', 'Glasgow', 'glasgow', 1757, 1774], ['steam', 'Cromford', 'cromford', 1771, 1789], ['steam', 'Birmingham', 'birmingham', 1774, 1789], ['america', 'London', 'london', 1760, 1783], ['johnson', 'Lichfield', 'lichfield', 1712, 1737], ['wedgwood', 'Etruria', 'etruria', 1769, 1789],
    ['smith', 'Edinburgh', 'edinburgh', 1751, 1789], ['smith', 'Siccar Point', 'siccar', 1788, 1789], ['glory', 'Annonay', 'annonay', 1782, 1784], ['bastille', 'Paris', 'paris', 1787, 1789], ['beyond', 'Bath', 'bath', 1779, 1782],
  ];
  const trips = [
    [1728, 'geneva', 'chambery', 'Rousseau finds the town gate shut, and walks away'], [1742, 'chambery', 'paris', 'He takes his number music to Paris'], [1743, 'dessau', 'berlin', 'Mendelssohn walks to Berlin'], [1744, 'zerbst', 'moscow', 'Sophie of Anhalt-Zerbst goes to Russia to be married'], [1757, 'rossbach', 'leuthen', 'Frederick marches from one victory to the next'],
    [1759, 'naples', 'madrid', 'Charles III leaves Naples for Spain'], [1762, 'salzburg', 'vienna', 'The Mozart children play for the empress'], [1762, 'montmorency', 'motiers', 'Rousseau flees by night'], [1763, 'salzburg', 'paris', 'The Mozarts set out on the great journey'], [1766, 'paris', 'london', 'Hume takes Rousseau to England'],
    [1770, 'vienna', 'versailles', 'Marie Antoinette leaves home at fourteen'], [1770, 'milan', 'rome', 'Mozart hears the Miserere, and writes it down'], [1773, 'paris', 'petersburg', 'Diderot visits Catherine'], [1774, 'glasgow', 'birmingham', 'Watt packs up his engine'], [1775, 'frankfurt', 'weimar', 'Goethe is invited for a few weeks'],
    [1778, 'ferney', 'paris', 'Voltaire goes home to be crowned, and to die'], [1782, 'rome', 'vienna', 'The pope tries to change Joseph’s mind'], [1783, 'vienna', 'paris', 'The chess player goes on tour'], [1786, 'weimar', 'rome', 'Goethe slips away to Italy'], [1787, 'petersburg', 'crimea', 'Catherine travels to see her new lands'], [1788, 'edinburgh', 'siccar', 'Hutton rows along the coast'],
  ];
  const off = {geneva: [14, 6], dijon: [14, 0], montmorency: [-14, -4, 'end'], wootton: [14, 16], ermenonville: [14, -10], leuthen: [14, 8], versailles: [-14, 12, 'end'], venice: [14, 4], milan: [-14, 4, 'end'], lisbon: [14, 6], madrid: [14, 6], vienna: [-14, 4, 'end'], eszterhaza: [14, 12], salzburg: [-14, 12, 'end'], prague: [14, -4], constantinople: [-14, 4, 'end'], petersburg: [14, 6], kherson: [14, 6], warsaw: [14, 6], medzhybizh: [14, 6], berlin: [14, -4], wolfenbuttel: [-14, -4, 'end'], konigsberg: [14, 4], frankfurt: [-14, 4, 'end'], weimar: [14, 10], glasgow: [-14, 6, 'end'], cromford: [14, 0], birmingham: [14, 26], london: [14, 6], lichfield: [-14, 10, 'end'], etruria: [-14, -4, 'end'], edinburgh: [-8, -14, 'end'], siccar: [14, 0], annonay: [-14, 4, 'end'], paris: [14, 10], bath: [-14, 10, 'end']};
  D.atlas(el, {P: MAP.pts, civ, trips, off, colors: ink10, min: 1712, max: 1789, start: 1765, box: [60, 20, 1080, 640], land: 'land-10.svg', look: .36, label: 'Map of Europe from Edinburgh and Lisbon to Moscow and the Black Sea', bend: () => .16, fade: 6, gap: 5, grow: 4, say: 'Important now', none: 'Louis XIV is an old man, and Rousseau has just been born.',
    note: 'Spans are approximate and show when each place matters most in this book. Lines join the first and last place of a journey, not the road itself. Bengal, Boston, Philadelphia, Delhi and the missions of Paraguay lie beyond the edge of this map. London and Paris each stand for many people at once.'});
  D.$('#map-y', el).step = 1;
};

/* ---------- Rousseau: music in numbers ---------- */
D.scenes.notation = el => {
  const W = 760, H = 460, STEP = [0, 2, 4, 5, 7, 9, 11], KEYS = {c: ['C', 0, 0], e: ['F', 5, 3], a: ['A', 9, 5]}, AIR = [1, 1, 1, 2, 3, 0, 2, 0, 1, 3, 2, 2, 1];
  lay(el, svgOf('no', W, H, 'A line of numbers, and the same tune on five lines', 'data-own-sound'), `<p style="margin-top:0">Touch the numbers. Nought is a rest.</p><div class="row" data-own-sound>${[1, 2, 3, 4, 5, 6, 7, 0].map(n => `<button type="button" data-non="${n}" aria-label="${n ? 'Note ' + n : 'Rest'}">${n}</button>`).join('')}</div>
    <div class="row" data-own-sound style="margin-top:12px">${btn('no-go', 'Play it', 1)}${btn('no-b', 'Take one back')}${btn('no-air', 'Show me a tune')}</div><p style="margin:14px 0 8px"><b>Where is home?</b></p><div class="row" data-own-sound>${D.chips(Object.entries(KEYS).map(([k, v]) => [k, 'On ' + v[0]]), 'noh')}</div>${talk('no')}`,
  'Rousseau read his plan to the Academy of Sciences in Paris on 22 August 1742. The members praised it, and found out that a monk named Souhaitty had written tunes in numbers before. Rameau saw at once what was wrong. A player reads a curve at a glance, and has to spell out a row of figures. In the nineteenth century French teachers took the numbers up again, and in China many millions of people still sing from them. The tune is “Au clair de la lune”.');
  const svg = D.$('#no', el); let tune = [1, 2, 3, 1], home = 'c', beat = -1, timer = 0;
  const draw = () => {
    const n = Math.max(8, tune.length), w = Math.min(76, 660 / n), X = i => 50 + (760 - 100 - w * n) / 2 + w * (i + .5), base = KEYS[home][2], Y = d => 378 - (base + d - 1) * 10;
    svg.innerHTML = clay(W, H, CLAY.sage) + word(38, 58, 'Rousseau’s way', 18, WHITE, 'start') + pc(re(36, 76, W - 72, 116), '#f1ede2') + each(n, i => (i === beat ? `<path d="${re(X(i) - w / 2 + 3, 82, w - 6, 104)}" fill="${GOLD}"/>` : '') + (i < tune.length ? `<text x="${X(i)}" y="156" font-size="${Math.min(64, w * 1.05)}" text-anchor="middle" style="font-family:var(--display);fill:${INK}">${tune[i]}</text>` : word(X(i), 146, '·', 30, SHADE)))
      + word(38, 236, 'The old way, in the key of ' + KEYS[home][0], 18, WHITE, 'start') + pc(re(36, 252, W - 72, 170), '#f1ede2') + each(5, i => ln(`M54 ${318 + i * 20}H706`, 1.6, INK)) + word(58, 312, KEYS[home][0], 19, INK, 'start')
      + tune.map((d, i) => { if (!d) return `<path d="${re(X(i) - 8, 348, 16, 9)}" fill="${i === beat ? BRICK : INK}"/>`; const y = Y(d), c = i === beat ? BRICK : INK; return (y >= 415 || base + d - 1 === -2 ? '' : y <= 298 ? ln(`M${X(i) - 18} 298h36`, 1.6, INK) : y >= 377 && base + d - 1 === 0 ? ln(`M${X(i) - 18} 418h36`, 1.6, 'none') : '') + `<ellipse cx="${X(i)}" cy="${y}" rx="11" ry="8.4" transform="rotate(-18 ${X(i)} ${y})" fill="${c}"/><path d="M${X(i) + (y > 350 ? 10 : -10)} ${y}V${y + (y > 350 ? -54 : 54)}" stroke="${c}" stroke-width="2.6"/>`; }).join('') + rim(W, H);
    svg.setAttribute('aria-label', `The tune in numbers: ${tune.length ? tune.join(' ') : 'empty'}. Home is ${KEYS[home][0]}.`);
  };
  const sound = d => d && D.pluck(.6674 * 2 ** ((STEP[d - 1] + KEYS[home][1]) / 12), .8);
  const halt = () => { clearTimeout(timer); beat = -1; D.$('#no-go', el).textContent = 'Play it'; };
  const go = () => { if (beat >= 0) { halt(); return draw(); } if (!tune.length) return tell('no', 'There is nothing to play yet.', 'Touch a number.'); D.$('#no-go', el).textContent = 'Stop'; const step = i => { if (i >= tune.length) { halt(); return draw(); } beat = i; draw(); sound(tune[i]); timer = setTimeout(() => step(i + 1), 430); }; step(0); };
  D.$$('[data-non]', el).forEach(b => b.onclick = () => { if (beat >= 0) halt(); if (tune.length >= 14) return tell('no', 'The line is full.', 'Fourteen notes are enough for a street song. Play it, or take one back.'); tune.push(+b.dataset.non); sound(+b.dataset.non); draw(); tell('no', tune.length + (tune.length === 1 ? ' note.' : ' notes.'), 'A printer needs no special type for this. Any shop that can print a bill can print a song.'); });
  D.$('#no-b', el).onclick = () => { halt(); tune.pop(); draw(); }; D.$('#no-air', el).onclick = () => { halt(); tune = [...AIR]; draw(); tell('no', 'You can probably hum it already.', 'It was sung in Paris in these years. Play it, and then move home.'); go(); }; D.$('#no-go', el).onclick = go;
  tell('no', 'One is home.', 'Add a few notes, and play them. Then move home to another note, and look at what changes on the page, and what does not.');
  D.choose(el, '[data-noh]', v => { const first = home === v; home = v; halt(); draw(); if (!first) { tell('no', 'The numbers have not moved.', 'On the five lines every note has gone to another place. In numbers the tune looks the same from every home, because it is the same. That was Rousseau’s point.'); go(); } }, 'c');
};

/* ---------- Rousseau: the question from Dijon ---------- */
D.scenes.dijon = el => {
  const W = 760, H = 470, IT = [
    ['Printing', 'We shall never be rid of the foolish things that it keeps alive.', 'Without it a prince could burn a book. Now he would have to burn a thousand.'], ['The theatre', 'People cry over made-up sorrows, and feel that they have done their duty to real ones.', 'It teaches more manners than a sermon, and nobody falls asleep.'], ['Medicine', 'We have invented a life that makes us ill, and then the doctors.', 'Doctors pour drugs of which they know little into bodies of which they know less. But get inoculated.'],
    ['The plough', 'Iron and corn civilized people, and ruined mankind.', 'I have tried hunger, in a book. I recommend dinner.'], ['A fence', 'The first who said “this is mine” founded all our troubles.', 'So a man who sows a field may not keep the harvest? That is a beggar’s philosophy.'], ['Clocks', 'I sold my watch, and thanked Heaven that I need never know the time again.', 'I run a watch factory at Ferney. It feeds many families, Catholic and Protestant.'], ['Lace and sugar', 'One man’s ruffles would feed ten children.', 'And the lacemaker? Take away his ruffles, and she starves.'], ['Philosophy', 'He argues that he need not feel, and goes back to sleep while someone is murdered under his window.', 'It has put out more fires than any holy water.']];
  lay(el, svgOf('dj', W, H, 'A balance with two pans, marked better and worse'), `<p class="say" id="dj-n" style="margin-top:0"></p><div class="row">${btn('dj-y', 'It made us better', 1)}${btn('dj-w', 'It made us worse')}</div>${talk('dj')}<div class="row" style="margin-top:8px">${btn('dj-r', 'Start again')}</div>`,
  'The two voices are our own short versions of what the two men wrote in many places. They are not quotations. The Academy of Dijon gave Rousseau its medal in 1750. The questions about the fence and the plough come from his second essay, of 1755. Voltaire thanked him for it, and said that one felt like going down on all fours, but that after sixty years he had lost the habit.');
  const svg = D.$('#dj', el); let side = [], tilt = 0, stop = () => {};
  const draw = () => {
    const L = side.filter(x => x === 1).length, a = tilt * Math.PI / 180, arm = 218, cx = 380, cy = 120, ends = [-1, 1].map(s => [cx + s * Math.cos(a) * arm, cy + s * Math.sin(a) * arm]);
    const pile = (s, [x, y]) => side.map((v, i) => [v, i]).filter(q => q[0] === s).map(([, i], k) => { const col = k % 2, row = Math.floor(k / 2); return pc(re(x - 88 + col * 90, y + 170 - row * 31, 86, 28), ['#f8f5ee', '#e8dcc0'][(k + row) % 2]) + word(x - 45 + col * 90, y + 190 - row * 31, IT[i][0], 14, INK); }).join('');
    svg.innerHTML = clay(W, H, CLAY.lilac) + bust(74, 440, .56, 'fur') + bust(686, 440, .56, 'bald', {left: 1}) + pc('M364 440L372 120H388L396 440z') + pc('M300 440H460V424H300z') + `<g transform="rotate(${tilt.toFixed(2)} 380 120)">${pc('M156 112Q380 96 604 112V126Q380 116 156 126z')}${pc(ci(380, 116, 13), GOLD)}</g>`
      + ends.map(([x, y], i) => ln(`M${x} ${y}L${x - 96} ${y + 200}M${x} ${y}L${x + 96} ${y + 200}`, 1.8, WHITE) + pc(`M${x - 104} ${y + 200}H${x + 104}Q${x + 74} ${y + 232} ${x} ${y + 232}T${x - 104} ${y + 200}z`, GOLD) + pile(i ? 2 : 1, [x, y]) + word(x, y + 222, i ? 'Worse' : 'Better', 17, INK)).join('') + edged(40, 312, 'Rousseau', 17, 'start') + edged(720, 312, 'Voltaire', 17, 'end') + rim(W, H);
    svg.setAttribute('aria-label', `A balance. ${L} things are in the pan marked better, and ${side.length - L} in the pan marked worse.`);
  };
  const show = () => { const n = side.length, end = n === IT.length; D.$('#dj-n', el).textContent = end ? 'All eight have been weighed.' : `${n + 1} of 8. ${IT[n][0]}`; D.$('#dj-y', el).disabled = D.$('#dj-w', el).disabled = end; };
  const put = v => {
    const i = side.length; side.push(v); const bad = side.filter(x => x === 2).length, good = side.length - bad, from = tilt, to = (bad - good) * 2.3;
    tell('dj', `Rousseau: “${IT[i][1]}”`, `Voltaire: “${IT[i][2]}”`); show(); stop(); stop = D.tween(700, k => { tilt = D.lerp(from, to, 1 - (1 - k) ** 3); draw(); }, () => {
      if (side.length === IT.length) { D.$('#dj-p', el).textContent += ' ' + (bad > 5 ? 'You have joined Rousseau in the woods. He will not be glad of the company.' : good > 5 ? 'You belong at Voltaire’s table. Bring something witty.' : 'You have put some on each side. That was not allowed in Dijon, where the answer had to be yes or no. It may be the best one.'); keep(D.$('#dj-r', el)); } });
  };
  D.$('#dj-y', el).onclick = () => put(1); D.$('#dj-w', el).onclick = () => put(2); const reset = () => { stop(); side = []; tilt = 0; draw(); show(); tell('dj', 'Two old enemies are waiting.', 'Decide, and each of them will tell you what he thinks.'); }; D.$('#dj-r', el).onclick = reset; reset();
};

/* ---------- War: the oblique order ---------- */
D.scenes.oblique = el => {
  const W = 800, H = 500, N = 8, PLAN = {even: ['Spread them along the line', [1, 1, 1, 1, 1, 1, 1, 1]], wing: ['Nearly all on one wing', [0, 0, 0, .4, .8, 1.4, 2.4, 3]], both: ['Half on each wing', [2.2, 1.3, .5, 0, 0, .5, 1.3, 2.2]]};
  lay(el, svgOf('ob', W, H, 'Two lines of soldiers face each other in the snow'), `<div class="row">${D.chips(Object.entries(PLAN).map(([k, v]) => [k, v[0]]), 'obp')}</div><p style="margin:14px 0 8px"><b>How do you get there?</b></p><div class="row">${D.chips([['open', 'Straight across the field'], ['hid', 'Behind the low hills']], 'obh')}</div><div class="row" style="margin-top:14px">${btn('ob-go', 'March', 1)}${btn('ob-r', 'Line up again')}</div>${talk('ob')}`,
  'A small model with eight stretches of line. A block stands for about four thousand men. Where one side has clearly more, the other gives way, and the next stretch is then hit from the front and from the side. At Leuthen, on 5 December 1757, Frederick had about 36,000 men, and the Austrians about 65,000. The hills hid his march, and the Austrian commander had just moved his reserves to the wrong end. Some twenty-eight thousand men were killed, hurt or taken in one short winter day.', 'wide');
  const svg = D.$('#ob', el); let plan = 'even', way = 'open', aus = Array(N).fill(2), broke = [], beat = [], t = 0, stop = () => {}, busy = false;
  const X = i => 112 + i * 82;
  const block = (x, y, c, s = 1, fall = 0) => at(x, y, s, `<g opacity="${1 - fall * .7}" transform="rotate(${fall * 76})">${pc(re(-15, -9, 30, 18), c, 1.2)}${ln('M-9-9v-8M-3-9v-8M3-9v-8M9-9v-8', 1.8, c)}</g>`);
  const draw = () => {
    const p = PLAN[plan][1], go = D.clamp(t / .5, 0, 1), hit = D.clamp((t - .5) / .5, 0, 1);
    svg.innerHTML = clay(W, H, CLAY.navy) + lo('M16 130Q210 104 400 130T784 118V484H16z', .16, 0) + each(30, i => `<circle cx="${30 + (i * 173) % 740}" cy="${150 + (i * 97) % 320}" r="2.2" fill="#fff" fill-opacity=".5"/>`) + at(640, 112, .5, lo(re(-60, -60, 120, 60), .6) + lo('M-20-60V-150H20V-60zM-26-150H26L0-200z', .7)) + edged(640, 134, 'Leuthen', 16)
      + lo('M230 420Q300 340 380 384 470 320 560 376 640 340 720 420z', way === 'hid' ? .5 : .24) + edged(470, 424, 'Low hills', 15)
      + aus.map((n, i) => each(Math.round(n), k => { const b = broke.indexOf(i), f = b >= 0 ? D.clamp(hit * (broke.length + .6) - b * .9, 0, 1) : 0; return block(X(i) + ((k % 2) * 34 - 17), 178 - Math.floor(k / 2) * 30, WHITE, .95, f); })).join('')
      + p.map((n, i) => each(Math.round(n * 1.15), k => { const from = 396 + Math.floor(k / 2) * 28, to = 236 + Math.floor(k / 2) * 28, bend = way === 'hid' ? Math.sin(go * Math.PI) * 26 : 0, roll = plan === 'wing' && beat.length ? hit * Math.min(5, broke.length) * -44 : 0, lost = beat.includes(i) ? hit : 0; return block(X(i) + ((k % 2) * 34 - 17) + roll, D.lerp(from, to, go) + bend, SKY, .95, lost); })).join('')
      + edged(54, 66, 'Austrians: ' + num(aus.reduce((a, b) => a + b) * 4060), 17, 'start') + edged(54, 466, 'Prussians: 36,000', 17, 'start') + rim(W, H);
  };
  const fight = () => {
    const p = PLAN[plan][1].map(x => x * 1.05), seen = way === 'open'; aus = Array(N).fill(2);
    if (seen && plan === 'wing') aus = [1, 1, 1, 1, 2, 3, 3.5, 3.5]; if (seen && plan === 'both') aus = [3, 2.5, 1.5, 1, 1, 1.5, 2.5, 3];
    broke = []; beat = [];
    const roll = (order, f) => { for (const i of order) { const d = aus[i]; if (f > d * .92) { broke.push(i); f = f - d * .16 + p[i] * .5; } else break; } };
    if (plan === 'wing') roll([7, 6, 5, 4, 3, 2, 1, 0], p[7]); if (plan === 'both') { roll([0, 1, 2], p[0] * .9); roll([7, 6, 5], p[7] * .9); }
    if (!broke.length) beat = p.map((v, i) => v > 0 ? i : -1).filter(i => i >= 0);
  };
  const say = () => {
    const n = broke.length;
    if (plan === 'even') tell('ob', 'You are too thin everywhere.', 'Along the whole line one of your men meets two of theirs. Courage does not change that sum. Frederick had learned it at Kolin in June.');
    else if (plan === 'both') tell('ob', way === 'open' ? 'They saw both fists coming.' : 'Two half blows.', way === 'open' ? 'The Austrians moved men to both ends, and you had not enough at either.' : 'You reached them unseen, and at each end you had only a small advantage. Neither attack had the strength to go on.');
    else if (way === 'open') tell('ob', 'They watched you do it.', 'It is only four miles, and the snow is flat. They saw your columns turn, and marched along with you. At the point where you wanted to be strong they were ready.');
    else tell('ob', `${n === 8 ? 'The whole line' : n + ' of 8 stretches'} rolled up.`, 'In the place where it counts you had three men for two, and nobody had warned them. Each broken stretch opens the side of the next one. That night the soldiers in the snow began to sing a hymn, “Now thank we all our God”, and twenty-five thousand voices joined in. So the story goes.');
  };
  const reset = () => { stop(); busy = false; t = 0; aus = Array(N).fill(2); broke = []; beat = []; draw(); D.$('#ob-go', el).disabled = false; tell('ob', 'They have nearly two men for each of yours.', 'You cannot be strong everywhere. Where will you be weak on purpose?'); follow(svg, .6); };
  D.$('#ob-go', el).onclick = () => { stop(); fight(); D.$('#ob-go', el).disabled = true; stop = D.tween(3200, k => { t = k; draw(); }, () => { t = 1; draw(); say(); keep(D.$('#ob-r', el)); }); }; D.$('#ob-r', el).onclick = reset;
  D.choose(el, '[data-obp]', v => { plan = v; reset(); }, 'even'); D.choose(el, '[data-obh]', v => { way = v; reset(); }, 'open');
};

/* ---------- War: the Company in Bengal ---------- */
D.scenes.company = el => {
  const W = 780, H = 490, RAIN = [['1768', 'The rains are thin.', .85], ['1769', 'The autumn rain does not come at all.', .45], ['1770', 'The fields are dust until June.', .4], ['1771', 'Rain falls again, on empty villages.', .85], ['1772', 'A good harvest, for those who are left.', 1.05]];
  lay(el, svgOf('co', W, H, 'A village in Bengal with a grain store, and a counting house in London'), `${slider('co-t', 'Tax on the harvest', 20, 60, 45, 5)}${slider('co-g', 'Grain put into the store', 0, 20, 0, 5)}${slider('co-d', 'Dividend for the shareholders', 6, 14, 10, 1)}<div class="row" style="margin-top:12px">${btn('co-go', 'Rule for a year', 1)}${btn('co-r', 'Start again')}</div>${talk('co')}`,
  'Our own model, made simple on purpose. The famine was real. In 1769 and 1770 the rain failed in Bengal, and the Company went on collecting its tax, in some places at the point of a sword. In 1771 it raised the rate by a tenth. Its own governor reckoned that a third of the people had died. Estimates today run from about one million to ten. In 1772 the Company itself nearly went bankrupt, and asked the government for a loan. To sell its tea it was then allowed to ship it straight to Boston.', 'wide');
  const svg = D.$('#co', el); let s;
  const val = () => ({t: +D.$('#co-t', el).value, g: +D.$('#co-g', el).value, d: +D.$('#co-d', el).value});
  const draw = () => {
    const y = Math.min(4, s.y), wet = s.y ? RAIN[s.y - 1][2] : 1, folk = Math.round(s.people / 100 * 14), stock = Math.round(s.store / 5);
    svg.innerHTML = clay(W, H, D.mix('#a5803d', '#4f7f5c', D.clamp((wet - .4) / .6, 0, 1))) + pc(re(500, 16, 264, 458), '#22406f', 0) + lo('M16 330Q250 300 500 326V474H16z', .2, 0) + `<circle cx="100" cy="92" r="${40 - wet * 10}" fill="${wet < .6 ? '#ffd98a' : WHITE}" fill-opacity=".9"/>` + (wet > .7 ? cloud(220, 100, .9) + cloud(360, 80, .8) + each(Math.round(wet * 18), i => ln(`M${160 + (i * 41) % 270} ${130 + (i * 23) % 70}l-6 18`, 2, '#dcecff')) : '')
      + each(5, i => at(56 + i * 84, 318, .8, pc('M-34 0V-34H34V0z', '#e6d2a8') + pc('M-46-32Q0-78 46-32z', '#cfa968') + `<path d="${door(0, 0, 16, 26)}" fill="${INK}" fill-opacity=".6"/>`)) + each(6, i => ln(`M36 ${428 + i * 7}Q240 ${416 + i * 7} 480 ${430 + i * 7}`, 2, wet > .7 ? '#dff0cf' : '#d8c08a'))
      + each(14, i => { const gone = i >= folk, x = 60 + (i % 7) * 58, yy = 384 + Math.floor(i / 7) * 34; return gone ? `<ellipse cx="${x}" cy="${yy}" rx="13" ry="4" fill="#fff" fill-opacity=".4"/>` : (i % 2 ? lady : man)(x, yy, .54, WHITE, {skin: BROWN, hair: '#2b2024', bow: '#2b2024'}); })
      + at(446, 316, 1, pc('M-38 0V-60Q0-92 38-60V0z') + `<path d="M-30 0V${-Math.min(56, stock * 9)}H30V0z" fill="${GOLD}"/>` + ln('M-38-60H38', 2)) + edged(446, 222, 'Grain', 15)
      + word(632, 62, 'Leadenhall Street, London', 17) + at(632, 330, 1.1, pc(re(-90, -150, 180, 150)) + pc('M-100-150H100L0-200z') + each(4, i => pc(re(-78 + i * 44, -132, 24, 44), '#c7d2dc', 1) + pc(re(-78 + i * 44, -70, 24, 44), '#c7d2dc', 1)) + `<path d="${door(0, 0, 30, 54)}" fill="${INK}"/>`) + man(566, 384, .8, WHITE, {hat: 'tri'}) + man(690, 384, .8, WHITE, {hat: 'tri', left: 1}) + word(632, 416, `In the chest: ${Math.round(s.cash)}`, 18) + word(632, 446, `Price of a share: £${Math.round(s.share)}`, 18) + word(38, 470, `People: ${Math.round(s.people)} of every 100`, 18, WHITE, 'start') + rim(W, H);
    svg.setAttribute('aria-label', `${s.y ? RAIN[s.y - 1][0] : '1767'}. Of every hundred people in the villages ${Math.round(s.people)} are alive. The Company has ${Math.round(s.cash)} in the chest, and a share costs ${Math.round(s.share)} pounds.`);
  };
  const marks = () => { const v = val(); D.$('#co-t-o', el).textContent = v.t + ' of 100'; D.$('#co-g-o', el).textContent = v.g + ' of 100'; D.$('#co-d-o', el).textContent = v.d + ' of 100'; };
  const next = () => {
    const {t, g, d} = val(), [yr, sky, r] = RAIN[s.y]; s.y++; const crop = 100 * r * Math.sqrt(s.people / 100), tax = crop * t / 100, save = r > .7 ? crop * g / 100 : 0; let food = crop - tax - save; const need = s.people * .4, short = Math.max(0, need - food), open = Math.min(s.store, short); s.store += save - open; food += open; const miss = D.clamp((need - food) / need, 0, 1), dead = s.people * miss * .42; s.people -= dead; s.lost += dead;
    s.cash += tax * .55 - d * 2; s.share = D.clamp(s.share + (d - 9) * 7 + (s.cash < 0 ? -40 : 4), 60, 290); draw();
    if (s.y === 5) tell('co', s.lost < 4 ? 'Nearly everyone is alive.' : `Of every hundred people ${Math.round(s.lost)} have died.`, (s.lost < 4 ? 'You took less, and kept something back while there was still grain to keep. ' : s.lost < 18 ? 'It was better than what happened, and it was not good. ' : 'That is about what the Company did. The rain was nobody’s fault. The rest was. ') + (s.cash < 0 ? 'The chest in London is empty, and the shareholders are shouting. They meet four times a year, and the villages cannot vote there.' : 'The shareholders are quite content. One of them asks you where Bengal is.'));
    else tell('co', `${yr}. ${sky}`, dead > 1 ? `There is not enough to eat. Of every hundred people ${Math.round(dead)} have died this year.${tax > 12 ? ` In the same year the collectors brought in ${Math.round(tax)} parts of the harvest.` : ''}` : open > 0 ? 'You opened the store. There was just enough.' : r < .7 ? 'It is hard, and people hold on. You asked for little.' : 'There is enough to eat this year. The dividend is paid. What have you kept for a bad one?');
    D.$('#co-go', el).disabled = s.y > 4; keep(D.$('#co-r', el));
  };
  const reset = () => { s = {y: 0, people: 100, store: 0, cash: 40, share: 220, lost: 0}; D.$('#co-go', el).disabled = false; draw(); marks(); tell('co', 'London, 1767. The shares are rising.', 'You have never seen Bengal. A ship needs half a year to bring you an answer. Set the three rules, and rule for a year.'); };
  ['t', 'g', 'd'].forEach(k => D.$('#co-' + k, el).oninput = marks); D.$('#co-go', el).onclick = next; D.$('#co-r', el).onclick = reset; reset();
};

/* ---------- The deluge: Quesnay's zigzag ---------- */
D.scenes.tableau = el => {
  const W = 760, H = 520;
  lay(el, svgOf('tb', W, H, 'Money runs in a zigzag between farmers and craftsmen'), `${slider('tb-x', 'Of every hundred coins, spent on farm goods', 20, 80, 50, 5)}<div class="row" style="margin-top:12px">${btn('tb-go', 'Send the money round', 1)}${btn('tb-r', 'Start again')}</div>${talk('tb')}<p id="tb-y" style="margin:0"></p>`,
  'François Quesnay, Pompadour’s doctor, had the table printed at Versailles in 1758. The king is said to have set some of the type. Quesnay believed that only the land gives back more than one puts in, and that craftsmen only change the shape of things. That was wrong. His other idea was new and right. One person’s spending is another one’s income, and the whole can be drawn and added up. Economists still make tables of this kind, and the program that you are using adds it up in his way.');
  const svg = D.$('#tb', el), sl = D.$('#tb-x', el); let rent = 1000, years = [1000], t = 0, stop = () => {}, steps = [];
  const work = (r, q) => { let a = r * q, b = r * (1 - q); const out = [[a, b]]; let sum = a; for (let i = 0; i < 40; i++) { [a, b] = [b * q, a * (1 - q)]; sum += a; if (i < 5) out.push([a, b]); } return [out, sum]; };
  const draw = () => {
    const n = steps.length, k = t * n, lx = 176, rx = 584, y = i => 178 + i * 52;
    svg.innerHTML = clay(W, H, CLAY.gold) + pc(re(296, 40, 168, 60)) + word(380, 66, 'Landlords', 17, INK) + word(380, 90, num(rent), 22, INK) + at(92, 100, .8, man(0, 0, 1, WHITE, {hat: 'round'})) + at(140, 100, .8, pc('M-20 0q-4-40 0-60M-6 0q-4-50 0-70M8 0q-4-40 2-60', 'none', 0) + ln('M-20 0q-4-40 0-60M-6 0q-4-50 0-70M8 0q-4-40 2-60', 4, WHITE)) + word(lx, 134, 'Farmers', 19) + lady(640, 100, .8) + word(rx, 134, 'Craftsmen', 19) + ln(`M${lx} 146V460M${rx} 146V460`, 1.6, '#ffffff88')
      + steps.map(([a, b], i) => { const on = D.clamp(k - i, 0, 1), next = D.clamp(k - i - .5, 0, .5) * 2; if (!on) return ''; const w = v => Math.max(1.4, v / 1000 * 16); return (i ? '' : ln(`M300 100L${D.lerp(300, lx, on)} ${D.lerp(100, y(0), on)}`, w(a), WHITE) + ln(`M460 100L${D.lerp(460, rx, on)} ${D.lerp(100, y(0), on)}`, w(b), WHITE)) + (i < n - 1 && next ? ln(`M${lx} ${y(i)}L${D.lerp(lx, rx, next)} ${D.lerp(y(i), y(i + 1), next)}`, w(steps[i + 1][1]), '#fff2cc') + ln(`M${rx} ${y(i)}L${D.lerp(rx, lx, next)} ${D.lerp(y(i), y(i + 1), next)}`, w(steps[i + 1][0]), WHITE) : '') + (on > .6 ? pc(ci(lx, y(i), 7), GOLD) + pc(ci(rx, y(i), 7), GOLD) + word(lx - 18, y(i) + 6, num(a), 17, WHITE, 'end') + word(rx + 18, y(i) + 6, num(b), 17, WHITE, 'start') : ''); }).join('')
      + (t >= 1 ? edged(380, 486, `Rent for next year: ${num(years[years.length - 1])}`, 21) : '') + rim(W, H);
    svg.setAttribute('aria-label', `Rent of ${num(rent)} coins is split between farmers and craftsmen, who pass it on to one another in smaller and smaller sums.`);
  };
  const mark = () => D.$('#tb-x-o', el).textContent = `${sl.value}, and ${100 - sl.value} on finery`;
  const list = () => D.$('#tb-y', el).textContent = years.length > 1 ? `Rent, year by year: ${years.map(num).join(', ')}.` : '';
  const reset = () => { stop(); rent = 1000; years = [1000]; t = 0; steps = []; D.$('#tb-go', el).disabled = false; draw(); mark(); list(); tell('tb', 'The land has paid a thousand coins of rent.', 'The landlords will spend them all. On bread and meat, or on lace and mirrors?'); };
  sl.oninput = mark; D.$('#tb-r', el).onclick = reset;
  D.$('#tb-go', el).onclick = () => { stop(); if (years.length > 8) { reset(); } rent = years[years.length - 1]; const q = sl.value / 100, [out, sum] = work(rent, q); steps = out; years.push(sum); stop = D.tween(3400, k => { t = k; draw(); }, () => { t = 1; draw(); list(); tell('tb', Math.abs(q - .5) < .01 ? 'Exactly as much comes back.' : q > .5 ? 'The kingdom grows.' : 'The kingdom shrinks.', Math.abs(q - .5) < .01 ? 'Half and half keeps the zigzag in balance. Each coin is spent again and again, and at the bottom the farmers have earned a thousand, which will be next year’s rent.' : q > .5 ? 'More has gone to the fields, and in Quesnay’s sums the fields always give back more. Do it for several years, and watch the numbers climb.' : 'Quesnay is thinking of the ladies’ hair at Versailles. Less has gone to the fields, and next year there will be less for everybody, the hairdresser as well.'); }); };
  reset();
};

/* ---------- The deluge: the swing ---------- */
D.scenes.swing = el => {
  const W = 760, H = 540, PX = 372, PY = -40, LEN = 330;
  lay(el, svgOf('sg', W, H, 'A girl on a swing in a green garden, with a young man in the roses below'), `<div class="row">${btn('sg-go', 'Push', 1)}${btn('sg-r', 'Let her rest')}</div>${talk('sg')}<p id="sg-k" style="margin:0"></p>`,
  'Our own drawing after the idea of the painting, not a copy of it. Fragonard painted it in 1767 or 1768. The man who ordered it wanted a bishop to do the pushing, and first asked a serious painter, who was shocked and sent him on to Fragonard. The swing here is a true pendulum with a little drag. Each push gives it the same small kick.');
  const svg = D.$('#sg', el); let a = .1, v = 0, last = 0, shoe = null, best = 0, good = 0, bad = 0, armsAt = 0;
  svg.innerHTML = clay(W, H, '#4f7d63') + tree(120, 520, 2.4) + tree(676, 530, 2.6) + lo('M16 470Q240 430 420 470T744 452V524H16z', .3, 0) + at(660, 470, 1, pc(re(-26, -90, 52, 90)) + pc('M-12-90Q-22-126-4-140-8-160 8-160 20-156 14-140 26-126 14-90z') + pc('M12-132L30-150 34-146 18-124z')) + at(150, 494, 1, each(7, i => pc(ci(-60 + i * 22, -10 - (i % 3) * 14, 15), i % 2 ? ROSE : '#f3dfe3'))) + `<g transform="translate(196 502) rotate(-58)">${man(0, 0, 1.2, '#cfe0ea', {arm: 'M-4-64Q-8-54 2-50L20-88 15-90 4-62z'})}</g>` + at(610, 508, 1, man(0, 0, 1.25, WHITE, {left: 1, hair: '#e6e9ea', arm: 'M-4-64Q-8-50 0-46L26-54 26-60 6-56 4-62z'})) + `<g id="sg-m"></g><g id="sg-f"></g>` + `<path d="M330 16Q372 40 420 16z" fill="#fff" fill-opacity=".5"/>` + rim(W, H);
  const mv = D.$('#sg-m', el), fl = D.$('#sg-f', el), k = D.$('#sg-k', el);
  mv.innerHTML = ln(`M-34 ${-LEN}L-26 0M34 ${-LEN}L26 0`, 3.4, '#f3e6c8') + `<g transform="translate(0 6)">${pc('M-34 0H34V9H-34z', GOLD)}</g><g transform="translate(-6 34)">${lady(0, 0, 1.5, '#f0b8c0', {arm: 'M-4-66Q-8-60-2-62L22-100 17-103 2-72z'})}</g>` + `<g id="sg-shoe">${pc('M40 24q12-10 22-2l-4 8H40z', '#f0b8c0')}</g>` + ln('M30 8Q40 16 44 26', 6, WHITE);
  const draw = () => {
    mv.setAttribute('transform', `translate(${PX} ${PY}) rotate(${(-a * 57.3).toFixed(2)}) translate(0 ${LEN})`);
    if (shoe) { fl.innerHTML = `<g transform="translate(${shoe.x.toFixed(1)} ${shoe.y.toFixed(1)}) rotate(${shoe.r.toFixed(0)})">${pc('M-11 0q12-10 22-2l-4 8H-11z', '#f0b8c0')}</g>`; }
  };
  const mark = () => k.textContent = `Highest so far: ${Math.round(best * 57.3)} degrees. ${good} good ${good === 1 ? 'push' : 'pushes'}, ${bad} badly timed.`;
  const fly = () => { const x = PX + Math.sin(a) * LEN + 46, y = PY + Math.cos(a) * LEN + 20; shoe = {x, y, vx: 1.2 + v * 2, vy: -6.4, r: 0}; D.$('#sg-shoe', el).style.display = 'none'; tell('sg', 'There goes the shoe.', `It took ${good} good pushes. None of them was strong. Small pushes at the right moment add up, and an engineer calls that resonance. It also brings down bridges.`); };
  const kick = () => {
    if (D.calm) { best = Math.min(1.1, best + .16); a = best; good++; draw(); mark(); if (best > .86 && !shoe) { fly(); shoe.x = 640; shoe.y = 200; draw(); } else if (!shoe) tell('sg', 'A good push.', 'Motion is switched off on your device, so each push here counts as well timed.'); return; }
    // The old man stands on the right and pushes to the left.
    const with_ = v < -.05 || Math.abs(v) <= .05 && a > 0; v -= .34; if (with_) good++; else bad++; armsAt = performance.now(); mark();
    if (!shoe) tell('sg', with_ ? 'Well timed.' : 'Too soon.', with_ ? 'You pushed the way she was already going. The swing keeps what you gave it, and asks for more.' : 'She was still coming towards you. You have slowed her down, and she is giving you a look.');
  };
  D.loop(svg, now => { const dt = Math.min(.04, (now - last) / 1000 || 0); last = now; for (let i = 0; i < 4; i++) { v += (-9.8 / 3.6 * Math.sin(a) - v * .05) * dt / 4 * 1.5; a += v * dt / 4 * 1.5; } if (Math.abs(a) > best) { best = Math.abs(a); if (Math.abs(a) < 1.6) mark(); } if (!shoe && a > .8 && v >= 0) fly(); if (Math.abs(a) > 1.12) { a = Math.sign(a) * 1.12; v *= .4; } if (shoe && shoe.y < 505) { shoe.x += shoe.vx * dt * 60; shoe.vy += .2 * dt * 60; shoe.y += shoe.vy * dt * 60; shoe.r += 9 * dt * 60; } draw(); });
  const reset = () => { a = .12; v = 0; best = .12; good = bad = 0; shoe = null; fl.innerHTML = ''; D.$('#sg-shoe', el).style.display = ''; mark(); draw(); tell('sg', 'She is hardly moving.', 'You are the man in the shade on the right. Push when she is about to swing away from you, to the left.'); };
  D.$('#sg-go', el).onclick = kick; D.$('#sg-r', el).onclick = reset; reset();
};

/* ---------- Emile: the general will ---------- */
D.scenes.contract = el => {
  const W = 780, H = 500, USE = {cow: 'Grass for the cows', apple: 'An orchard', sell: 'Sell it and share the money', house: 'A big house for the mayor', corn: 'Corn in turns, by lot'};
  const FOLK = [['Anne, who has six cows', 'cow', 'corn'], ['Jacques, a drover', 'cow', 'corn'], ['Pierre, who has nothing', 'corn', 'corn'], ['Louise, the miller', 'corn', 'corn'], ['Marc, who is in debt', 'sell', 'corn'], ['Sophie, who is leaving', 'sell', 'corn'], ['Henri, who has the wall next door', 'apple', 'corn'], ['The mayor', 'house', 'house'], ['Old Marthe', 'apple', 'apple']];
  lay(el, svgOf('cn', W, H, 'Nine people stand round a large field, each with an idea for it', 'role="group"'), `<p style="margin-top:0"><b>What do you ask them?</b></p><div class="row">${D.chips([['me', '“What would you like?”'], ['all', '“What is fair for a town like ours, whoever you may be?”'], ['club', 'Let a club form first']], 'cnq')}</div>${talk('cn')}<p id="cn-w" style="margin:0"></p>`,
  'Rousseau says that the general will is not the sum of private wishes. If one takes away from them the pluses and minuses that cancel out, he says, it is what remains. He also feared clubs and parties inside the state. How one finds out what everybody would want is not easy to say, and he does not hide it. In a dark sentence he writes that whoever will not obey shall be forced to be free. Touch a person to hear them.', 'wide');
  const svg = D.$('#cn', el); let q = 'me', on = -1;
  const pic = {cow: pc('M-22 10V-4Q-22-16-6-16H16L24-22 30-14 26-6 18-4V10H12V2H-12V10z', '#f4efe4', 1), apple: pc(ci(0, 0, 12), BRICK) + ln('M0-12q2-8 8-10', 2.4, WHITE), sell: pc(ci(-6, 2, 11), GOLD) + pc(ci(6, -3, 11), GOLD), house: pc('M-18 14V-6L0-22 18-6V14z') + `<path d="${door(0, 14, 10, 16)}" fill="${INK}"/>`, corn: ln('M-10 14Q-12-4-8-16M0 14V-20M10 14Q12-4 8-16', 3.4, GOLD) + each(3, i => pc(oval(-9 + i * 9, -16 - (i === 1 ? 5 : 0), 4, 8), GOLD, .8))};
  const votes = () => FOLK.map(f => q === 'all' ? f[2] : q === 'club' && [0, 1, 6, 8].includes(FOLK.indexOf(f)) ? 'cow' : f[1]);
  const field = w => ({cow: each(6, i => at(280 + i * 44, 268 + (i % 2) * 44, 1.1, pic.cow)), apple: each(7, i => tree(270 + i * 40, 300 + (i % 2) * 30, .42)), sell: each(6, i => ln(`M${282 + i * 44} 226V330`, 3, WHITE)) + word(390, 288, 'SOLD', 38), house: house(320, 326, 140, 90, 1, 4, 2, .9), corn: each(9, i => ln(`M${264 + i * 32} 322V${230 + (i % 2) * 8}`, 14, D.mix(GOLD, '#ffffff', (i % 3) * .16)))}[w] || '');
  const draw = () => {
    const vs = votes(), n = {}; vs.forEach(x => n[x] = (n[x] || 0) + 1); const top = Object.entries(n).sort((a, b) => b[1] - a[1]), tie = top[1] && top[1][1] === top[0][1], win = tie ? '' : top[0][0];
    again(svg, 'cnf', clay(W, H, CLAY.sage) + lo('M230 216H550L590 344H190z', .28) + field(win) + (tie ? edged(390, 288, 'Nothing is decided', 22) : '') + FOLK.map((p, i) => { const a = (i / 9) * Math.PI * 2 - Math.PI / 2 + .35, x = 390 + Math.cos(a) * 300, y = 292 + Math.sin(a) * 150 + 40, w = vs[i]; return hot(`data-cnf="${i}"`, `${p[0]}: ${USE[w]}`, (on === i ? `<ellipse cx="${x}" cy="${y}" rx="30" ry="9" fill="#fff" fill-opacity=".5"/>` : '') + (i % 2 || i === 0 ? lady : man)(x, y, 1.02, i === 7 ? '#e9d9a8' : WHITE, {left: x > 390, hat: i === 7 ? 'tri' : 0}) + at(x + (x > 390 ? 40 : -40), y - 92, 1, pc(ci(0, 0, 25), '#2f4f3a', 0) + `<circle r="25" fill="none" stroke="#fff" stroke-width="2"/>` + at(0, 2, .82, pic[w]))); }).join('') + rim(W, H));
    D.$$('[data-cnf]', svg).forEach(g => press(g, () => { on = +g.dataset.cnf; tell('cn', FOLK[on][0], {me: 'For me? ', all: 'If I did not know who I was? ', club: [0, 1, 6, 8].includes(on) ? 'We have agreed among ourselves. ' : 'Nobody asked me to the meeting. '}[q] + USE[votes()[on]] + '.' + (q === 'all' && on === 7 ? ' I am the mayor, and I always know who I am.' : q === 'all' && on === 8 ? ' Trees feed people who are not born yet.' : '')); draw(); }));
    D.$('#cn-w', el).textContent = top.map(([k, v]) => `${USE[k]}: ${v}`).join('. ') + '.';
  };
  D.choose(el, '[data-cnq]', v => { q = v; on = -1; tell('cn', ...{me: ['Nine people, five fields.', 'Everybody has answered honestly, and each has counted only his own cows. The votes scatter, and no wish has a majority. This is what Rousseau calls the will of all.'], all: ['Seven of nine agree.', 'They took their own names out of the question, and the oddities cancelled. Two did not go along. The mayor could not forget who he was, and Marthe thought further ahead than all of them. Is she wrong because she is outvoted?'], club: ['The cows have it.', 'Four people met beforehand in the inn, and now speak with one voice. It is not a majority of nine, and yet it wins. In place of nine opinions there are only a few, says Rousseau, and the strongest club takes the field.']}[v]); draw(); follow(svg, .5); }, 'me');
};

/* ---------- Emile: south by a shadow ---------- */
D.scenes.noon = el => {
  const W = 760, H = 520, CX = 380, CY = 262, NAME = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'];
  lay(el, svgOf('nn', W, H, 'A clearing in a forest seen from above, with trees and their shadows'), `<p style="margin-top:0">It is twelve o’clock. The village of Montmorency lies south of the forest.</p>${slider('nn-a', 'Turn Émile', 0, 345, 0, 15)}<div class="row" style="margin-top:12px">${btn('nn-go', 'Walk that way', 1)}${btn('nn-n', 'Get lost again')}</div>${talk('nn')}`,
  'The scene is in the third book of Émile. The tutor could have told the boy. Instead he lets him get lost before breakfast, and asks only useful questions. North of the tropics the sun stands due south at noon by the sun, and so every shadow points north. In the southern half of the world it is the other way round. Clock time today can be an hour or two away from the sun.');
  const svg = D.$('#nn', el), sl = D.$('#nn-a', el); let north = 0, walk = 0, stop = () => {}, tries = 0, won = false, seed = 3, trees = [];
  const grow = () => { const r = D.rand(seed); trees = Array.from({length: 26}, (_, i) => { const a = i / 26 * 6.283 + r() * .2, d = 170 + r() * 150; return [CX + Math.cos(a) * d * 1.3, CY + Math.sin(a) * d, 24 + r() * 20]; }); };
  const dir = d => { const a = (d + north - 90) * Math.PI / 180; return [Math.cos(a), Math.sin(a)]; };
  const draw = () => {
    const h = +sl.value, a = (h - 90) * Math.PI / 180, f = [Math.cos(a), Math.sin(a)], [nx, ny] = dir(0), x = CX + f[0] * walk * 200, y = CY + f[1] * walk * 170;
    svg.innerHTML = clay(W, H, '#4c7a58') + lo(oval(CX, CY, 190, 140), .24, 0) + trees.map(([X, Y, r]) => `<path d="M${X} ${Y}L${X + nx * r * 1.5} ${Y + ny * r * 1.5}" stroke="#10241c" stroke-opacity=".42" stroke-width="${r * 1.5}" stroke-linecap="round"/>`).join('') + ln(`M${CX - 96} ${CY + 46}L${CX - 96 + nx * 62} ${CY + 46 + ny * 62}`, 9, '#10241c99') + `<path d="M${x} ${y}L${x + nx * 44} ${y + ny * 44}" stroke="#10241c" stroke-opacity=".5" stroke-width="18" stroke-linecap="round"/>`
      + trees.map(([X, Y, r]) => pc(`M${X - r} ${Y}q${-r * .3}-${r * .8} ${r * .5}-${r * .8} ${r * .5}-${r * .6} ${r} 0 ${r * .8} 0 ${r * .5} ${r * .8} ${r * .1} ${r * .7}-${r * .6} ${r * .7}-${r * .6} ${r * .4}-${r} 0-${r * .6} 0-${r * .4}-${r * .7}z`, WHITE)).join('') + pc(ci(CX - 96, CY + 46, 8), GOLD)
      + `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${h})">${pc('M0-58L12-34H4V-14H-4V-34H-12z', GOLD)}${pc(oval(0, 2, 20, 12))}${pc(ci(0, 0, 10), '#dfe5ea')}${pc('M-3-8L0-15 3-8z')}</g>` + edged(CX - 96, CY + 84, 'A stick', 15) + rim(W, H);
    D.$('#nn-a-o', el).textContent = Math.abs(h % 90) < 1 ? ['up the page', 'to the right', 'down the page', 'to the left'][h / 90] : 'slanting';
    svg.setAttribute('aria-label', `A clearing seen from above. Every shadow points ${Math.round(north)} degrees clockwise from the top of the picture. Émile faces ${h} degrees.`);
  };
  const go = () => {
    const h = +sl.value, rel = ((h - north) % 360 + 360) % 360, off = Math.abs(rel - 180); tries++; stop(); D.$('#nn-go', el).disabled = true;
    stop = D.tween(1500, k => { walk = k; draw(); }, () => {
      if (off <= 15) { won = true; tell('nn', 'I can see Montmorency!', `${tries === 1 ? 'You found it at the first try.' : `It took ${tries} tries.`} He runs, and claps his hands. Lunch is on the table. “Astronomy is good for something after all,” he says, and he will not forget it for the rest of his life.`); keep(D.$('#nn-n', el)); }
      else { tell('nn', `More trees. You have gone ${NAME[Math.round(rel / 45) % 8]}.`, off > 150 ? 'You walked along the shadow. Where is the sun, if the shadow falls this way?' : 'Which way do shadows point at noon? And so where is south?'); setTimeout(() => { walk = 0; draw(); D.$('#nn-go', el).disabled = false; keep(D.$('#nn-go', el)); }, 900); } });
  };
  const lost = () => { stop(); seed++; north = 15 * Math.floor(D.rand(seed * 7)() * 24); walk = 0; tries = 0; won = false; sl.value = 0; grow(); D.$('#nn-go', el).disabled = false; draw(); tell('nn', 'He is hungry and hot, and his feet hurt.', '“What did we notice yesterday at noon,” you ask, “about the shadow of the stick?” Look at the shadows, and turn him.'); };
  sl.oninput = () => { walk = 0; draw(); }; D.$('#nn-go', el).onclick = go; D.$('#nn-n', el).onclick = lost; lost();
};
