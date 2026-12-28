'use strict';
// Book 8 scenes: the map, and chapters 1 to 4.
const ink8 = Object.fromEntries(BOOK.chapters.map(c => [c.id, c.field]));
const INK = '#1b1020', GOLD = '#f2c14e', IVORY = '#fff3d8', BLUE = '#23357f', RED = '#b8322a', GREEN = '#1f6b4f', WOOD = '#7a3f26', STEEL = '#aeb6bf', EBONY = '#2a1a22';
// The inlay drawing comes from the opening journey: pc is one piece held by a gold wire.
const {pc, ln, at, ci, re, door, panes, sun, scroll, cone, ball, poplar, tree, man, lady, flame, ship, house, jet, dish, WIRE} = D.inlay;
const svgOf = (id, w, h, label, extra = '') => `<svg id="${id}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" ${extra}></svg>`;
const each = (n, g) => Array.from({length: n}, (_, i) => g(i)).join('');
// The usual layout: a picture on the left, controls and an explanation on the right, a note below.
const lay = (el, pic, side, note, wide = '') => { el.innerHTML = `<div class="split"><div class="pic ${wide}">${pic}</div><div>${side}</div></div><p class="fine">${note}</p>`; };
const talk = id => `<div aria-live="polite" style="margin-top:16px"><p class="say" id="${id}-s"></p><p id="${id}-p"></p></div>`;
const tell = (id, a, b = '') => { D.$(`#${id}-s`).textContent = a; D.$(`#${id}-p`).textContent = b; };
const word = (x, y, t, s = 18, c = INK, a = 'middle', w = 700) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="${w}" text-anchor="${a}" style="fill:${c}">${t}</text>`;
// Words with a pale edge, for names on a busy picture.
const edged = (x, y, t, s = 17, a = 'start', c = INK, e = '#fff') => `<text x="${x}" y="${y}" font-size="${s}" font-weight="700" text-anchor="${a}" style="fill:${c};paint-order:stroke;stroke:${e};stroke-width:4px;stroke-linejoin:round">${t}</text>`;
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
// The rim of the cabinet: dark wood, two brass lines and a scroll in each corner.
const rim = (w, h, c = '#5a1d1a') => `<path d="M0 0H${w}V${h}H0zM16 16V${h - 16}H${w - 16}V16z" fill="${c}" fill-rule="evenodd"/><path d="${re(16, 16, w - 32, h - 32)}" fill="none" stroke="${WIRE}" stroke-width="2.4"/>` + [[1, 1], [-1, 1], [1, -1], [-1, -1]].map(([a, b]) => `<g transform="translate(${a > 0 ? 4 : w - 4} ${b > 0 ? 4 : h - 4}) scale(${a} ${b})"><path d="M0 0H50Q44 14 28 14 14 14 14 28 14 44 0 50z" fill="${GOLD}"/><circle cx="17" cy="17" r="6" fill="${c}"/></g>`).join('');
const back = (w, h, c, d = c) => { const i = 'bk' + c.slice(1) + d.slice(1) + h; return `<defs><linearGradient id="${i}" x2="0" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="${d}"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#${i})"/>`; };

/* ---------- Map ---------- */
D.scenes.atlas = el => {
  const civ = [
    ['sunrise', 'Paris', 'paris', 1648, 1683], ['versailles', 'Versailles', 'versailles', 1682, 1715], ['portroyal', 'Rouen', 'rouen', 1648, 1662], ['huguenots', 'Nîmes', 'nimes', 1681, 1704], ['racine', 'Grignan', 'grignan', 1669, 1696], ['vermeer', 'Delft', 'delft', 1653, 1675],
    ['cromwell', 'Dunbar', 'dunbar', 1649, 1658], ['restoration', 'London', 'london', 1660, 1714], ['glorious', 'Torbay', 'torbay', 1686, 1694], ['swift', 'Dublin', 'dublin', 1696, 1715], ['peter', 'St Petersburg', 'petersburg', 1703, 1715], ['vienna', 'Vienna', 'vienna', 1679, 1699], ['south', 'Cremona', 'cremona', 1680, 1715],
    ['zevi', 'Constantinople', 'constantinople', 1665, 1668], ['bayle', 'Rotterdam', 'rotterdam', 1681, 1706], ['newton', 'Woolsthorpe', 'woolsthorpe', 1665, 1667], ['locke', 'Oxford', 'oxford', 1652, 1684], ['spinoza', 'Amsterdam', 'amsterdam', 1652, 1677], ['leibniz', 'Hanover', 'hanover', 1676, 1715], ['sunset', 'Malplaquet', 'malplaquet', 1701, 1713],
  ];
  const trips = [
    [1654, 'stockholm', 'rome', 'Christina rides to Rome in men’s boots'], [1658, 'lyon', 'paris', 'Molière comes home after thirteen years on the road'], [1660, 'hague', 'dover', 'Charles II goes home to be king'], [1666, 'constantinople', 'edirne', 'Sabbatai Zevi is brought before the sultan'], [1672, 'versailles', 'utrecht', 'Louis marches into the Dutch Republic'], [1676, 'paris', 'hague', 'Leibniz calls on Spinoza on his way home'],
    [1683, 'krakow', 'vienna', 'Sobieski marches to Vienna'], [1685, 'nimes', 'berlin', 'Huguenots walk to Berlin'], [1688, 'hellevoetsluis', 'torbay', 'William sails on an east wind'], [1697, 'moscow', 'amsterdam', 'Peter goes to learn carpentry'], [1700, 'versailles', 'madrid', 'A grandson of Louis leaves to be king of Spain'], [1704, 'hague', 'blenheim', 'Marlborough marches to the Danube'], [1708, 'altranstadt', 'poltava', 'Charles XII walks into Russia'], [1714, 'hanover', 'london', 'A new king of England arrives, who speaks German'],
  ];
  const off = {paris: [12, -8], versailles: [-14, 12, 'end'], rouen: [-14, 0, 'end'], nimes: [-14, 12, 'end'], grignan: [14, 4], delft: [-14, 0, 'end'], dunbar: [14, 0], london: [-2, 24, 'end'], torbay: [-14, 6, 'end'], dublin: [-14, 4, 'end'], petersburg: [14, 4], vienna: [14, 4], cremona: [14, 6], constantinople: [14, 8], rotterdam: [12, 16], woolsthorpe: [12, -6], oxford: [-14, 0, 'end'], amsterdam: [12, -10], hanover: [14, 4], malplaquet: [14, 10]};
  D.atlas(el, {P: MAP.pts, civ, trips, off, colors: ink8, min: 1648, max: 1715, start: 1683, box: [130, 30, 970, 610], land: 'land-8.svg', look: .36, label: 'Map of Europe from Dublin to Moscow', bend: () => .16, fade: 6, gap: 5, grow: 4, say: 'Important now', none: 'A child is king of France, and his capital is about to rise.',
    note: 'Spans are approximate and show when each place matters most in this book. Lines join the first and last place of a journey, not the road itself. Milton, Molière, the scientists and the last chapter have no glow of their own, since London and Paris were theirs.'});
  D.$('#map-y', el).step = 1;
};

