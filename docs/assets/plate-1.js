'use strict';
// Book 9 scenes: the map, and chapters 1 to 4.
const ink9 = Object.fromEntries(BOOK.chapters.map(c => [c.id, c.field]));
// The engraver's tools come from the opening journey: pc is one engraved piece, with a wash, a hatching and an ink line.
const {pc, sh, ln, at, ci, re, door, win, fig, man, lady, maid, tree, poplar, house, cloud, candle, book, flame, dish, bolt, hat, INK, PAPER, SKIN, WIG} = D.plate, oval = D.plate.el;
const BRASS = '#e0b656', ROSE = '#c9566f', SEA = '#7fb0c4', LEAF = '#8fae74', WOOD = '#a8794f', BRICK = '#c98a6a', NIGHT = '#2b3768', STEEL = '#a9b6c0', PLUM = '#6a5a86';
const svgOf = (id, w, h, label, extra = '') => `<svg id="${id}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" style="display:block;width:100%" ${extra}></svg>`;
const each = (n, g) => Array.from({length: n}, (_, i) => g(i)).join('');
// The usual layout: a picture on the left, controls and an explanation on the right, a note below.
const lay = (el, pic, side, note, wide = '') => { el.innerHTML = `<div class="split"><div class="pic ${wide}">${pic}</div><div>${side}</div></div><p class="fine">${note}</p>`; };
const talk = id => `<div aria-live="polite" style="margin-top:16px"><p class="say" id="${id}-s"></p><p id="${id}-p"></p></div>`;
const tell = (id, a, b = '') => { D.$(`#${id}-s`).textContent = a; D.$(`#${id}-p`).textContent = b; };
const word = (x, y, t, s = 18, c = INK, a = 'middle', w = 700) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="${w}" text-anchor="${a}" style="fill:${c}">${t}</text>`;
// Words with a pale edge, for names on a busy picture.
const edged = (x, y, t, s = 17, a = 'start', c = INK, e = PAPER) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="700" text-anchor="${a}" style="fill:${c};paint-order:stroke;stroke:${e};stroke-width:4px;stroke-linejoin:round">${t}</text>`;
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
// A sheet of paper with a coloured ground, the double line of a plate, and its number.
const leaf = (w, h, c, n = '', rule = 0) => `<path d="M0 0H${w}V${h}H0z" fill="${PAPER}"/><path d="${re(16, 16, w - 32, h - 32)}" fill="${c}"/>${rule ? `<path d="${re(16, 16, w - 32, h - 32)}" fill="url(#e${rule})"/>` : ''}` + frame(w, h, n);
const frame = (w, h, n = '') => `<path d="M0 0H${w}V${h}H0zM16 16V${h - 16}H${w - 16}V16z" fill="${PAPER}" fill-rule="evenodd"/>${ln(re(16, 16, w - 32, h - 32), 2.4) + ln(re(10, 10, w - 20, h - 20), 1)}${n ? edged(w - 30, 42, n, 17, 'end') : ''}`;
// A pressable thing inside a picture.
const hot = (attr, label, g, extra = '') => `<g ${attr} tabindex="0" role="button" aria-label="${label}" style="cursor:pointer" ${extra}>${g}</g>`;

/* ---------- Map ---------- */
D.scenes.atlas = el => {
  const civ = [
    ['regency', 'Paris', 'paris', 1715, 1723], ['arouet', 'The Hague', 'hague', 1713, 1723], ['england', 'Dudley', 'dudley', 1712, 1756], ['walpole', 'Houghton', 'houghton', 1721, 1745], ['walpole', 'Culloden', 'culloden', 1745, 1752], ['hume', 'Edinburgh', 'edinburgh', 1739, 1776], ['hume', 'Bristol', 'bristol', 1739, 1760],
    ['pope', 'Twickenham', 'twickenham', 1719, 1744], ['hogarth', 'London', 'london', 1732, 1754], ['handel', 'Dublin', 'dublin', 1741, 1743], ['handel', 'Halle', 'halle', 1705, 1712], ['salon', 'Versailles', 'versailles', 1723, 1764], ['montesquieu', 'Bordeaux', 'bordeaux', 1716, 1755], ['cirey', 'Cirey', 'cirey', 1734, 1749],
    ['bach', 'Arnstadt', 'arnstadt', 1705, 1708], ['bach', 'Leipzig', 'leipzig', 1723, 1750], ['frederick', 'Potsdam', 'potsdam', 1740, 1778], ['frederick', 'Vienna', 'vienna', 1740, 1778], ['lisbon', 'Lisbon', 'lisbon', 1750, 1777], ['scholars', 'Herculaneum', 'herculaneum', 1738, 1765], ['euler', 'Königsberg', 'konigsberg', 1735, 1741],
    ['euler', 'St Petersburg', 'petersburg', 1727, 1766], ['spark', 'Leiden', 'leiden', 1745, 1752], ['life', 'Uppsala', 'uppsala', 1735, 1778], ['life', 'Montbard', 'montbard', 1740, 1778], ['medicine', 'Portsmouth', 'portsmouth', 1747, 1758], ['encyclopedie', 'Langres', 'langres', 1713, 1728], ['encyclopedie', 'Paris', 'paris', 1746, 1772],
    ['atheists', 'Étrépigny', 'etrepigny', 1716, 1729], ['calas', 'Toulouse', 'toulouse', 1761, 1765], ['calas', 'Ferney', 'ferney', 1758, 1778],
  ];
  const trips = [
    [1705, 'arnstadt', 'lubeck', 'Bach walks to Lübeck to hear an organist'], [1710, 'hanover', 'london', 'Handel comes to London, and stays'], [1720, 'paris', 'brussels', 'John Law leaves France with very little'], [1726, 'paris', 'london', 'Voltaire goes to England with two black eyes'], [1727, 'basel', 'petersburg', 'Euler takes a post in Russia'],
    [1732, 'uppsala', 'lapland', 'Linnaeus rides north to look at plants'], [1734, 'paris', 'cirey', 'Voltaire hides in Émilie’s castle'], [1736, 'paris', 'lapland', 'Maupertuis goes to measure the shape of the Earth'], [1740, 'berlin', 'breslau', 'Frederick marches into Silesia in December'], [1741, 'london', 'dublin', 'Handel takes Messiah to Dublin'],
    [1741, 'petersburg', 'berlin', 'Euler moves to Frederick’s academy'], [1745, 'arisaig', 'derby', 'Prince Charlie marches south'], [1746, 'derby', 'culloden', 'And back, to the end of the clans'], [1747, 'leipzig', 'potsdam', 'Bach visits Frederick, and is given a theme'], [1748, 'bordeaux', 'geneva', 'Montesquieu’s book is printed in Geneva'], [1750, 'paris', 'potsdam', 'Voltaire goes to live with a king'],
    [1753, 'potsdam', 'frankfurt', 'He leaves, and is arrested in Frankfurt'], [1755, 'lisbon', 'cadiz', 'The wave from Lisbon reaches Cádiz'], [1762, 'toulouse', 'paris', 'Madame Calas goes to ask the king for justice'], [1766, 'berlin', 'petersburg', 'Euler goes back to Russia'], [1778, 'ferney', 'paris', 'Voltaire goes home to be crowned, and to die'],
  ];
  const off = {paris: [14, -6], hague: [-14, -8, 'end'], dudley: [-14, -4, 'end'], houghton: [14, -4], culloden: [14, 0], edinburgh: [14, 4], bristol: [-14, 4, 'end'], twickenham: [-2, 28, 'end'], london: [14, 2], dublin: [-14, 4, 'end'], halle: [-12, -8, 'end'], versailles: [-14, 6, 'end'], bordeaux: [-14, 4, 'end'], cirey: [14, -4], arnstadt: [-14, 10, 'end'], leipzig: [14, 12], potsdam: [14, -6], vienna: [14, 6], lisbon: [14, 6], herculaneum: [14, 6], konigsberg: [14, 6], petersburg: [14, 6], leiden: [-14, 12, 'end'], uppsala: [-14, 4, 'end'], montbard: [-14, 12, 'end'], portsmouth: [-14, 12, 'end'], langres: [14, 12], etrepigny: [14, 0], toulouse: [14, 8], ferney: [14, 4]};
  D.atlas(el, {P: MAP.pts, civ, trips, off, colors: ink9, min: 1705, max: 1778, start: 1741, box: [100, 30, 1000, 630], land: 'land-9.svg', look: .36, label: 'Map of Europe from Dublin and Lisbon to St Petersburg and Constantinople', bend: () => .16, fade: 6, gap: 5, grow: 4, say: 'Important now', none: 'An old king still rules in Versailles, and Voltaire is a schoolboy.',
    note: 'Spans are approximate and show when each place matters most in this book. Lines join the first and last place of a journey, not the road itself. Pope’s, Hogarth’s and Handel’s London, and the Paris of the painters, share one point each. The last chapter has no place yet.'});
  D.$('#map-y', el).step = 1;
};