/* ---------- The king: follow the money ---------- */
D.scenes.tax = el => {
  // what it costs each leak, and who will hate you
  const R = {
    books: ['Make them show their books', 'Tax collectors must keep one ledger of what comes in and one of what goes out, and the king reads the summary.', [-7, -4, 0], 'The financiers'],
    court: ['Put the financiers on trial', 'A special court asks how they grew so rich, and they pay back a part of it.', [-5, 0, -4], 'Everybody who has lent the king money'],
    offices: ['Sell fewer posts', 'Clerks who bought their places are paid off, and there are fewer hands for the money to pass through.', [0, -5, 0], 'The middle classes, who had hoped to buy one'],
    nobles: ['Hunt for false nobles', 'Nobles pay no land tax, so thousands of rich people had invented a grandfather. Now they must prove him.', [-2, -1, 0], 'A good many barons'],
    debts: ['Pay lenders five in the hundred', 'Old loans at high interest are cut down, or simply refused.', [0, 0, -7], 'Widows and lenders in Paris, who march in the street'],
    fair: ['Tax the nobles and the Church as well', 'It would be the end of the problem. You put it to the king.', [0, 0, 0], 'The king himself. He says no'],
  };
  lay(el, svgOf('tx', 760, 560, 'Coins run from the villages along a channel, leak into three basins, and the rest reach the king’s treasury'), `<div class="row">${Object.keys(R).map(k => `<button type="button" data-tx="${k}" aria-pressed="false">${R[k][0]}</button>`).join('')}</div><div class="row" style="margin-top:12px">${btn('tx-go', 'Send another hundred livres', 1)}</div>${talk('tx')}`,
    'The first figure is historical: in 1661 the French paid about eighty-five million livres, and some thirty-two million reached the king. By the end of the 1660s the share that arrived was about two thirds. How much each reform saved is our own simple model.');
  const svg = D.$('#tx', el), on = new Set(), base = [28, 13, 22], N = ['Collectors', 'Offices', 'Lenders'], BX = [250, 400, 550]; let k = 1, stop = () => {}, leak = base, told = '';
  const r = D.rand(1661), jig = Array.from({length: 100}, () => [r(), r(), r()]);
  const sum = () => { leak = base.map((b, i) => Math.max(3, b + [...on].reduce((s, q) => s + R[q][2][i], 0))); };
  const draw = () => {
    const ends = []; leak.forEach((n, i) => { for (let j = 0; j < n; j++) ends.push(i); }); while (ends.length < 100) ends.push(3);
    const order = Array.from({length: 100}, (_, i) => ends[(i * 37) % 100]), seen = [0, 0, 0, 0]; let coins = '';
    order.forEach((d, i) => {
      const n = seen[d]++, s = D.clamp(k * 1.9 - i * .009, 0, 1), path = d < 3 ? BX[d] : 690, x0 = 104 + jig[i][0] * 40, y0 = 236 + jig[i][1] * 8;
      const along = D.clamp(s * 1.5, 0, 1), fall = D.clamp(s * 1.5 - 1, 0, .5) * 2, cx = D.lerp(x0, path, along), cy = y0 + (cx - 104) * .05;
      const px = (d < 3 ? BX[d] - 34 : 640) + (n % 5) * 17, py = (d < 3 ? 470 : 474) - Math.floor(n / 5) * (d < 3 ? 13 : 15);
      if (s > 0 || k === 1) coins += `<ellipse cx="${D.lerp(cx, px, fall).toFixed(1)}" cy="${D.lerp(cy, py, fall * fall).toFixed(1)}" rx="9" ry="6" fill="${GOLD}" stroke="#8a5a1a" stroke-width="1.4"/>`;
    });
    const got = seen[3], show = k >= 1;
    svg.innerHTML = back(760, 560, '#8fc4e6', '#f8ecc6') + pc('M0 560V300Q200 250 380 300T760 310V560z', '#8fb56a', 0) + each(4, i => at(40 + i * 34, 214 + (i % 2) * 12, .62, house(-30, 0, 60, 46, ['#e9d7ac', '#d9b98a'][i % 2]))) + at(60, 268, .7, man(0, 0, 1, '#8a7a5a', '#6a4a2a') + man(44, 6, 1, '#6a5a4a', '#8a6a3a')) +
      pc('M92 226L700 256V286L92 252z', '#d9c48f') + pc('M96 232L696 262V276L96 246z', '#5a93a8', 1) + BX.map((x, i) => pc(`M${x - 48} 400H${x + 48}V484H${x - 48}z`, ['#7a2418', '#5a3a6a', '#33447f'][i]) + pc(re(x - 7, 268, 14, 26), '#5a93a8', 1) + word(x, 512, N[i], 19) + (show ? word(x, 536, String(leak[i]), 24) : '')).join('') +
      pc('M626 380H746V488H626z', '#5a1d1a') + sun(686, 344, .5) + word(686, 512, 'The king', 19) + (show ? word(686, 536, String(got), 26) : '') + coins + rim(760, 560);
  };
  const go = () => { stop(); sum(); k = 0; const n = 100 - leak.reduce((a, b) => a + b); draw(); stop = D.tween(3200, t => { k = t; draw(); }, () => { k = 1; draw(); }); return n; };
  const speak = () => { const n = go(); tell('tx', `${n} of 100 livres reach the king.`, told || (on.size ? '' : 'The rest has stuck to somebody’s fingers on the way. All of it was paid by peasants, since nobles and priests did not pay the land tax.')); };
  D.$$('[data-tx]', el).forEach(b => b.onclick = () => {
    const q = b.dataset.tx;
    if (q === 'fair') { told = 'The king listens, and says that he shall see. Everyone who could make this reform is a noble or a bishop. Marshal Vauban will propose it in 1707, and his book will be condemned. It will take a revolution.'; b.disabled = true; keep(D.$('#tx-go', el)); }
    else { on.has(q) ? on.delete(q) : on.add(q); b.setAttribute('aria-pressed', on.has(q)); told = on.has(q) ? `${R[q][1]} Who hates you for it? ${R[q][3]}.` + (on.size === 5 ? ' You have done nearly everything that Colbert did, and you have five sets of enemies. When he died, they had to bury him at night.' : '') : 'You take it back. The channel starts to leak again.'; }
    speak();
  });
  D.$('#tx-go', el).onclick = () => { told = ''; speak(); };
  sum(); draw(); tell('tx', '37 of 100 livres reach the king.', 'The rest has stuck to somebody’s fingers on the way. All of it was paid by peasants, since nobles and priests did not pay the land tax.');
};

/* ---------- The king: locks ---------- */
D.scenes.canal = el => {
  // pool, lock, pool, lock, pool (the summit), lock, pool. A lock is as high as one of its neighbours.
  const X = [20, 140, 270, 390, 520, 660, 790, 900], Y = [430, 0, 330, 0, 230, 0, 330], names = ['the valley of Toulouse', 'the first lock', 'the middle pool', 'the second lock', 'the summit', 'the third lock', 'the road to the sea'];
  lay(el, svgOf('cn', 920, 560, 'A canal that climbs a hill by locks, with a barge, a horse and a lake above the summit'), `<div class="row">${btn('cn-f', 'Fill the lock')}${btn('cn-e', 'Empty the lock')}${btn('cn-g', 'Sail on', 1)}${btn('cn-l', 'Open the lake')}</div>${talk('cn')}`,
    'The Canal du Midi climbs fifty-seven metres from Toulouse and then goes down a hundred and ninety to the sea. It had about seventy-five locks when it opened, and we have drawn three. Riquet’s lake at Saint-Ferréol still feeds it.', 'wide');
  const svg = D.$('#cn', el), lock = {1: 0, 3: 0, 5: 1}; let at0 = 0, x = 80, summit = 3, used = 0, stop = () => {}, busy = false, by, won = false;
  const near = i => ({1: [430, 330], 3: [330, 230], 5: [330, 230]})[i], level = i => i % 2 ? D.lerp(near(i)[0], i === 1 ? 330 : 230 + (3 - summit) * 9, lock[i]) : i === 4 ? 230 + (3 - summit) * 9 : Y[i];
  const draw = () => {
    const L = X.slice(0, 7).map((_, i) => level(i)), lake = D.clamp(1 - used * .1, .2, 1);
    svg.innerHTML = back(920, 560, '#9fd0e6', '#fbeec8') + pc('M0 560V400Q120 300 280 300T540 190 760 250 920 330V560z', '#a9bf72', 0) + pc('M430 176Q500 40 640 60T920 170V270H430z', '#8aa65e', 0) + pc(`M590 ${96 + (1 - lake) * 30}Q700 ${78 + (1 - lake) * 26} 850 ${104 + (1 - lake) * 30}L800 150H640z`, '#4a9ac0') + pc('M640 150H800L786 172H654z', '#d9c48f') + word(720, 82, 'Riquet’s lake', 18) + ln('M690 172Q650 200 600 214', 7, busy === 'lake' ? '#4a9ac0' : '#b9b08a') + [40, 86, 330, 850].map((q, i) => poplar(q, [404, 398, 292, 300][i], .5)).join('') +
      L.map((l, i) => { const a = X[i], b = X[i + 1], bed = (i % 2 ? near(i)[0] : Y[i]) + 62; return pc(`M${a} ${bed + 26}V${i % 2 ? near(i)[1] - 18 : Y[i] - 18}H${b}V560H${a}z`, i % 2 ? '#e2cc9a' : '#d9b98a', 0) + `<rect x="${a + 5}" y="${l}" width="${b - a - 10}" height="${bed - l}" fill="#3f8fb4"/><path d="M${a + 5} ${l}H${b - 5}" stroke="#dff2f6" stroke-width="3"/>`; }).join('') +
      X.slice(1, 7).map((g, i) => { const l = i + 1, k = i % 2 ? l - 1 : l, low = near(k)[0] + 62, top = near(k)[1] - 24, open = Math.abs(level(i) - level(i + 1)) < 2; return open ? pc(re(g - 5, top, 10, 14), GOLD, 1) : pc(re(g - 6, top, 12, low - top), '#5a2a1a', 1.4) + ln(`M${g - 26} ${top}H${g + 26}`, 6, '#5a2a1a'); }).join('') +
      at(x, by ?? L[at0], .8, pc('M-60-16H60L48 14H-48z', '#7a2f22') + pc('M-26-16v-24H30v24z', IVORY) + pc('M-32-40H36l-8-10h-52z', BLUE) + ln('M46-16v-34', 4, INK) + pc('M46-50l24 7-24 7z', RED, 1)) + word(470, 540, `Water let down from the hill: ${used} ${used === 1 ? 'lockful' : 'lockfuls'}`, 20) + rim(920, 560);
  };
  const ahead = () => at0 % 2 ? at0 : at0 + 1, B = k => D.$(`#cn-${k}`, el);
  const say = () => {
    B('g').textContent = at0 === 6 ? 'Go round again' : 'Sail on'; const q = ahead(), flat = at0 < 6 && Math.abs(level(at0) - level(at0 + 1)) < 2;
    if (at0 === 6) tell('cn', 'Down again, and on to the sea.', `You have carried a barge over a hill with your two hands. It took ${used} lockfuls of water, and all of them came from the top and ran away downhill. That is the whole difficulty, and it is why Riquet began with a lake.`);
    else if (summit < 1.5) tell('cn', 'The barge scrapes the bottom.', 'Every boat takes water from the top of the hill, whichever way it goes. The summit is running dry. Open the lake.');
    else tell('cn', `The barge is in ${names[at0]}.`, flat ? 'The water is level, so the gates will open. Sail on.' : at0 % 2 ? 'You are in the box, with the gates shut behind you. Change the level until it is the same as in front of you.' : `The water in ${names[q]} stands at another height, so the gates will not move. Change it first.`);
  };
  const run = (ms, fn, end) => { stop(); busy = busy || true; stop = D.tween(ms, t => { fn(t); by = null; draw(); }, () => { busy = false; draw(); end?.(); say(); }); };
  const fill = v => () => { const i = ahead(), a = lock[i]; if (busy || at0 === 6) return; if (a === v) return tell('cn', v ? 'It is full already.' : 'It is empty already.', 'Sail on if the water is level on both sides of the gate.'); if (v) { used++; if (i !== 1) summit -= .5; } run(1500, t => { lock[i] = D.lerp(a, v, t); }); };
  B('f').onclick = fill(1); B('e').onclick = fill(0);
  B('g').onclick = () => {
    if (busy) return;
    if (at0 === 6) { at0 = 0; x = 80; lock[1] = lock[3] = 0; lock[5] = 1; summit = 3; used = 0; draw(); follow(svg, 0); return say(); }
    if (Math.abs(level(at0) - level(at0 + 1)) >= 2) return tell('cn', 'The gates do not move.', 'There is more water on one side than on the other, and it is leaning on the gate with the weight of several tons. No horse can pull against that. Make the water level, and a child can push it.');
    if (summit < 1.5 && at0 >= 3 && at0 <= 5) return say();
    const a = x, b = (X[at0 + 1] + X[at0 + 2]) / 2; at0++; run(1300, t => { x = D.lerp(a, b, t); follow(svg, x / 920); });
  };
  B('l').onclick = () => { if (busy) return; if (summit > 2.9) return tell('cn', 'The summit is full.', 'Keep the lake for August, when it has not rained for weeks.'); const s = summit; busy = 'lake'; run(1400, t => { summit = D.lerp(s, 3, t); }); };
  draw(); say(); follow(svg, 0);
};