/* ---------- The Regent: John Law's bank ---------- */
D.scenes.bubble = el => {
  const W = 760, H = 500;
  lay(el, svgOf('bu', W, H, 'A bank with a chest and a pile of notes, and a curve of the share price'), `<p style="margin-top:0">How many notes will you print this month?</p>
    <div class="row">${D.chips([['0', 'None'], ['1', 'Some'], ['2', 'A great many']], 'bu')}</div><div class="row" style="margin-top:12px">${btn('bu-go', 'Next month', 1)}${btn('bu-r', 'Start again')}</div>${talk('bu')}
    <p id="bu-k" style="margin:0"></p>`, 'Our own simple model. One rule feeds the price, which is new money. One rule feeds the doubt, which is how much paper there is for each coin, and how disappointed people are when the price stops. The real shares went from about 500 livres to about 10,000 at the end of 1719, and were back near 500 in 1721.');
  const svg = D.$('#bu', el), MON = ['July 1719', 'August', 'September', 'October', 'November', 'December', 'January 1720', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October'];
  let s, p = '1', old = [], anim = () => {};
  const draw = (k = 1) => {
    const X = i => 90 + i * 40, Y = v => 262 - Math.min(v, 11000) / 11000 * 204, n = s.path.length - 1, last = s.path[n], prev = s.path[Math.max(0, n - 1)], now = D.lerp(prev, last, k);
    const pts = s.path.slice(0, -1).map((v, i) => [X(i), Y(v)]).concat([[D.lerp(X(Math.max(0, n - 1)), X(n), k), Y(now)]]), gold = Math.max(0, D.lerp(s.g0, s.gold, k)), notes = D.lerp(s.n0, s.notes, k), crowd = D.clamp(Math.round(now / 800) + 2, 2, 13);
    svg.innerHTML = leaf(W, H, '#f3e6cb', 'Fig. 1') + [0, 5000, 10000].map(v => ln(`M90 ${Y(v)}H706`, 1, '#33241f55') + word(82, Y(v) + 6, v.toLocaleString('en-GB'), 15, INK, 'end', 400)).join('') + word(90, 44, 'Price of one share, in livres', 16, INK, 'start')
      + (pts.length > 1 ? `<path d="M90 262${pts.map(q => `L${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('')}V262z" fill="${ROSE}" fill-opacity=".22"/>` + ln('M' + pts.map(q => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L'), 4, '#9c2f4c') : '') + pc(ci(pts[pts.length - 1][0], pts[pts.length - 1][1], 7), ROSE) + edged(Math.min(pts[pts.length - 1][0] + 12, 640), pts[pts.length - 1][1] - 10, Math.round(now).toLocaleString('en-GB'), 18)
      + pc(re(16, 300, W - 32, H - 316), '#dcc7a2', 4) + at(116, 456, 1, pc('M-70 0V-46H70V0z', WOOD, 5) + pc('M-74-46Q0-88 74-46z', '#8a5a3a', 4) + pc(re(-9, -40, 18, 20), BRASS) + each(Math.round(gold / 7), i => pc(oval(-48 + (i % 7) * 16, -62 - Math.floor(i / 7) * 9, 10, 5), BRASS, 0, 1.2)))
      + edged(116, 484, `Gold ${Math.round(gold)}`, 17, 'middle') + at(300, 456, 1, each(Math.min(26, Math.round(notes / 45)), i => pc(re(-46 + (i * 7) % 9 - 4, -7 - i * 5.6, 92, 7), PAPER, 0, 1.1))) + edged(300, 484, `Notes ${Math.round(notes).toLocaleString('en-GB')}`, 17, 'middle')
      + each(crowd, i => (i % 4 === 2 ? lady : man)(410 + i * 25, 458 - (i % 3) * 12, .92, ['#8c4a5e', '#4f6f86', '#a8703f', '#5f7f5a'][i % 4], {arm: s.dead ? pc('M12-64L32-98l7 4L18-52z', '#8c4a5e', 0, 1.4) : undefined})) + (s.dead ? edged(560, 330, 'Give us our gold!', 24, 'middle', '#9c2f4c') : '');
    svg.setAttribute('aria-label', `${MON[Math.min(15, s.t)]}. A share costs ${Math.round(last)} livres. The bank has ${Math.round(s.gold)} in gold for ${Math.round(s.notes)} in notes.`);
  };
  const facts = () => { D.$('#bu-k', el).textContent = `${MON[Math.min(15, s.t)]}. For each coin in the chest there are ${(s.notes / Math.max(1, s.gold)).toFixed(1)} coins’ worth of paper. ${s.conf > .85 ? 'Nobody is worried.' : s.conf > .65 ? 'A few careful people are buying silver plates.' : 'People have begun to whisper.'}`; D.$('#bu-go', el).disabled = s.dead || s.t > 14; };
  const reset = () => { anim(); s = {t: 0, gold: 100, notes: 100, g0: 100, n0: 100, conf: 1, path: [500], peak: 500}; tell('bu', 'July 1719. The bank is open.', 'Your notes are as good as gold, because everybody thinks so. Print some and see what happens to the shares.'); facts(); draw(); };
  const next = () => {
    const add = [0, 60, 260][+p], v = s.path[s.path.length - 1]; s.t++; s.g0 = s.gold; s.n0 = s.notes; s.notes += add; const ratio = s.notes / Math.max(4, s.gold);
    const fever = v / 500; s.conf -= Math.max(0, ratio - 5) * .0055 + (add ? 0 : Math.max(0, fever - 3) * .022); if (!add && ratio < 6 && fever < 3.4) s.conf += .05; s.conf = D.clamp(s.conf, 0, 1);
    let to = add ? v * (1 + [0, .16, .72][+p] * Math.max(.1, s.conf)) : v * (.82 + s.conf * .14); const ask = s.notes * Math.max(0, .62 - s.conf) * .3; s.gold -= ask; if (s.conf < .62) to = v * (.5 + s.conf * .4); to = Math.min(to, 10100 + (s.t * 37) % 300); s.path.push(to); s.peak = Math.max(s.peak, to);
    if (s.gold <= 0) { s.gold = 0; s.dead = true; s.path[s.path.length - 1] = Math.max(90, to * .4); }
    const doubt = ask > 0 && !s.dead;
    if (s.dead) tell('bu', 'The chest is empty.', `Everybody came on the same morning. In July 1720 the crowd in front of Law’s bank was so thick that people were crushed in it. The highest price was ${Math.round(s.peak).toLocaleString('en-GB')} livres, and your notes are now good for lighting the fire.`);
    else if (s.t > 14) tell('bu', s.peak < 2600 ? 'You have done what Law could not.' : 'The bank is alive, and nobody understands how.', s.peak < 2600 ? 'The price rose a little, then rested, and there was always enough gold for the few who asked. It is a small success, and nobody will write a song about it. A crowd in the rue Quincampoix would have called you a coward.' : 'You climbed high and came down without a fall. In real life everybody was watching everybody else, and that is much harder.');
    else if (doubt) tell('bu', 'Somebody has asked for gold.', `He was given it, and told his friends. ${Math.round(ask)} went out of the chest this month. Law tried to stop this by making it a crime to own more than five hundred livres in coin.`);
    else if (!add) tell('bu', to < v ? 'You stopped, and the price slipped.' : 'A quiet month.', fever > 3 ? 'Those who bought last week are angry. They did not want a share in Louisiana. They wanted the price to go up.' : 'Nobody has got rich this month, and nobody is afraid.');
    else tell('bu', to > v * 1.2 ? 'The street is mad with joy.' : 'The price goes up.', to > 5000 ? 'Servants are buying carriages. A new word is needed for the people who own a million. Nobody asks what grows in Louisiana.' : 'New notes come out of the bank, run down the street, and buy shares. Then the shares are worth more, and people want more notes.');
    facts(); anim(); anim = D.tween(700, k => draw(k), () => { draw(); keep(D.$('#bu-r', el)); });
  };
  D.choose(el, '[data-bu]', v => p = v, '1'); D.$('#bu-go', el).onclick = next; D.$('#bu-r', el).onclick = reset; reset();
};

/* ---------- Watteau: leaving or arriving? ---------- */
D.scenes.cythera = el => {
  const W = 800, H = 500, C = [
    ['The couple on the ground', 'She looks at her fan and has not decided. He is whispering. A small Cupid, sitting on his quiver, pulls at her skirt. Is he saying “come”, or “stay”?'],
    ['The couple getting up', 'He gives her both hands and pulls. She leans back a little. People get up in the same way at the end of a picnic, and at the end of a rest on a long climb.'],
    ['The couple on the path', 'He has his arm round her and his stick in his hand. She turns her head and looks back at the others. We look back when we leave a place, and also to see who is coming after us.']];
  lay(el, svgOf('cy', W, H, 'Three couples on a hill above a golden boat, beside a statue of Venus', 'role="group"'), `<div class="row">${btn('cy-f', 'Play it forwards', 1)}${btn('cy-b', 'Play it backwards')}</div>${slider('cy-t', 'Move the film by hand', 0, 100, 50)}
    ${talk('cy')}<p style="margin:14px 0 8px"><b>What do you say?</b></p><div class="row">${D.chips([['go', 'They are leaving'], ['come', 'They have just come'], ['no', 'I cannot tell']], 'cy')}</div>`,
  'Our own drawing after the idea of the painting, not a copy of it. Watteau gave the first version to the Academy in 1717. The clerk wrote down “The Pilgrimage to the Island of Cythera”, then crossed it out and wrote only “a festival of love”. In 1961 the art historian Michael Levey pointed out that the statue of Venus is already there, so they are on the island, and going home.');
  const svg = D.$('#cy', el), sl = D.$('#cy-t', el); let t = .5, on = -1, stop = () => {};
  // A pair at place u on the path from the statue (0) to the boat (1), and how far they have risen from the ground.
  const path = u => [D.lerp(610, 170, u), 330 + Math.sin(u * 3.1) * -12 + u * 92];
  const pair = (u, up, i, c1, c2, back) => {
    const [x, y] = path(D.clamp(u, 0, 1)), s = 1.05 + u * .1, low = 1 - up;
    return hot(`data-pair="${i}"`, C[i][0], (on === i ? `<ellipse cx="${x}" cy="${y + 2}" rx="78" ry="17" fill="#fff" fill-opacity=".55" stroke="${ROSE}" stroke-width="3"/>` : '') + `<g transform="translate(0 ${low * 6})">` + at(x - 24, y, s, `<g transform="scale(1 ${1 - low * .36})">${lady(0, 0, 1, c1)}</g>`) + at(x + 24, y, s, `<g transform="scale(1 ${1 - low * .34}) rotate(${-low * 9})">${man(0, 0, 1, c2, {hat: 0, wig: '#c9a27a', extra: u > .4 ? ln('M24-40L30 2', 3, '#7a5a3a') : ''})}</g>`) + (back ? ln(`M${x - 20} ${y - 100}q14-10 26-2M${x + 2} ${y - 108}l5 6-8 2`, 1.8, '#9c2f4c') : '') + '</g>' + (i === 0 ? at(x - 74, y + 2, .5, maid(0, 0, 1, '#e6b8a0', {arm: pc('M10-66L44-50l-2 8L10-54z', SKIN, 0, 1.4)})) : ''));
  };
  const draw = () => {
    const u = [D.clamp(t * 1.4 - .62, 0, 1), D.clamp(t * 1.4 - .36, 0, 1), D.clamp(t * 1.4 - .1, 0, 1)], foc = document.activeElement?.dataset?.pair, far = D.clamp((t - .82) / .18, 0, 1);
    svg.innerHTML = leaf(W, H, '#cfdde0', 'Fig. 2', 6) + `<circle cx="150" cy="150" r="66" fill="#ffe3b0" fill-opacity=".8"/>` + pc('M16 250L90 196 160 236 230 180 320 246 380 230V300H16z', '#b7c3d4', 1, 1.4) + pc('M16 262H420V330H16z', '#a9c6cc', 4, 0) + cloud(330, 90, .7) + cloud(110, 74, .5, '#fff3e0')
      + pc('M16 484V430Q150 440 260 400 420 340 560 316 700 300 784 290V484z', '#a3b98a', 1) + tree(690, 330, 1.6, '#8fae74') + tree(560, 318, 1.1, '#a3b77a') + at(714, 340, 1, pc(re(-24, -90, 48, 90), '#e8e2d4', 5) + pc('M-14-90Q-20-120-8-134-14-160 0-164 14-160 8-134 20-120 14-90z', '#f4efe4', 1) + each(7, i => pc(ci(-24 + i * 8, -88 + Math.abs(3 - i) * -3, 6), ROSE, 0, 1)))
      + at(96 - far * 60, 432, 1, pc('M-74-18Q-60 24 0 24 70 24 96-30L70-22H-54z', BRASS, 4) + pc('M84-28q22-20 6-46-4 20-14 28z', BRASS, 1) + ln('M-6-20V-150', 5) + pc('M-6-148Q60-120 50-50 20-62-6-50z', '#f3cfc4', 1) + each(4, i => at(-50 + i * 34, -116 - (i % 2) * 34, .3, maid(0, 0, 1, '#e6b8a0'))))
      + pair(u[0], D.clamp(t * 1.6 - .55, 0, 1), 0, '#d98a9c', '#5f7f5a') + pair(u[1], D.clamp(t * 1.6 - .1, 0, 1), 1, '#e6c98a', '#4f6f86') + pair(u[2], D.clamp(t * 1.6 + .3, 0, 1), 2, '#a98ab4', '#a8703f', true) + frame(W, H, 'Fig. 2');
    D.$$('[data-pair]', svg).forEach(g => press(g, () => { on = +g.dataset.pair; tell('cy', ...C[on]); draw(); })); if (foc) D.$(`[data-pair="${foc}"]`, svg)?.focus();
    D.$('#cy-t-o', el).textContent = t < .2 ? 'all on the hill' : t > .8 ? 'at the boat' : 'as Watteau painted it';
  };
  const run = d => { stop(); const a = d > 0 ? 0 : 1; stop = D.tween(5200, k => { t = d > 0 ? a + k : a - k; sl.value = t * 100; draw(); }, () => { tell('cy', d > 0 ? 'They sat, got up, and went down to the boat.' : 'They came up from the boat, sat down, and began to talk.', d > 0 ? 'It works. A lovely day is over, and the last one looks back.' : 'It works as well. A lovely day is beginning. Nothing in any of the figures has to be changed.'); }); };
  D.$('#cy-f', el).onclick = () => run(1); D.$('#cy-b', el).onclick = () => run(-1); sl.oninput = () => { stop(); t = sl.value / 100; draw(); };
  tell('cy', 'Touch a couple to look closer.', 'Then set them moving. The painting is one moment, and you may choose what comes before it.');
  D.choose(el, '[data-cy]', v => tell('cy', ...{go: ['Most scholars are with you.', 'The statue with its roses stands on the island of love, and lovers hang flowers on it when their wish has been granted. The mood is a little sad. That fits the end of a day, and a painter who had four years to live.'], come: ['For two hundred years people agreed with you.', 'The picture was called The Embarkation for Cythera, as if the island lay over there in the mist. Rodin loved it, and read it from right to left like a play in which the lovers are only setting out.'], no: ['That may be the best answer.', 'Watteau did not explain. He left letters about colours and about being ill, and none about this. The Academy had no name for such a picture, so it made one up, and a whole kind of painting began.']}[v]), null); draw();
};

/* ---------- Voltaire: shake a name ---------- */
D.scenes.anagram = el => {
  lay(el, svgOf('na', 760, 330, 'Eight printed letters on a table, and eight empty places above them', 'role="group"'), `<p style="margin-top:0">Touch a letter to put it in the next empty place. Touch it again to take it back.</p><div class="row">${btn('na-h', 'Help me with one')}${btn('na-r', 'Clear the line')}</div>${talk('na')}
    <label class="rng" style="margin-top:14px">Now shake your own name<input id="na-n" type="text" maxlength="14" autocomplete="off" placeholder="your name" style="font:inherit;padding:.5em .7em;border:1.5px solid currentColor;border-radius:8px;background:transparent;color:inherit;width:100%;box-sizing:border-box"></label><div class="row" style="margin-top:10px">${btn('na-g', 'Shake it')}</div><p class="say" id="na-own" aria-live="polite" style="margin-top:10px"></p>`,
  'Printers then used one letter for U and V, and one for I and J. “Arouet l. j.” means Arouet le jeune, the younger. The anagram is the most widely accepted explanation, but Voltaire never confirmed it. Your name stays on this page and is not sent anywhere.');
  const svg = D.$('#na', el), L = [...'AROVETLI'], GOAL = 'VOLTAIRE', rnd = D.rand(7); let where = L.map(() => -1), pos = L.map((_, i) => [64 + i * 90, 236]), done = false, stop = () => {};
  const slot = i => [64 + i * 90, 96], home = i => [64 + i * 90, 236];
  const draw = () => {
    const f = document.activeElement?.dataset?.na;
    svg.innerHTML = leaf(760, 330, '#efe0c0', 'Fig. 1') + pc(re(16, 176, 728, 138), WOOD, 4) + each(8, i => `<path d="${re(slot(i)[0] - 38, 48, 76, 96)}" fill="#fffaf0" fill-opacity=".6" stroke="${INK}" stroke-width="1.6" stroke-dasharray="4 6"/>`)
      + L.map((c, i) => hot(`data-na="${i}"`, `Letter ${c === 'V' ? 'U or V' : c === 'I' ? 'I or J' : c}${where[i] >= 0 ? `, in place ${where[i] + 1}` : ''}`, `<g transform="translate(${pos[i][0].toFixed(1)} ${pos[i][1].toFixed(1)}) rotate(${where[i] < 0 ? (i * 37) % 13 - 6 : 0})">${pc(re(-34, -42, 68, 84), done ? '#f2d68a' : PAPER) + sh('M22-42H34V42H-34V32H22z', 2)}<text y="17" x="-4" font-size="52" text-anchor="middle" style="font-family:var(--display);fill:${INK}">${!done && where[i] < 0 && c === 'V' ? 'U' : !done && where[i] < 0 && c === 'I' ? 'J' : c}</text></g>`)).join('');
    D.$$('[data-na]', svg).forEach(g => press(g, () => tap(+g.dataset.na))); if (f) D.$(`[data-na="${f}"]`, svg)?.focus();
  };
  const move = () => { stop(); const from = pos.map(p => [...p]), to = L.map((_, i) => where[i] < 0 ? home(i) : slot(where[i])); stop = D.tween(320, k => { pos = from.map((p, i) => [D.lerp(p[0], to[i][0], k), D.lerp(p[1], to[i][1], k) - Math.sin(k * 3.14) * (p[1] !== to[i][1] ? 26 : 0)]); draw(); }, () => { pos = to; draw(); }); };
  const look = () => {
    const w = Array.from({length: 8}, (_, k) => { const i = where.indexOf(k); return i < 0 ? '·' : L[i]; }).join(''); done = w === GOAL;
    if (done) { tell('na', 'Voltaire.', 'It sounds like something quick that turns in the air. In French, a volte is a turn on horseback, and volter means to wheel about. He was twenty-four, just out of prison, and nobody ever called him Arouet again, except to be rude.'); }
    else if (!w.includes('·')) tell('na', w[0] + w.slice(1).toLowerCase() + ' is not bad.', 'But all Paris would laugh at it. Take some letters back and try again. The name you want begins with the letter that is both U and V.');
    else tell('na', where.every(x => x < 0) ? 'Arouet l. j.' : w.replace(/·+$/, '').replace(/·/g, ' _ '), 'In Paris the name could be made to sound like “à rouer”, which means fit for a beating. He wanted a better one.');
  };
  const tap = i => { if (where[i] >= 0) where[i] = -1; else { const k = Array.from({length: 8}, (_, k) => k).find(k => !where.includes(k)); if (k === undefined) return; where[i] = k; } look(); move(); };
  D.$('#na-h', el).onclick = () => { for (let k = 0; k < 8; k++) { const i = where.indexOf(k), want = L.indexOf(GOAL[k]); if (i !== want) { if (i >= 0) where[i] = -1; where[want] = k; break; } } look(); move(); };
  D.$('#na-r', el).onclick = () => { where = L.map(() => -1); look(); move(); };
  // Of many shuffles, keep the one that is easiest to say: vowels and consonants that take turns.
  const V = /[aeiouyàâäéèêëïîôöùûüáíóúãõåæø]/i;
  D.$('#na-g', el).onclick = () => { const a = [...D.$('#na-n', el).value.replace(/[^\p{L}]/gu, '').toLowerCase()], o = D.$('#na-own', el); if (a.length < 3) { o.textContent = 'Three letters at least, please.'; return; } let best = null, bs = -99; for (let n = 0; n < 240; n++) { const b = [...a]; for (let i = b.length - 1; i; i--) { const j = Math.floor((n ? Math.random() : rnd()) * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } let q = Math.random() * 1.5 - (b.join('') === a.join('') ? 20 : 0); for (let i = 1; i < b.length; i++) q += V.test(b[i]) !== V.test(b[i - 1]) ? 1 : b[i] === b[i - 1] ? -1.5 : -.6; if (q > bs) { bs = q; best = b.join(''); } } o.textContent = best[0].toUpperCase() + best.slice(1); };
  D.$('#na-n', el).onkeydown = e => { if (e.key === 'Enter') D.$('#na-g', el).click(); }; look(); draw();
};

/* ---------- England: the flying shuttle ---------- */
D.scenes.shuttle = el => {
  const W = 760, H = 480, FULL = 40;
  lay(el, svgOf('ks', W, H, 'A weaver at a loom, and four women at spinning wheels'), `<div class="row">${D.chips([['hand', 'Hand to hand'], ['cord', 'Kay’s cord, 1733']], 'ks')}</div><div class="row" style="margin-top:12px">${btn('ks-t', 'Throw the shuttle', 1)}${btn('ks-a', 'Weave without stopping')}</div>${talk('ks')}<p id="ks-n" style="margin:0"></p>`,
  'Each press sends one thread through the cloth. In the picture four people spin for one weaver, and that is close to what contemporaries describe. Kay’s own reward was poor. Weavers used his shuttle and did not pay, he spent his money on lawyers, and he died in France.');
  const svg = D.$('#ks', el); let mode = 'hand', rows = 0, side = 0, x = 0, busy = false, auto = false, yarn = 14, waited = 0, last = 0, stop = () => {};
  const draw = t => {
    const top = 296 - rows * 3.6, X = D.lerp(118, 402, x), arm = mode === 'cord';
    svg.innerHTML = leaf(W, H, '#eadfc6', 'Fig. 3') + pc(re(16, 400, 728, 64), '#c98a5e', 4) + pc(re(70, 60, 20, 350) + re(430, 60, 20, 350), WOOD, 5) + pc(re(58, 52, 404, 22), WOOD, 4) + each(33, i => ln(`M${108 + i * 9.5} 74V300`, 1.1)) + pc(re(100, 300 - rows * 3.6, 320, rows * 3.6 + 2), '#c9d2dc', 1, 1.4) + each(rows, i => ln(`M100 ${299 - i * 3.6}H420`, 1, '#33241f66')) + pc(re(92, 300, 336, 18), WOOD, 4)
      + pc(re(96, top - 26, 328, 9), '#8a5a3a', 0, 1.6) + (arm ? pc(re(86, top - 16, 24, 14) + re(410, top - 16, 24, 14), BRASS, 1, 1.4) + ln(`M98 ${top - 16}L250 92 422 ${top - 16}M250 92V330`, 2, '#9c2f4c') : '') + at(X, top - 8, .62, pc('M-44 0Q-24-14 0-14T44 0Q24 14 0 14T-44 0z', '#d9b25a', 1) + pc('M-16-6H16V6H-16z', '#fff', 5, 1.5)) + ln(`M${side || x > .5 ? 108 : 412} ${top - 8}H${X}`, 1.6, '#8c4a5e')
      + at(260, 448, 1.5, man(0, 0, 1, '#4f6f86', {hat: 0, hair: '#6a4630', arm: arm ? pc('M-13-64q-6 14 8 20l6-6-4-10zM13-64q6 14-8 20l-6-6 4-10z', '#f4ead2', 0, 1.3) : pc(`M-13-64L${-46 - x * -10}-${x < .5 ? 92 : 70}l7-3L-6-52zM13-64L${46}-${x > .5 ? 92 : 70}l-7-3L6-52z`, '#f4ead2', 0, 1.3)}))
      + each(4, i => at(540 + (i % 2) * 118, 288 + Math.floor(i / 2) * 150, 1, `<g transform="translate(36 -40) rotate(${(t / 8 + i * 40) % 360})">${ln(ci(0, 0, 32), 4) + each(6, k => ln(`M0 0L${(Math.cos(k * 1.047) * 31).toFixed(1)} ${(Math.sin(k * 1.047) * 31).toFixed(1)}`, 1.6))}</g>` + ln('M36-40L18 0M36-40L54 0M-6-34H30', 3, '#7a5a3a') + maid(-28, 0, 1, ['#8c4a5e', '#a8703f', '#5f7f5a', '#6a5a86'][i])))
      + pc(re(500, 76, 212, 52), '#fffaf0', 0, 1.6) + each(Math.floor(yarn), i => pc(oval(514 + (i % 10) * 21, 92 + Math.floor(i / 10) * 22, 9, 8), ['#c9d2dc', '#e6c9cf'][i % 2], 1, 1)) + word(606, 66, 'Yarn on the shelf', 16, INK, 'middle') + frame(W, H, 'Fig. 3');
  };
  const say = () => {
    const m = mode === 'cord'; D.$('#ks-n', el).textContent = `Threads woven: ${rows} of ${FULL}. Times the loom had to wait for yarn: ${waited}.`;
    if (rows >= FULL) tell('ks', m ? 'The cloth is done, and the spinners are exhausted.' : 'A piece of cloth, made slowly.', m ? `The loom stood still ${waited} times. Faster weaving is no use without faster spinning, so a prize was offered for a spinning machine. Hargreaves, Arkwright and Crompton answered within fifty years, and then the wheels stopped turning for ever.` : 'The weaver’s two arms are also the measure of the cloth. For anything wider he needs a second man, who stands on the other side and throws it back.');
    else if (yarn < 1) tell('ks', 'No yarn. The loom has to wait.', 'The weaver walks from cottage to cottage and begs for thread. One new machine has made four old ones too slow.');
    else tell('ks', m ? 'One pull, and it flies.' : 'From the right hand to the left.', m ? 'The shuttle runs on little wheels between two boxes. The weaver sits still and jerks a cord. One man can now weave a wide cloth, twice as fast.' : 'He pushes it through with one hand, catches it with the other, and beats the thread down. The women keep up with him quite easily.');
  };
  const go = () => { if (busy || rows >= FULL) return; if (yarn < 1) { if (!busy) { waited++; busy = true; say(); setTimeout(() => { busy = false; }, 900); } return; } busy = true; const a = side, ms = mode === 'cord' ? 230 : 760; stop = D.tween(ms, k => x = a ? 1 - k : k, () => { x = side = 1 - a; rows++; yarn -= 1; busy = false; say(); if (rows >= FULL) { auto = false; D.$('#ks-a', el).textContent = 'Weave without stopping'; } }); };
  D.loop(svg, t => { const d = Math.min(100, t - last); last = t; yarn = Math.min(20, yarn + d / 1000 * 1.25); if (auto) go(); draw(t); });
  const fresh = () => { stop(); busy = false; rows = 0; x = side = 0; yarn = 14; waited = 0; say(); };
  D.$('#ks-t', el).onclick = () => { if (rows >= FULL) fresh(); go(); }; D.$('#ks-a', el).onclick = e => { auto = !auto; if (auto && rows >= FULL) fresh(); e.target.textContent = auto ? 'Stop' : 'Weave without stopping'; };
  D.choose(el, '[data-ks]', v => { mode = v; fresh(); }, 'hand'); draw(0);
};

/* ---------- England: the atmospheric engine ---------- */
D.scenes.engine = el => {
  const W = 760, H = 560;
  lay(el, svgOf('ne', W, H, 'A cutaway of Newcomen’s engine: boiler, cylinder, beam, and a pump in a flooded mine'), `<div class="row">${btn('ne-v', 'Let the steam in', 1)}${btn('ne-c', 'Spray cold water', 1)}</div><div class="row" style="margin-top:12px">${btn('ne-a', 'Tie strings to the valves')}${btn('ne-r', 'Start again')}</div>${talk('ne')}<p id="ne-n" style="margin:0"></p>`,
  'The steam only fills the space. The pushing is done by the weight of the air, about one kilogram on every square centimetre. The first engine had a cylinder 53 centimetres wide. A story says that a lazy boy, Humphrey Potter, was the first to tie strings to the valves, but it was told long afterwards. The mine here fills faster than a real one.');
  const svg = D.$('#ne', el); let y = 1, steam = 0, cold = 0, phase = 'rest', water = 46, strokes = 0, auto = false, last = 0, full = 0, best = 0, flood = false;
  const draw = t => {
    // y = 0: piston up, rod down in the mine. y = 1: piston down, water lifted.
    const a = D.lerp(9, -9, y), py = 190 + y * 104, wl = 540 - water * 1.7;
    svg.innerHTML = leaf(W, H, '#dfe4d6', 'Fig. 4') + pc('M16 330H744V544H16z', '#a48a6c', 2) + pc('M510 330H640V544H510z', '#5a4a42', 3) + `<path d="M512 ${wl}H638V543H512z" fill="#5f9ab0"/>` + ln(`M512 ${wl}q16-5 32 0t32 0 32 0 30 0`, 2.4, '#dff0f2') + (flood ? edged(575, 440, 'Flooded', 26, 'middle', '#fff', '#5a4a42') : '')
      + pc(re(336, 90, 60, 300), BRICK, 4) + pc(re(150, 390, 190, 100), BRICK, 4) + pc(door(245, 490, 90, 60), '#4a3430', 3) + flame(245 + Math.sin(t / 130) * 2, 488, .9 + Math.sin(t / 90) * .06) + pc('M166 390Q160 322 245 318T324 390z', '#d98a5a', 5) + (phase === 'steam' ? each(4, i => `<circle cx="${245 + Math.sin(t / 200 + i) * 5}" cy="${322 - ((t / 12 + i * 12) % 40)}" r="6" fill="#fff" fill-opacity=".8"/>`) : '')
      + pc(re(196, 150, 98, 156), '#fbf4e2', 0, 0) + `<path d="${re(200, py, 90, 304 - py)}" fill="${D.mix('#fffaf0', '#cfe0ea', cold)}"/>` + each(Math.round(steam * 14), i => `<circle cx="${210 + (i * 37 + t / 14) % 72}" cy="${py + 14 + ((i * 29 + t / 20) % Math.max(8, 290 - py))}" r="5" fill="#fff" stroke="${INK}" stroke-opacity=".35"/>`) + (cold > .05 ? each(12, i => ln(`M${206 + i * 7} ${py + 16 + ((i * 23 + t / 3) % Math.max(10, 278 - py))}v9`, 2, '#4f8fae')) : '')
      + pc(re(190, 146, 10, 162) + re(290, 146, 10, 162) + re(190, 304, 110, 12), BRASS, 5) + pc(re(200, py - 12, 90, 14), '#7a8796', 4) + ln(`M245 ${py - 12}V${96 + Math.sin(a * .01745) * 128 * -1 + 8}`, 6, '#5a4636') + (phase === 'down' ? each(5, i => ln(`M${212 + i * 17} ${py - 58}V${py - 22}m-6-9l6 9 6-9`, 3, '#9c2f4c')) + edged(188, py - 40, 'air', 20, 'end', '#9c2f4c') : '')
      + `<g transform="translate(366 88) rotate(${(-a).toFixed(2)})">${pc('M-150-14H224L240 0 224 14H-150L-164 0z', WOOD, 1) + ln('M-150 0H224', 1.4)}</g>` + pc(ci(366, 88, 12), BRASS) + (() => { const e = 88 + Math.sin(-a * .01745) * 210; return ln(`M575 ${e}V${wl > 470 ? 500 : 480}`, 5, '#5a4636') + pc(re(558, 420 - y * 30, 34, 60), '#8a5a3a', 4) + (phase === 'down' ? pc(`M640 344q30 0 44 26v20h-14q0-20-30-24z`, '#7fb8c8', 0, 1.4) : ''); })()
      + pc(re(640, 376, 100, 14), '#7fb8c8', 4, 1.4) + pc(re(60, 170, 60, 60), WOOD, 4) + pc(re(64, 180, 52, 20), '#7fb8c8', 0, 1) + ln('M120 210Q160 220 192 292', 4, cold > .05 ? '#4f8fae' : '#7a8796') + (auto ? ln('M330 110Q316 220 300 306M330 110Q230 240 130 212', 1.6, '#9c2f4c') : '') + man(110, 540, 1.3, '#6a5a4a', {hat: '#3a2a22'}) + frame(W, H, 'Fig. 4');
  };
  const note = () => D.$('#ne-n', el).textContent = `Strokes: ${strokes}. Water in the mine: ${Math.round(water)} per cent.${full ? ` Last stroke: ${Math.round(full * 100)} per cent of full length.` : ''}`;
  const steamOn = () => { if (flood || phase === 'down') return; phase = 'steam'; tell('ne', 'Steam goes in, and the piston rises.', 'The steam hardly pushes at all. The heavy pump rod on the other side pulls the piston up, and the steam moves into the empty space.'); };
  const spray = () => { if (flood) return; if (steam < .15) { tell('ne', 'Nothing happens.', 'There is no steam under the piston, so the cold water has nothing to do. Let the steam in first.'); return; } full = 1 - y; phase = 'down'; best = y; cold = 1; };
  D.loop(svg, t => {
    const d = Math.min(60, t - last) / 1000; last = t; if (!flood) water = D.clamp(water + d * 2.1, 0, 100);
    if (phase === 'steam') { y = Math.max(0, y - d * .75); steam = 1 - y; if (!y && auto && steam > .98) spray(); }
    if (phase === 'down') { steam = Math.max(0, steam - d * 5); y = Math.min(1, y + d * 2.1); if (y >= 1) { phase = 'rest'; strokes++; water = Math.max(0, water - full * 10); tell('ne', full > .85 ? 'A full stroke. The mine is a little drier.' : 'Too early. A short stroke.', full > .85 ? 'The splash turned the steam back into a few drops, and left almost nothing under the piston. The whole sky leaned on it, and water came up at the other end.' : 'The piston had not reached the top. Wait until the rod on the right is all the way down, and then spray.'); note(); if (auto) setTimeout(() => auto && steamOn(), 250); } }
    else cold = Math.max(0, cold - d * 2);
    if (water >= 100 && !flood) { flood = true; auto = false; phase = 'rest'; tell('ne', 'The mine is flooded.', 'The ponies are up, and the owner has gone home to write to Mr Newcomen. Start again, and let the piston rise all the way before you spray.'); btns(); }
    if (Math.floor(t / 500) !== Math.floor((t - d * 1000) / 500)) note(); draw(t);
  });
  const btns = () => { D.$('#ne-a', el).textContent = auto ? 'Work it by hand' : 'Tie strings to the valves'; };
  D.$('#ne-v', el).onclick = steamOn; D.$('#ne-c', el).onclick = spray; D.$('#ne-a', el).onclick = () => { auto = !auto; if (auto) { steamOn(); tell('ne', 'The engine now opens its own valves.', 'The beam pulls a string at the right moment. A machine that keeps its own time does not need a boy, and later it will not need a man.'); } btns(); };
  D.$('#ne-r', el).onclick = () => { y = 1; steam = cold = full = strokes = 0; phase = 'rest'; water = 46; flood = auto = false; btns(); tell('ne', 'The water is rising.', 'Let the steam in, wait until the piston is at the top, and spray. You have about half a minute.'); note(); }; D.$('#ne-r', el).click(); draw(0);
};

/* ---------- Walpole: a rotten borough ---------- */
D.scenes.borough = el => {
  // name, trade, his own mind (1 for you), the money that moves him, moved by beer, your tenant, line
  const V = [
    ['Tom Pike', 'innkeeper', 1, 2, 1, 0, 'I am for whoever drinks here.'], ['Ned Marl', 'tenant farmer', 0, 9, 0, 1, 'My lease is up at Michaelmas.'], ['Sam Rudd', 'cobbler', 0, 3, 1, 0, 'I have six children and no principles.'], ['Mr Quill', 'attorney', 0, 8, 0, 0, 'I never take bribes. I take fees.'], ['Job Thorne', 'tenant miller', 0, 9, 1, 1, 'Your steward spoke to me.'], ['Revd Ashe', 'vicar', 0, 99, 0, 0, 'My conscience is not for sale. It belongs to the other side.'],
    ['Will Dace', 'fisherman', 1, 2, 1, 0, 'I like your face, sir.'], ['Old Hobb', 'thatcher', 0, 3, 1, 0, 'I was paid better in ’22.'], ['Mr Snell', 'grocer', 0, 5, 0, 0, 'I could change my mind for a contract.'], ['Dick Farr', 'tenant smith', 1, 9, 0, 1, 'I would have voted for you anyway.'], ['Dr Bly', 'surgeon', 0, 99, 0, 0, 'Liberty, sir! And I mean it.'],
  ];
  const TOOL = {coin: 'Offer money', beer: 'Pour him beer', rent: 'Mention the rent'}, W = 820, H = 470;
  lay(el, svgOf('mb', W, H, 'Eleven voters in front of the inn at Muddleford', 'role="group"'), `<div class="row">${D.chips(Object.entries(TOOL), 'mb')}</div><p style="margin:12px 0">Choose what to use, then touch a voter.</p><div class="row">${btn('mb-g', 'Hold the poll', 1)}${btn('mb-r', 'Start again')}</div><label style="display:flex;gap:10px;align-items:center;margin-top:12px"><input type="checkbox" id="mb-b" style="width:22px;height:22px"> Give them a secret ballot</label>${talk('mb')}<p id="mb-k" style="margin:0"></p>`,
  'Muddleford is invented, and its methods are not. In 1761 the borough of Sudbury put itself up for sale in a newspaper advertisement. Votes in Britain were called out aloud until the Ballot Act of 1872. Women could not vote, and neither could most men.', 'wide');
  const svg = D.$('#mb', el); let tool = 'coin', purse, beer, got, voted, sure, ballot = false, run = () => {};
  const mine = i => ballot ? V[i][2] === 1 : !!(V[i][2] || got[i]);
  const draw = () => {
    const f = document.activeElement?.dataset?.voter;
    svg.innerHTML = leaf(W, H, '#d9e0da', 'Fig. 1', 6) + house(40, 250, 150, 130, '#ecd9b4', 0, '#5d7f93', 3, 2) + pc(re(230, 120, 260, 130), '#e6cdb0', 1) + pc('M216 120L360 52 504 120z', '#b5694d', 4) + each(4, i => win(250 + i * 62, 142, 36, 46)) + pc(door(360, 250, 44, 56), '#5a3a2e', 5) + pc(re(500, 96, 66, 44), BRASS, 1) + word(533, 125, 'The Pike', 15) + house(620, 250, 130, 150, '#f1dfc0', 2, '#5d7f93', 3, 2) + pc('M16 250H804V454H16z', '#c4b592', 4)
      + V.map((v, i) => { const x = 74 + (i % 6) * 132 + (i > 5 ? 66 : 0), y = i > 5 ? 434 : 316, k = voted > i ? mine(i) : null, c = k === null ? (sure[i] && !ballot && mine(i) ? '#5f8f7a' : '#a89a88') : k ? '#4f8a6a' : '#a8485a';
        return hot(`data-voter="${i}"`, `${v[0]}, ${v[1]}${got[i] ? ', has had something from you' : ''}`, `<ellipse cx="${x}" cy="${y}" rx="40" ry="9" fill="${INK}" fill-opacity=".18"/>` + man(x, y, .98, c, {hat: i % 3 ? '#2f2a33' : 0, wig: [3, 5, 10].includes(i) ? WIG : 0, hair: ['#6a4630', '#3a2a22', '#a8703f'][i % 3], arm: k !== null && !ballot ? pc('M12-64L32-100l7 4L18-52z', c, 0, 1.4) : undefined}) + (got[i] === 'coin' ? pc(ci(x + 26, y - 34, 8), BRASS, 0, 1.4) : got[i] === 'beer' ? pc(re(x + 20, y - 46, 14, 18), '#e6b85a', 5, 1.4) + pc(re(x + 19, y - 50, 16, 6), '#fff', 0, 1) : got[i] === 'rent' ? pc(re(x + 18, y - 50, 18, 22), PAPER, 4, 1.2) : '') + edged(x, y + 18, v[0], 15, 'middle')); }).join('')
      + (voted ? edged(560, 292, ballot ? 'The box is opened' : '', 18, 'middle') : '') + frame(W, H, 'Fig. 1');
    D.$$('[data-voter]', svg).forEach(g => press(g, () => ask(+g.dataset.voter))); if (f) D.$(`[data-voter="${f}"]`, svg)?.focus();
    D.$('#mb-k', el).textContent = `Your purse: ${purse} guineas. Beer for ${beer} men.${voted ? ` For you: ${V.filter((_, i) => i < voted && mine(i)).length}. Against: ${V.filter((_, i) => i < voted && !mine(i)).length}.` : ''}`;
  };
  const ask = i => {
    if (voted) return; const v = V[i], q = `“${v[6]}”`; if (got[i]) { tell('mb', q, 'He has had his present. Do not spoil him.'); return; } let ok = false, t = '';
    if (tool === 'coin') { if (v[3] > 50) t = 'He puts his hands behind his back. There are always a few like him, and historians are fond of them.'; else if (purse < v[3]) t = `He wants ${v[3]} guineas, and you do not have so many.`; else { purse -= v[3]; ok = true; t = `${v[3]} guineas change hands, for a cabbage that is worth a penny. ${v[2] ? 'He would have voted for you without it.' : 'He finds that he has always admired you.'}`; } }
    if (tool === 'beer') { if (!beer) t = 'The barrel is empty.'; else { beer--; ok = !!v[4]; t = v[4] ? 'He drinks your health all afternoon, and will be carried to the poll.' : 'He thanks you, and gives it to his pig.'; } }
    if (tool === 'rent') { if (v[5]) { ok = true; t = 'You own the roof over his head. You do not need to say anything more, and you do not.'; } else t = 'He does not rent from you. He tells everybody what you tried, and laughs.'; }
    if (ok) got[i] = tool; sure[i] = 1; tell('mb', q, t); draw();
  };
  const reset = () => { run(); purse = 16; beer = 3; got = {}; voted = 0; sure = {}; tell('mb', 'Eleven men choose for everybody.', 'You need six. You have sixteen guineas, one barrel of beer that will do for three men, and a list of your own tenants.'); draw(); };
  D.$('#mb-g', el).onclick = () => { if (voted) return; let n = 0; run(); run = D.tween(3300, k => { const m = Math.min(11, Math.floor(k * 11.01)); if (m > n) { n = voted = m; draw(); } }, () => {
    voted = 11; draw(); const y = V.filter((_, i) => mine(i)).length, win = y > 5, paid = Object.keys(got).length;
    tell('mb', win ? `Elected, by ${y} to ${11 - y}.` : `Beaten, by ${11 - y} to ${y}.`, ballot ? (win ? 'And nobody was bought.' : `${paid ? 'They took what you gave them, thanked you, and voted as they liked. ' : ''}When nobody can see a vote, nobody will pay for it. To win now you must say something that they want to hear, and that is a different profession.`) : win ? `Two members sit in Parliament for Muddleford, and nobody at all for Manchester. You will want your ${16 - purse} guineas back, and a minister knows how to help you. Now try it with a secret ballot.` : 'Look for the men who come cheap, use the beer on those who drink, and remember who lives in your cottages.');
  }); };
  D.$('#mb-r', el).onclick = reset; D.$('#mb-b', el).onchange = e => { ballot = e.target.checked; voted = 0; run(); tell('mb', ballot ? 'The votes will be written, folded, and put into a box.' : 'Every man will call out his vote in front of you.', ballot ? 'You may still give presents. You will never know what they bought.' : 'Your steward stands beside him with a notebook.'); draw(); };
  D.choose(el, '[data-mb]', v => tool = v, 'coin'); reset();
};