/* ---------- Versailles: the mirrored garden ---------- */
D.scenes.parterre = el => {
  lay(el, `<canvas id="pa" role="img" aria-label="A garden plan that is the same on both sides of a middle path" style="cursor:crosshair;touch-action:none"></canvas>`, `<div class="row">${D.chips([['hedge', 'Box hedge'], ['flower', 'Flowers'], ['water', 'Water'], ['trees', 'Clipped trees']], 'pa')}</div><div class="row" style="margin-top:12px">${btn('pa-m', 'Let Le Nôtre draw')}${btn('pa-w', 'See it from the window', 1)}${btn('pa-c', 'Clear')}</div>${talk('pa')}`,
    'Le Nôtre’s patterns were made to be seen from the first floor, where the king lived. He stretched the far ones, so that they did not look squashed. If you use a keyboard, let Le Nôtre draw for you, one ornament at a time.');
  const cv = D.$('#pa', el), W = 760, H = 640, CX = 380; let tool = 'hedge', S = [], cur = null, tilt = 0, stop = () => {}, n = 0, grow = 1;
  // From the plan to what the king saw: far things move up and shrink.
  const see = (x, y) => { const d = D.clamp((H - y) / H, 0, 1), z = 1 / (1 + d * 2.6), px = CX + (x - CX) * z * 1.5, py = 250 + 390 * (z - 1 / 3.6) / (1 - 1 / 3.6); return [D.lerp(x, px, tilt), D.lerp(y, py, tilt), D.lerp(1, z * 1.5, tilt)]; };
  const paint = sheet(cv, W, H, g => {
    g.fillStyle = tilt > 0 ? D.mix('#d9c48f', '#9fd0e6', tilt) : '#d9c48f'; g.fillRect(0, 0, W, H);
    if (tilt > 0) { g.globalAlpha = tilt; g.fillStyle = '#fbeec8'; g.fillRect(0, 150, W, 110); g.fillStyle = '#5f8a50'; g.beginPath(); g.moveTo(0, 226); for (let i = 0; i <= 20; i++) g.lineTo(i * 38, 226 - Math.abs(Math.sin(i * 1.7)) * 16 - Math.abs(i - 10) * 3); g.lineTo(W, 262); g.lineTo(0, 262); g.fill(); g.fillStyle = '#4a9ac0'; g.beginPath(); g.moveTo(366, 206); g.lineTo(394, 206); g.lineTo(420, 252); g.lineTo(340, 252); g.fill(); g.globalAlpha = 1; }
    const quad = (x0, y0, x1, y1, c) => { g.fillStyle = c; g.beginPath(); for (const [x, y] of [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]) { const p = see(x, y); g.lineTo(p[0], p[1]); } g.fill(); };
    quad(-400, 0, W + 400, H, '#d9c48f'); for (const a of [-1, 1]) for (const [y0, y1] of [[24, 300], [340, 616]]) { quad(CX + a * 40, y0, CX + a * 356, y1, '#7fae5f'); quad(CX + a * 50, y0 + 10, CX + a * 346, y1 - 10, '#ead9a8'); }
    const all = cur ? [...S, cur] : S;
    all.forEach((s, si) => { for (const a of [1, -1]) {
      const m = si === S.length - 1 ? Math.ceil(s.p.length * grow) : s.p.length, P = s.p.slice(0, m).map(([x, y]) => see(CX + a * (x - CX), y)); if (!P.length) continue;
      if (s.t === 'hedge' || s.t === 'water') { for (const [dw, c, up] of s.t === 'water' ? [[16, IVORY, 0], [11, '#4a9ac0', 0]] : [[9, '#174a34', 0], [8, '#2f7d4f', 5]]) { g.strokeStyle = c; g.lineCap = g.lineJoin = 'round'; for (let i = 1; i < P.length; i++) { g.lineWidth = dw * P[i][2]; g.beginPath(); g.moveTo(P[i - 1][0], P[i - 1][1] - up * tilt * P[i - 1][2]); g.lineTo(P[i][0], P[i][1] - up * tilt * P[i][2]); g.stroke(); } if (P.length < 2) { g.fillStyle = c; g.beginPath(); g.arc(P[0][0], P[0][1], dw * .7, 0, 7); g.fill(); } } }
      else { let last = null; P.forEach((p, i) => { const step = (s.t === 'trees' ? 46 : 15) * p[2]; if (last && Math.hypot(p[0] - last[0], p[1] - last[1]) < step) return; last = p; const z = p[2];
        if (s.t === 'flower') { g.fillStyle = ['#d9433a', '#f7f0dc', '#e87a9a', '#f2c14e'][i % 4]; for (let q = 0; q < 5; q++) { g.beginPath(); g.arc(p[0] + 4 * z * Math.sin(q * 1.257), p[1] - 4 * z * Math.cos(q * 1.257), 3.4 * z, 0, 7); g.fill(); } g.fillStyle = '#7a3f26'; g.beginPath(); g.arc(p[0], p[1], 2 * z, 0, 7); g.fill(); }
        else { const h = D.lerp(16, 62 * z, tilt), w = 15 * z; g.fillStyle = '#1f6b4f'; g.strokeStyle = WIRE; g.lineWidth = 1.5; g.beginPath(); if (tilt < .5) g.arc(p[0], p[1], w, 0, 7); else { g.moveTo(p[0] - w, p[1]); g.lineTo(p[0], p[1] - h); g.lineTo(p[0] + w, p[1]); g.closePath(); } g.fill(); g.stroke(); } }); }
    } });
    if (tilt > .6) { g.globalAlpha = (tilt - .6) / .4; g.fillStyle = '#5a1d1a'; g.fillRect(0, 0, 34, H); g.fillRect(W - 34, 0, 34, H); g.fillRect(0, 0, W, 26); g.fillRect(0, H - 34, W, 34); g.strokeStyle = WIRE; g.lineWidth = 3; g.strokeRect(34, 26, W - 68, H - 60); g.globalAlpha = 1; }
  });
  const M = [() => ['hedge', 90, t => [470 + 90 * t + 40 * (1 - t) * Math.sin(t * 15), 580 - 200 * t + 40 * (1 - t) * Math.cos(t * 15)]], () => ['flower', 80, t => [560 + 70 * Math.cos(t * 6.283), 470 + 60 * Math.sin(t * 6.283)]], () => ['hedge', 120, t => { const a = t * 12.6, r = 12 + 60 * t; return [580 + r * Math.cos(a), 160 + r * Math.sin(a)]; }], () => ['water', 60, t => [560 + 62 * Math.cos(t * 6.3) + 20 * Math.cos(t * 12.6), 470 + 38 * Math.sin(t * 6.3)]], () => ['trees', 80, t => [450 + 260 * Math.min(1, t * 1.6), t < .62 ? 320 : 320 + (t - .62) * 700]], () => ['flower', 90, t => [440 + 260 * t, 60 + 26 * Math.sin(t * 19)]], () => ['trees', 60, t => [436, 40 + 570 * t]]];
  const look = v => { stop(); const a = tilt; D.$('#pa-w', el).textContent = v ? 'Back to the plan' : 'See it from the window'; stop = D.tween(1600, t => { tilt = D.lerp(a, v, t); paint(); }); };
  D.choose(el, '[data-pa]', v => { tool = v; }, 'hedge');
  cv.onpointerdown = e => { if (tilt > .5) { look(0); return; } cv.setPointerCapture(e.pointerId); cur = {t: tool, p: [spot(e, cv, W, H)]}; paint(); };
  cv.onpointermove = e => { if (cur) { cur.p.push(spot(e, cv, W, H)); paint(); } };
  cv.onpointerup = cv.onpointercancel = () => { if (cur) { S.push(cur); cur = null; grow = 1; paint(); tell('pa', 'The other half drew itself.', 'One line in a French garden is always two. The king’s window stands exactly above the middle, so only one person sees it as it was meant.'); } };
  const auto = () => { const [t, m, f] = M[n++ % M.length](); S.push({t, p: Array.from({length: m}, (_, i) => f(i / (m - 1)))}); stop(); tilt = tilt > .5 ? 1 : 0; stop = D.tween(1100, k => { grow = k; paint(); }); };
  D.$('#pa-m', el).onclick = () => { auto(); tell('pa', 'Le Nôtre adds an ornament.', 'He had learned drawing among painters. He was a gardener’s son, and the only man at court who is known to have embraced the king.'); };
  D.$('#pa-c', el).onclick = () => { S = []; n = 0; paint(); look(0); tell('pa', 'Gravel and grass.', 'Draw on one side of the path.'); };
  D.$('#pa-w', el).onclick = () => { const v = tilt < .5; look(v ? 1 : 0); tell('pa', v ? 'This is what the king saw.' : 'This is what the gardener saw.', v ? 'Everything runs to one point on the horizon, and the walk ends in water and light. If you stood anywhere else, it would be a little crooked.' : 'Draw some more.'); };
  auto(); auto(); auto(); stop(); grow = 1; paint(); tell('pa', 'Draw on one side of the path.', 'The other side will follow. Choose hedges, flowers, water or trees.');
};

/* ---------- Versailles: the king's day ---------- */
D.scenes.rising = el => {
  // hour, what, where, king's place, who may be there: 0 the few with a key, 1 the court, 2 anybody with a hat and a sword
  const T = [
    [7.5, 'The palace is up, and he is not', 'Stable boys, cooks and pages have been at work for two hours. A valet who sleeps at the foot of the bed folds up his own blanket.', 'bed', 0], [8.5, 'Sire, it is time', 'The first valet draws the curtain. The doctor and the old nurse come in, and she kisses him.', 'bed', 0], [9, 'The great rising', 'He is shaved, and drinks some broth. The master of the wardrobe pulls off the nightshirt by the right sleeve, and a valet by the left. A prince hands him the day shirt, warmed.', 'dress', 1],
    [10, 'Mass', 'He walks through the Hall of Mirrors. Anyone may stand there and whisper a request as he goes by. He says that he shall see.', 'walk', 2], [11, 'The council', 'He works with four or five ministers. No prince of the blood and no bishop is among them.', 'desk', 0], [13, 'Dinner, alone at a small table', 'He eats with his fingers, and very well. Gentlemen stand and watch him do it.', 'table', 1],
    [14.5, 'The hunt, or the garden', 'He shoots, rides, or walks among his fountains with a cane. He goes out in every weather, and sits by open windows. Everyone else has a cold.', 'garden', 2], [18, 'Letters, and Madame de Maintenon', 'He signs, reads reports and works with one minister in her room, while she sews beside the fire.', 'desk', 0], [19.5, 'Evening in the state rooms', 'On three evenings a week there are billiards, cards and music. He knows who is missing.', 'walk', 1],
    [22, 'Supper in public', 'He eats with his family behind a table, with their backs to the fire. Hundreds file past to see it.', 'table', 2], [23.5, 'The going to bed', 'The rising is played backwards. One lord is chosen to hold a candlestick with two candles. People talk about it for weeks.', 'bed', 1], [24.5, 'Quiet', 'He goes to say good night to his dogs, and feeds them himself. It is the one part of the day that has no audience.', 'dogs', 0],
  ];
  const WHO = {duke: ['A duke with a key', 0, 'You have been let in with the first group. It costs you your sleep, and you would not sell it for a province.'], marquis: ['A marquise from the country', 1, 'You are of the court, and are let in when the doors are opened to it.'], visitor: ['A visitor with a hired sword', 2, 'Any decently dressed man may walk in. If you have no sword, you can hire one at the gate.']};
  lay(el, svgOf('ri', 760, 600, 'A clock with a sun on it, and a room at Versailles that changes with the hour'), `${slider('ri-t', 'The hour', 7.5, 24.5, 8.5, .5)}<div class="row" style="margin-top:14px" role="group" aria-label="Who are you?">${D.chips(Object.entries(WHO).map(([k, v]) => [k, v[0]]), 'ri')}</div>${talk('ri')}`,
    'The hours are those of a normal day in the 1680s and 1690s. Saint-Simon said that with an almanac and a watch one could tell, three hundred leagues away, what the king was doing.');
  const svg = D.$('#ri', el), rg = D.$('#ri-t', el); let who = 'duke';
  const king = (x, y, s = 1.5, coat = BLUE) => at(x, y, s, man(0, 0, 1, coat, '#3a2018') + pc('M-13-104q-4-16 13-18 17 2 13 18-6-8-13-8t-13 8z', '#3a2018', .8));
  const crowd = (n, x0, x1, y) => each(n, i => { const x = x0 + (i + .5) * (x1 - x0) / n, c = [RED, GREEN, '#7a5a8a', '#d9a441', '#33447f'][i % 5]; return i % 3 === 1 ? lady(x, y - (i % 2) * 14, 1, c) : man(x, y - (i % 2) * 14, 1, c, ['#4a2c1c', '#8a6a3a', '#e9dcc8'][i % 3]); });
  const wall = each(4, i => pc(re(214 + i * 132, 60, 112, 390), 'none', 1.6) + (i % 2 ? sun(270 + i * 132, 116, .34) : pc(re(232 + i * 132, 84, 76, 100), '#7a4a3a') + at(270 + i * 132, 180, .74, man(0, 0, 1, GREEN)))), nurse = () => at(690, 470, 1.4, lady(0, 0, 1, '#5a5a6a', '#e9dcc8')) + man(400, 474, 1.4, INK, '#8a8a8a') + at(330, 470, 1.4, man(0, 0, 1, '#4a5a9a', '#4a2c1c', '#f0c6a0', ln('M18-54L40-84', 5, '#4a5a9a')));
  const bed = pc(re(420, 200, 220, 26), RED) + pc('M420 226h34v190h-34zM606 226h34v190h-34z', '#c94a3e') + pc(re(440, 340, 180, 84), IVORY) + pc(re(440, 372, 180, 52), '#d9a441') + sun(530, 262, .5) + each(6, i => pc(`M${420 + i * 37} 226h37q-18 26-37 0z`, '#d9a441', 1));
  const S = {
    bed: () => nurse() + bed + at(530, 344, 1, pc(ci(0, 0, 17), '#f0c6a0', 1) + pc('M-20-4q0-24 20-24t20 24q-20-10-40 0z', '#3a2018', 1)), dress: () => bed + king(360, 470, 1.6, IVORY) + ln('M404 372q30-20 50 0', 8, IVORY), walk: () => each(5, i => pc(door(120 + i * 130, 420, 84, 240), '#cfe6ee') + ln(`M${120 + i * 130} 186V420M${80 + i * 130} 260h80M${80 + i * 130} 330h80`, 3)) + king(380, 480, 1.6),
    desk: () => pc(re(330, 380, 260, 20), WOOD) + pc('M350 400h20v70h-20zM550 400h20v70h-20z', WOOD) + each(3, i => pc(re(370 + i * 66, 366, 46, 14), IVORY, 1)) + king(460, 380, 1.4) + pc(re(330, 380, 260, 20), WOOD) + at(620, 470, 1.4, man(0, 0, 1, INK)), table: () => king(400, 420, 1.5) + pc(re(250, 390, 300, 24), IVORY) + pc('M250 414h300l-20 60h-260z', '#e9dcc0') + each(5, i => pc(`M${280 + i * 52} 390a18 7 0 0 1 36 0z`, GOLD, 1)) + flame(270, 384, .5) + flame(530, 384, .5),
    garden: () => pc(re(16, 300, 728, 190), '#8fb56a', 0) + each(6, i => (i % 2 ? cone : ball)(90 + i * 116, 410, 1)) + jet(200, 430, 150, 60) + jet(560, 430, 150, 60) + king(380, 480, 1.6, '#7a4a2a'), dogs: () => pc(re(300, 440, 240, 18), '#8a3a4a') + king(280, 476, 1.5, IVORY) + [360, 420, 480].map((x, i) => at(x, 444, 1, pc('M-22 0q-6-20 10-22h16l8-12 14 4 2 10-12 4v16z', ['#8a5a34', IVORY, '#4a2c1c'][i], 1.2))).join(''),
  };
  const draw = () => {
    const h = +rg.value, i = T.findLastIndex(t => h >= t[0]), e = T[i], may = WHO[who][1] <= e[4], a = (h % 12) * 30, night = h < 8 || h > 20.5, out = e[3] === 'garden';
    svg.innerHTML = back(760, 600, out ? '#8fc4e6' : night ? '#3a2a4a' : '#e9d3a0', out ? '#fbeec8' : night ? '#6a3a3a' : '#d9b070') + (out ? '' : pc(re(16, 470, 728, 114), '#8a5a34', 1) + each(8, j => ln(`M${j * 110} 584L${190 + j * 54} 470`, 1.4)) + (may && !['walk'].includes(e[3]) ? wall : '')) + (may ? S[e[3]]() + (e[4] ? crowd(e[4] === 2 ? 9 : 6, e[3] === 'dress' ? 40 : 40, e[3] === 'dress' ? 300 : 720, 580) : '') :
      each(1, () => pc(re(230, 130, 300, 340), '#7a2418') + pc(re(244, 144, 132, 326) + re(384, 144, 132, 326), IVORY) + each(4, j => pc(re(258 + (j % 2) * 140, 170 + Math.floor(j / 2) * 150, 104, 130), '#e9d7ac', 1)) + sun(380, 300, .7)) + at(190, 560, 1.5, man(0, 0, 1, '#4a5a9a')) + at(590, 560, 1.5, man(0, 0, 1, '#4a5a9a')) + at(390, 570, 1.4, who === 'marquis' ? lady(0, 0, 1, '#d9a441') : man(0, 0, 1, who === 'duke' ? RED : GREEN))) +
      at(110, 112, 1, pc(ci(0, 0, 78), WOOD) + pc(ci(0, 0, 68), IVORY) + sun(0, 0, .62) + each(12, j => `<g transform="rotate(${j * 30})">${ln('M0-66v10', 3, INK)}</g>`) + `<g transform="rotate(${a})">${ln('M0 0V-42', 8, INK)}</g><g transform="rotate(${h % 1 * 360})">${ln('M0 0V-60', 4, INK)}</g>` + pc(ci(0, 0, 6), RED, 1)) + rim(760, 600);
    const hh = Math.floor(h) % 24, mm = h % 1 ? '30' : '00'; D.$('#ri-t-o', el).textContent = `${hh}:${mm}`; rg.setAttribute('aria-valuetext', `${hh}:${mm}, ${e[1]}`);
    tell('ri', may ? e[1] : 'The door stays shut.', may ? `${e[2]} ${WHO[who][2]}` : `Inside: ${e[1].toLowerCase()}. ${WHO[who][0]} must wait in the next room with the others. That is what the rooms are for. You will try again tomorrow.`);
  };
  rg.oninput = draw; D.choose(el, '[data-ri]', v => { who = v; draw(); }, 'duke');
};

/* ---------- Port-Royal: Pascal's machine ---------- */
D.scenes.pascaline = el => {
  lay(el, `<svg id="pn" viewBox="0 0 760 470" role="group" aria-label="A brass box with five wheels, each with a window that shows one digit"></svg>`, `<div class="row">${D.chips([['add', 'Adding windows'], ['sub', 'Subtracting windows']], 'pn')}</div><div class="row" style="margin-top:12px">${btn('pn-a', 'Show me 1654 + 368', 1)}${btn('pn-m', 'Show me 1654 − 642')}${btn('pn-n', 'Ninety-nine and one more')}${btn('pn-0', 'Clear')}</div>${talk('pn')}`,
    'Drag a wheel with your finger, or select it and use the arrow keys. The real wheels only turn one way. To take away, Pascal slid a shutter and showed a second row of digits, in which every number is written as what it lacks to make nines.');
  const svg = D.$('#pn', el), X = i => 100 + i * 140, C = ['Ten thousands', 'Thousands', 'Hundreds', 'Tens', 'Ones']; let val = 0, turn = [0, 0, 0, 0, 0], mode = 'add', stop = () => {}, busy = false, hook = [0, 0, 0, 0, 0], drag = null;
  const digit = i => Math.floor(val / 10 ** (4 - i)) % 10;
  svg.innerHTML = back(760, 470, '#1d3a52', '#122636') + pc(re(24, 60, 712, 350), '#c98a3a') + pc(re(38, 74, 684, 322), '#d9a441') + each(6, i => scroll(60 + i * 116, 388, .62, '#8a5a24')) + each(5, i => `<g class="wh" data-i="${i}" tabindex="0" role="spinbutton" aria-label="${C[i]}" aria-valuemin="0" aria-valuemax="9" style="cursor:grab;touch-action:none">` + pc(ci(X(i), 262, 62), '#8a5a24') + pc(ci(X(i), 262, 54), IVORY) + `<g class="sp">${each(10, k => `<path transform="rotate(${k * 36} ${X(i)} 262)" d="M${X(i)} 250V212" stroke="#8a5a24" stroke-width="7" stroke-linecap="round"/>`)}${pc(ci(X(i), 262, 12), GOLD)}<circle cx="${X(i)}" cy="219" r="6" fill="${RED}"/></g>` + pc(`M${X(i) + 44} 300l22 12-8 12-24-12z`, '#5a3a1a', 1) + '</g>' + pc(re(X(i) - 32, 96, 64, 74), INK) + `<text class="dg" x="${X(i)}" y="152" font-size="54" font-weight="700" text-anchor="middle" style="fill:${IVORY};font-family:var(--display)"></text>` + (i ? `<g class="hk">${pc(`M${X(i) - 84} 186h36v10h-12v16h-12v-16h-12z`, STEEL, 1)}</g>` : '')) + word(380, 46, 'Blaise Pascal’s adding box', 21, GOLD) + rim(760, 470);
  const wh = D.$$('.wh', svg), dg = D.$$('.dg', svg), hk = D.$$('.hk', svg);
  const show = () => { wh.forEach((g, i) => { D.$('.sp', g).setAttribute('transform', `rotate(${turn[i] * 36} ${X(i)} 262)`); g.setAttribute('aria-valuenow', digit(i)); }); dg.forEach((t, i) => { t.textContent = mode === 'add' ? digit(i) : 9 - digit(i); t.style.fill = mode === 'add' ? IVORY : '#ffb0a0'; }); hk.forEach((h, i) => h.setAttribute('transform', `translate(0 ${-hook[i + 1] * 16})`)); };
  // Turns wheel i by one step, and lets the falling hook carry.
  const step = (i, done) => {
    const from = [...turn], carry = [i]; for (let j = i; j > 0 && digit(j) === 9; j--) carry.push(j - 1); const top = carry.at(-1) === 0 && digit(0) === 9;
    val = top && carry.length > i ? (val + 10 ** (4 - i)) % 100000 : (val + 10 ** (4 - i)) % 100000; stop();
    stop = D.tween(carry.length > 1 ? 420 : 190, t => { carry.forEach((j, n) => { const q = D.clamp(t * carry.length - n, 0, 1); turn[j] = from[j] + q; if (n) hook[j + 1] = q < 1 ? q : 0; }); show(); }, () => { carry.forEach(j => { turn[j] = from[j] + 1; }); hook = [0, 0, 0, 0, 0]; show(); done?.(carry.length - 1); });
  };
  const nudge = i => { if (busy) return; busy = true; const was = val; step(i, c => { busy = false; const v = mode === 'add' ? val : 99999 - val; tell('pn', v.toLocaleString('en-GB'), c ? `The wheel passed nine, a hook fell, and ${c === 1 ? 'the next wheel moved' : c + ' wheels moved, one after another'}. Nobody had to remember to carry.` : val < was ? 'All five wheels have come round to nothing.' : 'Turn on. The wheel will take care of the ten.'); }); };
  const feed = (n, then) => { const q = []; String(n).padStart(5, '0').split('').forEach((d, i) => { for (let k = 0; k < +d; k++) q.push(i); }); q.reverse(); const go = () => q.length ? step(q.shift(), go) : then(); go(); };
  const zero = v => { val = v; turn = [0, 1, 2, 3, 4].map(digit); show(); }, win = D.choose(el, '[data-pn]', v => { mode = v; show(); }, 'add');
  const play = f => () => { if (busy) return; busy = true; f(() => { busy = false; }); };
  D.$('#pn-a', el).onclick = play(end => { win('add'); zero(1654); tell('pn', '1,654', 'That is on the wheels. Now dial 368 on top of it.'); feed(368, () => { end(); tell('pn', '1,654 + 368 = 2,022', 'His father could have added that in his head. He had columns of two hundred such numbers, in three coinages.'); }); });
  D.$('#pn-m', el).onclick = play(end => { win('sub'); zero(99999 - 1654); tell('pn', '1,654', 'The second windows show 1,654, and the wheels beneath show 98,345. Now add 642 to the wheels.'); feed(642, () => { end(); tell('pn', '1,654 − 642 = 1,012', 'You added, and the answer went down. A computer still subtracts in very much this way.'); }); });
  D.$('#pn-n', el).onclick = play(end => { win('add'); zero(99); tell('pn', '99', 'Here comes one more.'); feed(1, () => { end(); tell('pn', '99 + 1 = 100', 'This was the hard part. If each wheel pushed the next, five nines in a row would jam. Pascal let a weight do it. Each wheel slowly lifts a hook, and at ten the hook drops.'); }); });
  D.$('#pn-0', el).onclick = play(end => { zero(mode === 'add' ? 0 : 99999); end(); tell('pn', '0', 'Ready.'); });
  wh.forEach((g, i) => {
    const ang = e => { const [x, y] = spot(e, svg, 760, 470); return Math.atan2(x - X(i), 262 - y) * 180 / Math.PI; };
    g.onpointerdown = e => { drag = [i, ang(e), 0]; g.setPointerCapture(e.pointerId); };
    g.onpointermove = e => { if (!drag || drag[0] !== i) return; let d = ang(e) - drag[1]; d -= 360 * Math.round(d / 360); drag[1] = ang(e); drag[2] += d; if (drag[2] > 30) { drag[2] -= 36; drag[3] = 1; nudge(i); } if (drag[2] < -40) { drag[2] = -40; tell('pn', 'It will not go back.', 'A catch holds the wheel. It only turns one way.'); } };
    g.onpointerup = () => { if (drag && !drag[3] && drag[2] > -10) nudge(i); drag = null; }; g.onpointercancel = () => { drag = null; };
    g.onkeydown = e => { if (['ArrowUp', 'ArrowRight', 'Enter', ' '].includes(e.key)) { e.preventDefault(); nudge(i); } };
  });
  zero(1642); tell('pn', '1,642', 'In this year he began to build it. He was nineteen. Turn a wheel.');
};

/* ---------- Port-Royal: the unfinished game ---------- */
D.scenes.points = el => {
  lay(el, svgOf('po', 760, 560, 'A tree of all the ways in which the game could still have gone'), `<div class="row"><button type="button" data-po="a">Anne wins a round</button><button type="button" data-po="b">Blaise wins a round</button>${btn('po-r', 'New game')}</div><div class="row" style="margin-top:12px">${btn('po-t', 'Play it out ten thousand times', 1)}</div>${talk('po')}`,
    'Each player has put in 32 pistoles, and the first to win three rounds takes all 64. Every round is a fair toss. These are the numbers in Pascal’s letter to Fermat of 29 July 1654.');
  const svg = D.$('#po', el); let a = 2, b = 1, sim = null, stop = () => {};
  const p = (x, y) => x >= 3 ? 1 : y >= 3 ? 0 : (p(x + 1, y) + p(x, y + 1)) / 2;
  const draw = () => {
    const at2 = (i, j) => [120 + (i + j) * 104, 226 + (j - i) * 54], nodes = [], done = x => x[0] >= 3 || x[1] >= 3; let lines = '';
    for (let i = 0; i <= 3; i++) for (let j = 0; j <= 3; j++) if (i + j < 6) nodes.push([i, j]);
    const live = (i, j) => i >= a && j >= b;
    nodes.forEach(([i, j]) => { if (done([i, j])) return; const [x, y] = at2(i, j); [[i + 1, j], [i, j + 1]].forEach(([u, v]) => { const [x2, y2] = at2(u, v); lines += `<path d="M${x} ${y}L${x2} ${y2}" stroke="${live(i, j) ? (u > i ? RED : BLUE) : '#8a7a6a'}" stroke-opacity="${live(i, j) ? 1 : .25}" stroke-width="${live(i, j) ? 5 : 2}"/>`; }); });
    svg.innerHTML = back(760, 560, '#f4e3bd', '#e2c890') + lines + nodes.map(([i, j]) => { const [x, y] = at2(i, j), l = live(i, j), e = done([i, j]), w = p(i, j) * 64; return `<g opacity="${l ? 1 : .28}">` + pc(ci(x, y, i === a && j === b ? 34 : 27), e ? (i >= 3 ? RED : BLUE) : IVORY, i === a && j === b ? 5 : 2) + word(x, y + 7, +w.toFixed(1), i === a && j === b ? 24 : 19, e ? '#fff' : INK) + '</g>'; }).join('') +
      at(66, 180, 1.2, lady(0, 0, 1, RED)) + at(66, 372, 1.2, man(0, 0, 1, BLUE)) + word(66, 206, `Anne ${a}`, 20) + word(66, 398, `Blaise ${b}`, 20) + '' +
      pc(re(60, 470, 640, 34), BLUE) + pc(re(60, 470, 640 * p(a, b), 34), RED) + word(72, 494, `Anne ${+(p(a, b) * 64).toFixed(1)}`, 19, '#fff', 'start') + word(688, 494, `Blaise ${+(64 - p(a, b) * 64).toFixed(1)}`, 19, '#fff', 'end') + (sim !== null ? pc(`M${60 + 640 * sim} 462l-9-14h18z`, INK, 1) + word(D.clamp(60 + 640 * sim, 150, 610), 444, `Average of the games played: ${(sim * 64).toFixed(2)}`, 17) : '') + word(380, 532, 'In each circle: what Anne’s place in the game is worth, out of 64', 18) + rim(760, 560);
  };
  const say = () => {
    const w = p(a, b) * 64, over = a > 2 || b > 2; D.$$('[data-po]', el).forEach(q => q.disabled = over); if (over) keep(D.$('#po-r', el));
    tell('po', over ? `${a > 2 ? 'Anne' : 'Blaise'} takes all 64.` : `Stop now, and Anne should get ${+w.toFixed(1)}.`, over ? 'There is nothing left to divide.' : a === 2 && b === 1 ? 'Pascal reasons like this. If Anne wins the next round she has 64. If she loses, they are even, and 32 each. So 32 are hers already, and the other 32 are a toss. Half of them makes 16. She gets 48, and not two thirds.' : a === b ? 'They are level, so they share.' : 'Read the tree from the right. Each circle is worth the average of the two that can follow it. What has been played does not matter, only what could still happen.');
  };
  D.$$('[data-po]', el).forEach(q => q.onclick = () => { q.dataset.po === 'a' ? a++ : b++; sim = null; stop(); draw(); say(); });
  D.$('#po-r', el).onclick = () => { a = b = 0; sim = null; stop(); draw(); say(); };
  D.$('#po-t', el).onclick = () => { let n = 0, w = 0; const one = () => { let i = a, j = b; while (i < 3 && j < 3) Math.random() < .5 ? i++ : j++; n++; w += i > 2; }; stop(); stop = D.tween(2600, t => { while (n < 10000 * t) one(); sim = n ? w / n : p(a, b); draw(); }, () => tell('po', `Anne won ${Math.round(w).toLocaleString('en-GB')} of 10,000 games.`, `That comes to ${(w / n * 64).toFixed(2)} pistoles a game, against ${+(p(a, b) * 64).toFixed(2)} by reasoning. Pascal had no way of doing this. He only had to think. Insurance, medicine and weather forecasts now use both ways.`)); };
  draw(); say();
};

/* ---------- The Huguenots: where did they go? ---------- */
D.scenes.flight = el => {
  // name, people, colour, path in map points, how, what they brought, what became of it
  const R = {
    berlin: ['Berlin', 20000, '#23357f', ['nimes', 'geneva', 'frankfurt', 'berlin'], 'On foot over the Jura by night, then down the Rhine to Frankfurt, where the Elector’s agents gave out money and passes.', 'Silk, tobacco, hats, vegetables, and officers for the army.', 'Prussia gained about twenty thousand people. They kept their own French school until our time.'],
    holland: ['Amsterdam', 60000, '#c9622a', ['rouen', 'amsterdam'], 'By sea from Normandy, under sacks and in barrels, or on foot across Flanders with a peasant guide who was well paid.', 'Paper, printing, and a great many opinions.', 'It became the workshop of free books in French. Bayle wrote there.'],
    london: ['London', 50000, '#1f6b4f', ['rochelle', 'london'], 'In small boats from La Rochelle and Dieppe. The guards could be paid to look at the sea.', 'Silk weaving, silver, clocks, and gold coin for the new Bank of England.', 'Seven of the first twenty-four directors of the Bank came from such families.'],
    geneva: ['Geneva', 30000, '#7a2f6a', ['nimes', 'lyon', 'geneva'], 'Up the Rhône and across the hills with a pedlar’s pack. Most went on, for the small city was full.', 'Watchmaking, gold work and hymns.', 'In some months of 1687 the city fed hundreds of new people a day.'],
    dublin: ['Dublin', 8000, '#8a7a1a', ['rochelle', 'dublin'], 'By way of Holland and England, many of them as soldiers of King William.', 'Linen looms, wine trading and seedsmen’s catalogues.', 'One was Louis Crommelin, who set the Irish linen trade on its feet.'],
    cape: ['The Cape', 200, '#a8281f', ['hague', null], 'By Dutch ship, four months at sea, starting on the last day of 1687.', 'Vines.', 'There were only about two hundred. The valley where they settled is still called the French Corner. The land had belonged to the Khoikhoi.'],
  };
  lay(el, svgOf('fl', 900, 620, 'Map of western Europe with roads leading out of France'), `<div class="row">${D.chips(Object.entries(R).map(([k, v]) => [k, v[0]]), 'fl')}</div>${talk('fl')}<p id="fl-b"></p>`,
    'Numbers are modern estimates and are rounded. Some of the refugees moved on, and are counted once. About seven hundred thousand Protestants stayed in France, and went to Mass, and many of them did not believe a word of it.', 'wide');
  const svg = D.$('#fl', el), P = MAP.pts, K = 2.05, ox = P.dublin[0] - 45, oy = P.berlin[1] - 65, XY = n => n ? [(P[n][0] - ox) * K, (P[n][1] - oy) * K] : [70, 588]; let pick = 'berlin', k = 1, stop = () => {};
  const path = r => { const q = r[3].map(XY); return q.length === 2 ? `M${q[0]}Q${(q[0][0] + q[1][0]) / 2 - (r[0] === 'Dublin' ? 60 : 40)} ${(q[0][1] + q[1][1]) / 2 - (q[1][1] < q[0][1] ? 20 : 0)} ${q[1]}` : `M${q[0]}` + q.slice(1).map((c, i) => `Q${(q[i][0] + c[0]) / 2 + 18} ${(q[i][1] + c[1]) / 2 - 18} ${c}`).join(''); };
  svg.innerHTML = `<rect width="900" height="620" fill="#8fc4d8"/><g transform="translate(${-ox * K} ${-oy * K}) scale(${K})"><image href="../assets/land-8.svg" width="1200" height="640" class="landimg" style="opacity:1;filter:brightness(.95) sepia(.42) saturate(1.3)"/></g><g id="fl-r"></g><g id="fl-n"></g>` + rim(900, 620);
  const draw = () => {
    D.$('#fl-r', svg).innerHTML = Object.entries(R).sort(([q]) => q === pick ? 1 : -1).map(([q, r]) => `<path d="${path(r)}" pathLength="1" fill="none" stroke="${r[2]}" stroke-width="${q === pick ? 5 + Math.sqrt(r[1]) / 16 : 3}" stroke-opacity="${q === pick ? .92 : .35}" stroke-linecap="round" ${q === pick ? `stroke-dasharray="${k} 2"` : ''}/>`).join('');
    const l = D.$$('path', D.$('#fl-r', svg)).at(-1), len = l.getTotalLength(), n = Math.ceil(Math.sqrt(R[pick][1]) / 22), hold = R[pick][3].map(XY);
    D.$('#fl-n', svg).innerHTML = each(n, i => { const t = D.clamp(k * 1.3 - i * .3 / n, 0, 1), q = l.getPointAtLength(len * t); return at(q.x + Math.sin(i * 7) * 13, q.y + 10 + Math.cos(i * 5) * 9, .5, i % 3 === 1 ? lady(0, 0, 1, IVORY) : man(0, 0, 1, ['#fff3d8', '#e9c879'][i % 2])); }) +
      Object.entries(R).map(([q, r]) => { const [x, y] = XY(r[3].at(-1)), dx = q === 'dublin' ? [-8, -16, 'end'] : q === 'cape' ? [14, -8, 'start'] : q === 'geneva' ? [14, 14, 'start'] : [14, -10, 'start']; return pc(ci(x, y, q === pick ? 11 : 7), r[2], 3) + edged(x + dx[0], y + dx[1], r[0] + (q === 'cape' ? ', far to the south' : ''), q === pick ? 22 : 17, dx[2]); }).join('') + edged(...XY('nimes').map((v, i) => v + [-14, 22][i]), 'Nîmes', 16, 'end') + edged(...XY('rochelle').map((v, i) => v + [-12, 18][i]), 'La Rochelle', 16, 'end') + edged(...XY('rouen').map((v, i) => v + [-14, 6][i]), 'Rouen', 16, 'end') + edged(XY('paris')[0] + 10, XY('paris')[1] + 90, 'FRANCE', 26, 'middle', '#5a2a3c');
  };
  D.choose(el, '[data-fl]', v => { pick = v; const r = R[v]; stop(); k = 0; draw(); stop = D.tween(1900, t => { k = t; draw(); }); tell('fl', `${r[0]}: about ${r[1].toLocaleString('en-GB')} people`, r[4]); D.$('#fl-b', el).innerHTML = `<b>What they carried:</b> ${r[5]} <b>What came of it:</b> ${r[6]}`; }, 'berlin');
};
