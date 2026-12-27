'use strict';
// Book 2 scenes: chapters 6 to 11.

/* ---------- The west: strings and ratios ---------- */
D.scenes.strings = el => {
  const N = [[1, 'The same note', 1, 1], [8 / 9, 'A whole tone', 9, 8], [3 / 4, 'A fourth', 4, 3], [2 / 3, 'A fifth', 3, 2], [1 / 2, 'An octave', 2, 1]];
  el.innerHTML = `<div data-own-sound><div class="pic">${svgOf('sg-svg', 1100, 380, 'Two strings on a sounding box. The lower one has a movable bridge.')}</div>
    <div class="split even" style="margin-top:20px"><div><label class="rng" for="sg-r">Move the bridge <small id="sg-l"></small><input type="range" id="sg-r" min="45" max="100" step="0.1" value="82"></label><div class="toolbar" role="group" aria-label="Simple ratios">${N.slice(1).map((n, i) => `<button type="button" data-n="${i + 1}">${n[2]} to ${n[3]}</button>`).join('')}</div><div class="row"><button type="button" class="main" id="sg-go">Pluck both strings</button></div></div>
    <div class="read" aria-live="polite"><h4 id="sg-n"></h4><p id="sg-p"></p></div></div></div>
    <p class="fine">Beside the strings is the pattern their two waves make together. Simple ratios repeat quickly and draw a calm figure. Others wander for a long time before they meet again.</p>`;
  const svg = D.$('#sg-svg', el), r = D.$('#sg-r', el), x0 = 60, L = 660; let hit = -1e5, target = null, stop = () => {};
  const near = v => N.find(n => Math.abs(n[0] - v) < .0045);
  const curve = v => { // a slow Lissajous figure of the two notes
    const n = near(v), q = 1 / (n ? n[0] : v); let d = ''; for (let i = 0; i <= 900; i++) { const a = i / 900 * Math.PI * 2 * (n ? n[3] : 9); d += `${i ? 'L' : 'M'}${(940 + Math.sin(a) * 118).toFixed(1)} ${(190 + Math.sin(a * q + .9) * 118).toFixed(1)}`; } return d; };
  const base = `<defs><linearGradient id="sg-w" x2="0" y2="1"><stop stop-color="#b9762c"/><stop offset="1" stop-color="#8a4f18"/></linearGradient></defs><rect width="1100" height="380" fill="#4a2a0a"/><path d="M24 70h720l14 20v210l-14 20H24L10 300V90z" fill="url(#sg-w)"/>${each(7, i => `<path d="M14 ${100 + i * 32}q340 ${i % 2 ? 9 : -8} 740 0" fill="none" stroke="#6e3c10" stroke-opacity=".35" stroke-width="3"/>`)}<circle cx="390" cy="194" r="42" fill="#3a1f06"/><circle cx="390" cy="194" r="52" fill="none" stroke="#f0c46a" stroke-width="4" stroke-dasharray="3 9"/><path d="M${x0 - 10} 96h12v196h-12zM${x0 + L - 2} 96h12v196h-12z" fill="#f4e2bd"/><rect x="800" y="50" width="280" height="280" rx="10" fill="#2b1704"/><path id="sg-fig" fill="none" stroke="#f4b52e" stroke-width="3" stroke-linejoin="round"/><g id="sg-br"><path d="M-16 40 0-14 16 40z" fill="#f4e2bd"/><path d="M0-14 16 40H4z" fill="#c9a870"/></g><path id="sg-a" fill="none" stroke="#fff" stroke-width="4"/><path id="sg-b" fill="none" stroke="#ffd98a" stroke-width="4"/><path id="sg-c" fill="none" stroke="#ffd98a" stroke-opacity=".35" stroke-width="3"/><text x="${x0 + 14}" y="118" font-size="20" font-weight="700" style="fill:#fff2d8">Full length</text><text id="sg-t" x="${x0 + 14}" y="284" font-size="20" font-weight="700" style="fill:#ffe0a0"></text>`;
  svg.innerHTML = base; const q = k => D.$('#sg-' + k, svg);
  const show = () => {
    const v = r.value / 100, n = near(v), x = x0 + L * v; q('br').setAttribute('transform', `translate(${x} 252)`); q('fig').setAttribute('d', curve(v)); q('t').textContent = `${Math.round(v * 100)} parts of 100`;
    D.$('#sg-l', el).textContent = `${Math.round(v * 1000) / 10}% of the string`;
    D.$('#sg-n', el).textContent = n ? n[1] + (n[2] > 1 ? `, ${n[2]} to ${n[3]}` : '') : 'Between the ratios';
    D.$('#sg-p', el).textContent = n ? ['Two equal strings give one sound.', 'Nine parts against eight. It is the step from a fourth to a fifth, and the start of a scale.', 'Four parts against three. Many songs start with this leap.', 'Three parts against two. After the octave it is the sweetest pair there is, and nearly every music on Earth uses something close to it.', 'Two against one. The notes are so alike that we give them the same name.'][N.indexOf(n)] : 'Pluck it and listen. The two notes rub against each other. Then try one of the simple ratios.';
    D.$$('[data-n]', el).forEach(b => b.setAttribute('aria-pressed', N[b.dataset.n] === n)); draw(performance.now());
  };
  const draw = now => {
    const v = r.value / 100, t = (now - hit) / 1000, a = t < 5 && !D.calm ? Math.exp(-t * 1.1) * 24 : 0, x = x0 + L * v, w = (from, to, y, f) => `M${from} ${y}Q${(from + to) / 2} ${y + Math.sin(t * f) * a * 2} ${to} ${y}`;
    q('a').setAttribute('d', w(x0, x0 + L, 140, 46)); q('b').setAttribute('d', w(x0, x, 238, 46 / v)); q('c').setAttribute('d', `M${x} 238H${x0 + L}`);
  };
  const pluck = () => { hit = performance.now(); D.pluck?.(1, .75); D.pluck?.(1 / (r.value / 100), .7); };
  r.addEventListener('input', () => { stop(); show(); }); r.addEventListener('change', pluck);
  D.$('#sg-go', el).onclick = pluck; D.$$('[data-n]', el).forEach(b => b.onclick = () => { stop(); const f = +r.value, g = N[b.dataset.n][0] * 100; stop = D.tween(500, k => { r.value = f + (g - f) * k; show(); }, () => { r.step = 'any'; r.value = g; show(); pluck(); }); });
  D.loop(svg, draw); show();
};

/* ---------- Gods and games: the kiln ---------- */
D.scenes.kiln = el => {
  const Gd = [
    ['athena', 'Athena', 'Wisdom, craft and careful war', 'She was born from the head of Zeus in full armour. Athens took her name and put her owl on its coins.', '<path fill-rule="evenodd" d="M-62-74Q-72-116 0-92 72-116 62-74 88 0 46 66L22 92h-44L-46 66Q-88 0-62-74zM-30-66a24 24 0 1 0 .1 0zM30-66a24 24 0 1 0 .1 0z"/><circle cx="-30" cy="-42" r="9"/><circle cx="30" cy="-42" r="9"/><path d="M-34 96h26v14h-26zM8 96h26v14H8z"/>', '<path d="M0-38l9 16-9 14-9-14z"/><path d="M-30 6q10 14 20 0M-10 6q10 14 20 0M10 6q10 14 20 0M-22 28q10 14 20 0M0 28q10 14 20 0M-12 50q12 14 24 0" fill="none" stroke="currentColor" stroke-width="5"/>'],
    ['zeus', 'Zeus', 'Sky, storm and the last word', 'King by force after beating his own father. He keeps order in the world and none in his marriage.', '<path d="M22-116-54 6h40l-34 108L64-24H20l36-92z"/><path d="M-96-60q30-20 50 6-20 4-22 20 16 10 14 26-46-4-42-52zM96 40q-30 20-50-6 20-4 22-20-16-10-14-26 46 4 42 52z"/>', '<path d="M14-90-22-14M20-6-14 60" stroke="currentColor" stroke-width="5" fill="none"/>'],
    ['poseidon', 'Poseidon', 'Sea, horses and earthquakes', 'He lost Athens to Athena in a contest of gifts: a salt spring against an olive tree. Sailors kept him friendly.', '<path d="M-8 114V-24h-40v-70l-14 8 14-34 20 30-10-2v42h30v-54l-14 8L0-120l22 30-14-6v54h30v-42l-10 2 20-30 14 34-14-8v70H8v138z"/><path d="M-96 74q40-50 86-14 6-16 22-18-6 14-2 26 26 6 44 26-34-8-54 0-54 18-96-20z"/>', '<circle cx="-68" cy="70" r="4"/>'],
    ['apollo', 'Apollo', 'Music, prophecy and distance', 'He spoke at Delphi and shot from far away. The temple carried two warnings: know yourself, and nothing too much.', '<path d="M-70-104q-30 90 14 146l-10 24H66L56 42q44-56 14-146L48-90Q74-20 34 32h-68Q-74-20-48-90zM-82-84H82v14H-82zM-42 74h84v22h-84z"/><path d="M-32-70h7V34h-7zM-14-70h7V34h-7zM5-70h7V34H5zM23-70h7V34h-7z"/>', '<circle cx="-56" cy="52" r="5"/><circle cx="56" cy="52" r="5"/>'],
    ['hermes', 'Hermes', 'Roads, trade and trickery', 'On the day he was born he stole Apollo’s cattle and invented the lyre. He also leads the dead downstairs.', '<path d="M-6 114V-86H6v200z"/><circle cy="-98" r="16"/><path d="M-10-62q-70-56-92-14 34-8 40 8-30 2-34 20 34-14 86 2zM10-62q70-56 92-14-34-8-40 8 30 2 34 20-34-14-86 2z"/><path d="M0 70q-44-20-18-52 14-16 34-26 18-14-2-32M0 70q44-20 18-52-14-16-34-26-18-14 2-32" fill="none" stroke="currentColor" stroke-width="13" stroke-linecap="round"/>', '<circle cx="14" cy="-38" r="3"/><circle cx="-14" cy="-38" r="3"/>'],
    ['dionysus', 'Dionysus', 'Wine, theatre and losing yourself', 'The god who arrives from elsewhere and unsettles everybody. His festival gave the world tragedy and comedy.', '<path d="M-54-96H54Q54-8 12 6v66q34 8 42 32h-108q8-24 42-32V6Q-54-8-54-96zM-60-84q-42 6-34 52 6 26 44 26v-14q-26 0-28-20-2-26 22-28zM60-84q42 6 34 52-6 26-44 26v-14q26 0 28-20 2-26-22-28z"/>', '<circle cx="-14" cy="-62" r="8"/><circle cx="4" cy="-62" r="8"/><circle cx="22" cy="-62" r="8"/><circle cx="-6" cy="-46" r="8"/><circle cx="12" cy="-46" r="8"/><circle cx="3" cy="-31" r="8"/>'],
    ['artemis', 'Artemis', 'Wild places, the hunt and childbirth', 'Apollo’s twin. She asked her father for a bow, for mountains and never to be married, and got all three.', '<path d="M-20-118Q92-70 60 20 46 74-20 118l-8-12Q20 70 34 14 56-60-28-106z"/><path d="M-26-108h5V108h-5zM-100-8H70v10H-100zM66-22 110-3 66 16zM-100-22l22 15-22 18z"/>', ''],
    ['aphrodite', 'Aphrodite', 'Desire and beauty', 'Born from the foam of the sea. She started the Trojan War by keeping a promise about Helen.', '<path d="M-104-12q30-40 60-22 24-42 90-68-16 34-6 58 30-8 58-34 8 62-54 88-34 14-70 6l-36 34 6-34-40 22 24-34q-20-4-32-16z"/><path d="M-44 60q44 30 96 8l-6 16q-46 20-94-8z"/>', '<circle cx="-74" cy="-14" r="5"/>'],
  ];
  el.innerHTML = `<div class="split"><div class="pic">${svgOf('ki-svg', 700, 560, 'A vase in a kiln')}</div><div><div class="toolbar" role="group" aria-label="Gods" id="ki-g" style="margin-top:0">${Gd.map(g => `<button type="button" data-v="${g[0]}">${g[1]}</button>`).join('')}</div>
    <div class="read" aria-live="polite"><h4 id="ki-n"></h4><p id="ki-p"></p></div>
    <div class="row" role="group" aria-label="Style" id="ki-s"><button type="button" data-v="black">Black figures</button><button type="button" data-v="red">Red figures</button></div>
    <label class="rng" for="ki-t" style="margin-top:20px">The firing <small id="ki-o"></small><input type="range" id="ki-t" min="0" max="100" value="0"></label><p class="say" id="ki-h" aria-live="polite"></p><p id="ki-x"></p><div class="row"><button type="button" class="main" id="ki-go">Fire the kiln</button></div></div></div>
    <p class="fine">Temperatures are approximate and came from modern tests on sherds and replicas. Black figures came first. Red figures were invented in Athens about 525 BC, and let the painter draw muscles and folds with a brush.</p>`;
  const svg = D.$('#ki-svg', el), t = D.$('#ki-t', el); let god = Gd[0], style = 'black', stop = () => {};
  const hull = 'M250 86h200l-10 24q-34 30-26 74 96 34 96 146 0 104-104 158l14 32H280l14-32Q190 434 190 330q0-112 96-146 8-44-26-74z';
  const draw = () => {
    const k = t.value / 100, a = D.clamp(k / .33, 0, 1), b = D.clamp((k - .38) / .27, 0, 1), c = D.clamp((k - .72) / .28, 0, 1), hot = Math.sin(D.clamp(k / .96, 0, 1) * Math.PI) ** .6;
    const raw = '#c9a27c', red = '#d8703a', grey = '#3b322f', black = '#17100e';
    const clay = c ? D.mix(grey, red, c) : b ? D.mix(red, grey, b) : D.mix(raw, red, a), slip = c || b ? D.mix('#a8512c', black, Math.max(b, c ? 1 : 0)) : D.mix('#a07f62', '#a8512c', a), stage = k < .02 ? 0 : k < .36 ? 1 : k < .7 ? 2 : k < .985 ? 3 : 4;
    const fig = style === 'black' ? slip : clay, ground = style === 'black' ? clay : slip, glow = `rgba(255,${120 + hot * 60 | 0},40,${hot * .55})`;
    const smoke = b * (1 - c), T = Math.round((20 + (k < .33 ? k / .33 * 780 : k < .55 ? 780 + (k - .33) / .22 * 130 : k < .75 ? 910 - (k - .55) / .2 * 60 : 850 - (k - .75) / .25 * 830)) / 10) * 10;
    svg.innerHTML = `<defs><radialGradient id="ki-b"><stop stop-color="${D.mix('#5a3a28', '#ff9a3c', hot)}"/><stop offset="1" stop-color="${D.mix('#3a261b', '#8f2a12', hot)}"/></radialGradient><linearGradient id="ki-l"><stop offset=".18" stop-color="#000" stop-opacity=".45"/><stop offset=".4" stop-color="#fff" stop-opacity=".22"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset=".85" stop-color="#000" stop-opacity=".45"/></linearGradient></defs><rect width="700" height="560" fill="#4d2c1c"/><path d="M60 560V240Q60 30 350 30t290 210v320z" fill="#a9683f"/>${each(9, i => `<path d="M${76 + i * 4} ${520 - i * 52}h50v30h-50zM${574 - i * 4} ${520 - i * 52}h50v30h-50z" fill="#8c5230"/>`)}<path d="M120 560V256Q120 84 350 84t230 172v304z" fill="url(#ki-b)"/><path d="M120 540h460v20H120z" fill="#33201a"/>${each(14, i => `<path d="M${140 + i * 32} 540q-16-${26 + (i * 37) % 30} 4-${50 + (i * 53) % 50 * hot + 10}q22 ${30} 8 ${60}z" fill="#ffb347" fill-opacity="${hot * .75}"/>`)}
      <g transform="translate(0 6)"><path d="M284 118q-92-6-82 116M416 118q92-6 82 116" fill="none" stroke="${slip}" stroke-width="19" stroke-linecap="round"/><path d="${hull}" fill="${ground}"/><path d="M250 86h200l-8 20H258z" fill="${slip}"/><path d="M280 520h140l-9-22H289z" fill="${slip}"/>
      <g transform="translate(350 322) scale(1.06)" fill="${fig}" color="${fig}">${god[4]}</g><g transform="translate(350 322) scale(1.06)" fill="${ground}" color="${ground}">${god[5]}</g>
      <g fill="${style === 'black' ? slip : clay}" color="${style === 'black' ? slip : clay}">${each(10, i => `<path transform="translate(${258 + i * 20} 176) scale(.5)" d="M0 24V-16h32v24H12V-2" fill="none" stroke="currentColor" stroke-width="8"/>`)}${each(9, i => `<path d="M${290 + i * 14} 488l6.500-34 6.500 34z"/>`)}</g><path d="${hull}" fill="url(#ki-l)"/><path d="${hull}" fill="${glow}"/></g>
      ${smoke > .02 ? each(8, i => `<ellipse cx="${160 + i * 54}" cy="${170 + (i * 67) % 260}" rx="${90}" ry="60" fill="#1a1210" fill-opacity="${smoke * .22}"/>`) : ''}<g transform="translate(604 70)"><rect x="-72" y="-34" width="144" height="58" rx="8" fill="#1d110b"/><text y="6" font-size="27" font-weight="700" text-anchor="middle" style="fill:#ffd58a;font-family:var(--display)">${T} °C</text></g>`;
    const S = [['Before the fire', 'The painter has used thin, fine clay on ordinary clay. The two colours are hard to tell apart.'], ['Stage one: let the air in', 'Vents open. Iron in the clay rusts, and the whole pot turns red, picture and all.'], ['Stage two: shut the vents', 'Damp wood smoulders and uses up the air. Everything goes black. Meanwhile the fine slip melts a little and seals itself like glass.'], ['Stage three: open again', 'Air returns. The coarse clay breathes and turns red. The sealed slip cannot, and stays black.'], ['Done', 'One clay and one fire have made two colours. A minute too long at any stage would have spoiled the whole load.']][stage];
    D.$('#ki-h', el).textContent = S[0]; D.$('#ki-x', el).textContent = S[1]; D.$('#ki-o', el).textContent = ['cold', 'air', 'smoke', 'air again', 'finished'][stage];
  };
  t.addEventListener('input', () => { stop(); draw(); });
  D.$('#ki-go', el).onclick = () => { stop(); stop = D.tween(9000, k => { t.value = k * 100; draw(); }); };
  t.value = 100;
  D.choose(D.$('#ki-g', el), 'button', v => { god = Gd.find(g => g[0] === v); D.$('#ki-n', el).textContent = `${god[1]}. ${god[2]}`; D.$('#ki-p', el).textContent = god[3]; draw(); }, 'athena');
  D.choose(D.$('#ki-s', el), 'button', v => { style = v; draw(); }, 'black');
};

/* ---------- The Persian wars: Salamis ---------- */
D.scenes.salamis = el => {
  el.innerHTML = `<div class="split"><div class="pic"><canvas id="sa-c" width="1520" height="980" role="img" aria-label="Two fleets seen from above in a channel"></canvas></div><div><label class="rng" for="sa-w">Width of the water <small id="sa-o"></small><input type="range" id="sa-w" min="0" max="100" value="18"></label><div class="row"><button type="button" class="main" id="sa-go">Send the fleets in</button></div>
    <div class="race" style="margin-top:20px"><div><b>Greek ships</b><b id="sa-g"></b><span class="lane"><i id="sa-gb" style="background:#2f8fd0"></i></span></div><div><b>Persian ships</b><b id="sa-p"></b><span class="lane"><i id="sa-pb" style="background:#d2512f"></i></span></div></div><p class="say" id="sa-s" aria-live="polite"></p><p id="sa-x"></p></div></div>
    <p class="fine">Each ship here stands for about ten. In open water spare ships row round the end of the line and ram from the side. In a narrow one they crowd, and a crowded ship cannot steer. Ancient writers give 310 to 378 Greek ships and 1,207 Persian. Modern estimates for the Persians run from about 400 to 800.</p>`;
  const c = D.$('#sa-c', el), g = c.getContext('2d'), W = 1520, H = 980, w = D.$('#sa-w', el); const J = {p: 1, g: .35, hit: 1, foul: .0016, wide: 640}; let ships = [], on = false, t0 = 0, last = 0, over = false, rnd = D.rand(3), won = 0, gone = 0;
  const gap = () => 280 + w.value / 100 * 640, top = () => (H - gap()) / 2;
  const set = () => {
    rnd = D.rand(3); const a = top() + 34, h = gap() - 68, col = (n, x, s, per) => Array.from({length: n}, (_, i) => { const m = Math.min(per, n - (i / per | 0) * per); return {s, x: x + s * -(i / per | 0) * 58 + rnd() * 10, y: a + h * ((i % per) + .5) / m, a: s > 0 ? 0 : Math.PI, v: 0, hp: 1, jam: 0, ph: rnd() * 6}; });
    // s 1 is Persian and rows right; -1 is Greek and rows left.
    ships = [...col(66, 470, 1, Math.max(4, Math.floor(h / 44))), ...col(34, 1130, -1, Math.max(4, Math.min(17, Math.floor(h / 44))))]; on = over = false; t0 = 0; paint(0); tell();
  };
  const live = s => ships.filter(x => x.s === s && x.hp > 0).length;
  const tell = () => { const a = live(-1), b = live(1); D.$('#sa-g', el).textContent = a * 10; D.$('#sa-p', el).textContent = b * 10; D.$('#sa-gb', el).style.width = a / 66 * 100 + '%'; D.$('#sa-pb', el).style.width = b / 66 * 100 + '%'; D.$('#sa-o', el).textContent = w.value < 30 ? 'a narrow channel' : w.value < 65 ? 'a wide channel' : 'open sea';
    if (!on && !over) { D.$('#sa-s', el).textContent = 'The Persians have twice as many ships.'; D.$('#sa-x', el).textContent = 'Where would you want to meet them if you were Greek?'; } };
  const step = k => {
    for (const s of ships) {
      if (s.hp <= 0) { s.sink = (s.sink || 0) + k * .006; continue; }
      let best = null, bd = 1e9, crowd = 0, py = 0;
      for (const o of ships) { if (o === s || o.hp <= 0) continue; const dx = o.x - s.x, dy = o.y - s.y, d = Math.hypot(dx, dy * 1.5); if (o.s !== s.s) { if (d < bd) { bd = d; best = o; } } else if (d < 84) { crowd++; py -= dy / (d + 1) * Math.max(0, 66 - d) / 66; } }
      s.jam += (D.clamp((crowd - 2) / 4, 0, 1) * (s.s > 0 ? J.p : J.g) * D.clamp((J.wide - gap()) / 200, .08, 1) - s.jam) * .02 * k; if (!best) continue;
      // Ships behind their own line steer for the open flank.
      const wide = gap() > 560, back = bd > 190; let ty = best.y, tx = best.x; if (back && wide && s.s > 0) { ty = s.y < H / 2 ? top() + 30 : H - top() - 30; tx = best.x + 60; }
      const want = Math.atan2(ty - s.y + py * 60, tx - s.x); let da = ((want - s.a + Math.PI * 3) % (Math.PI * 2)) - Math.PI; s.a += D.clamp(da, -.03, .03) * k * (1 - s.jam * .8);
      const speed = bd < 58 ? .1 : 1.25 * (1 - s.jam * .75) * (s.s < 0 ? 1.06 : 1); s.v += (speed - s.v) * .05 * k; s.x += Math.cos(s.a) * s.v * k; s.y = D.clamp(s.y + Math.sin(s.a) * s.v * k + py * .5 * k, top() + 20, H - top() - 20);
      if (bd < 74) { const side = Math.abs(Math.sin(best.a - s.a)); best.hp -= k * .0022 * (1 + side * 2.4) * (1 - s.jam * .85) * (s.s < 0 ? J.hit : 1) * (.6 + rnd() * .8); }
      if (s.jam > .6) s.hp -= k * J.foul;
    }
  };
  // After the fight the beaten side turns for home, and the winners follow a little way.
  const rout = k => { gone += k; for (const s of ships) {
    if (s.hp <= 0) { s.sink = (s.sink || 0) + k * .006; continue; }
    const flee = s.s !== won, home = won < 0 ? Math.PI : 0; let push = 0; for (const o of ships) if (o !== s && o.hp > 0 && Math.abs(o.x - s.x) < 60) { const d = s.y - o.y; if (Math.abs(d) < 34) push += Math.sign(d || .1) * (34 - Math.abs(d)) / 34; }
    s.a += D.clamp(((home - s.a + Math.PI * 3) % (Math.PI * 2)) - Math.PI, -.035, .035) * k; s.v += ((flee ? 1.9 : Math.max(0, .9 - gone / 420)) - s.v) * .04 * k; s.x += Math.cos(s.a) * s.v * k; s.y = D.clamp(s.y + Math.sin(s.a) * s.v * k * .5 + push * .5 * k, top() + 20, H - top() - 20);
  } };
  const boat = (s, t) => { g.save(); g.translate(s.x, s.y); g.rotate(s.a); const d = s.hp <= 0; g.globalAlpha = d ? Math.max(0, .75 - (s.sink || 0) * .6) : 1; if (d) g.rotate(.5);
    if (!d) { g.strokeStyle = 'rgba(255,255,255,.32)'; g.lineWidth = 3; g.beginPath(); g.moveTo(-26, -5); g.lineTo(-52 - s.v * 10, -10); g.moveTo(-26, 5); g.lineTo(-52 - s.v * 10, 10); g.stroke(); }
    g.strokeStyle = '#e6c08a'; g.lineWidth = 2; const o = D.calm ? 0 : Math.sin(t / 170 + s.ph) * 5 * (d ? 0 : 1); g.beginPath(); for (let i = -2; i < 3; i++) { g.moveTo(i * 9, -7); g.lineTo(i * 9 - 4 + o, -17); g.moveTo(i * 9, 7); g.lineTo(i * 9 - 4 + o, 17); } g.stroke();
    g.fillStyle = d ? '#3a2a22' : s.s < 0 ? '#1f5f96' : '#a3301c'; g.beginPath(); g.moveTo(34, 0); g.quadraticCurveTo(18, -10, -24, -8); g.lineTo(-30, 0); g.lineTo(-24, 8); g.quadraticCurveTo(18, 10, 34, 0); g.fill(); if (!d) { g.fillStyle = s.s < 0 ? '#d9efff' : '#ffd9a6'; g.fillRect(-10, -13, 7, 26); } g.restore(); g.globalAlpha = 1; };
  const paint = t => {
    const a = top(); g.fillStyle = '#1b6d96'; g.fillRect(0, 0, W, H); g.strokeStyle = 'rgba(255,255,255,.10)'; g.lineWidth = 3; for (let i = 0; i < 46; i++) { const x = (i * 197 + (D.calm ? 0 : t / 60)) % (W + 80) - 40, y = a + (i * 83) % (H - 2 * a); g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 16, y - 7, x + 34, y); g.stroke(); }
    const shore = (dir) => { const y0 = dir > 0 ? a : H - a; for (const [d, col] of [[14, '#7fc0c4'], [0, '#e2cc92'], [-16, '#8aa35c']]) { g.fillStyle = col; g.beginPath(); g.moveTo(0, dir > 0 ? 0 : H); for (let x = 0; x <= W; x += 40) g.lineTo(x, y0 + dir * (d - 12 + Math.sin(x / 90 + (dir > 0 ? 0 : 2)) * 14 + Math.sin(x / 37) * 6)); g.lineTo(W, dir > 0 ? 0 : H); g.fill(); } }; shore(1); shore(-1);
    g.font = '700 30px "Alegreya Sans",sans-serif'; g.fillStyle = '#25321a'; g.textAlign = 'left'; if (a > 40) { g.fillText('Attica', 40, Math.max(36, a - 44)); g.fillText('Salamis', 1360, Math.min(H - 16, H - a + 66)); }
    ships.filter(s => s.hp <= 0).forEach(s => boat(s, t)); ships.filter(s => s.hp > 0).forEach(s => boat(s, t));
  };
  const end = () => { on = false; over = true; const a = live(-1) / 34, b = live(1) / 66, win = a > b; won = win ? -1 : 1; gone = 0; D.$('#sa-s', el).textContent = win ? 'The Greeks hold the water' : 'The larger fleet wins'; D.$('#sa-x', el).textContent = win ? 'Rowers behind push into rowers in front. Oars break, hulls turn sideways, and the lighter line keeps ramming. This is what Aeschylus describes, and he was there.' : 'With room to spread, the Persians curl round both ends. This is the battle that Themistocles was afraid of, and that he tricked everyone into avoiding.'; D.$('#sa-go', el).textContent = 'Try again'; };
  const run = n => { for (let i = 0; i < n && !over; i++) { step(1.6); t0 += 1.6; const a = live(-1), b = live(1); if (t0 > 1500 || a < 9 || b < 18) end(); } tell(); };
  D.$('#sa-go', el).onclick = () => { set(); D.$('#sa-go', el).textContent = 'Start over'; on = true; D.$('#sa-s', el).textContent = 'The lines close.'; D.$('#sa-x', el).textContent = 'Watch the ships at the back.'; if (D.calm) { run(2000); paint(0); } };
  w.addEventListener('input', set); D.salamis = v => { w.value = v; set(); on = true; run(2000); paint(0); return [live(-1), live(1)]; };
  D.loop(c, t => { const k = Math.min(50, t - last); last = t; if (on) run(k > 24 ? 2 : 1); else if (over && !D.calm && gone < 900) rout(k > 24 ? 3.2 : 1.6); paint(t); }); set();
};

/* ---------- Pericles: who counted ---------- */
D.scenes.citizens = el => {
  const S = [
    [450, 'Everyone in Attica', 'About 270,000 people live in the city and the countryside. These are estimates, since Athenians did not count women, children or slaves.', 'All of them live under the decisions of the assembly.'],
    [167, 'Citizen families', 'About 100,000. Left out are the slaves, who may have been a third of the population, and the metics, free foreigners who pay tax and serve in the army.', 'After 451 BC you need a citizen father and a citizen mother.'],
    [50, 'Citizens with a vote', 'About 30,000 men over eighteen. Their wives, mothers and daughters pass on citizenship and cannot use it.', 'That is about one person in nine, or at most three adults in ten.'],
    [10, 'A full assembly', 'Some decisions needed 6,000 men present. The hill of the Pnyx could hold about that number.', 'Farmers from the far villages had to walk for hours to be one of these.'],
    [2, 'In office this year', 'About 1,100 men hold an office, most of them chosen by lot for a single year.', 'Over a lifetime a large share of the citizens would take a turn. Few modern countries can say so.'],
  ];
  el.innerHTML = `<div class="split"><div class="pic">${svgOf('ci-svg', 760, 560, 'Four hundred and fifty small figures, fewer lit at each step')}</div><div><div class="blocks" role="group" aria-label="Steps">${S.map((s, i) => `<button type="button" data-v="${i}"><i style="background:${['#8a7440', '#3e7d74', '#2f63a8', '#a3301c', '#f4b52e'][i]}"></i>${s[1]}</button>`).join('')}</div><div class="read" aria-live="polite" style="margin-top:18px"><h4 id="ci-n"></h4><p id="ci-p"></p><p class="fine" id="ci-q" style="font-size:18px"></p></div></div></div>`;
  const svg = D.$('#ci-svg', el), C = 25, r = D.rand(9), col = ['#8a7440', '#3e7d74', '#2f63a8', '#a3301c', '#f4b52e'];
  const pos = Array.from({length: 450}, (_, i) => [44 + (i % C) * 28, 40 + (i / C | 0) * 28]).sort((a, b) => Math.hypot(a[0] - 380, a[1] - 278) + r() * 24 - Math.hypot(b[0] - 380, b[1] - 278) - r() * 24);
  svg.innerHTML = `<rect width="760" height="560" fill="#f1e6c8"/>${pos.map(([x, y]) => `<g class="soul" transform="translate(${x} ${y})"><circle cy="-6" r="4.600"/><path d="M-6.500 9q0-12 6.500-12t6.500 12z"/></g>`).join('')}`;
  const dots = D.$$('.soul', svg);
  D.choose(el, '.blocks button', v => { v = +v; dots.forEach((d, i) => { const on = i < S[v][0]; d.style.fill = on ? col[v] : '#cbb98c'; d.style.fillOpacity = on ? 1 : .55; d.style.transitionDelay = D.calm ? '0s' : (i % 90) * 4 + 'ms'; }); ['n', 'p', 'q'].forEach((k, j) => D.$('#ci-' + k, el).textContent = S[v][j + 1]); }, 0);
};

/* ---------- The Parthenon: refinements ---------- */
D.scenes.refine = el => {
  const M = [['curve', 'The floor rises', 'The platform is higher in the middle by about 6 centimetres. Lay a hat on one end of the steps and a friend at the other end cannot see it.'], ['lean', 'The columns lean', 'They tilt inwards by about 0.4 degrees. Continue the lines upward and they would meet more than two kilometres above the roof.'], ['swell', 'The columns swell', 'Each one bulges by less than two centimetres on its way up. Straight ones are said to look thin in the middle.'], ['corner', 'The corners are thicker', 'Corner columns stand against the bright sky. They are about two percent thicker than the rest.']];
  el.innerHTML = `<div class="split"><div class="pic">${svgOf('re-svg', 900, 560, 'The front of the Parthenon with its curves exaggerated')}</div><div><label class="rng" for="re-k">Exaggerate <small id="re-o"></small><input type="range" id="re-k" min="0" max="100" value="62"></label><div class="blocks" role="group" aria-label="Refinements" style="margin-top:14px">${M.map(m => `<button type="button" data-m="${m[0]}" aria-pressed="true">${m[1]}</button>`).join('')}</div><div class="read" aria-live="polite" style="margin-top:16px"><p id="re-p"></p></div><div class="row"><button type="button" class="main" id="re-true">Bring it to life size</button><button type="button" id="re-line">Lay a ruler on it</button></div></div></div>
    <p class="fine">The front measures about 31 metres. The architect Vitruvius, four centuries later, said that the curves correct an illusion. A mathematician argued in 2026 that the numbers do not support him. They may have been made for drainage, for tradition, or because they looked alive.</p>`;
  const svg = D.$('#re-svg', el), k = D.$('#re-k', el), use = {curve: 1, lean: 1, swell: 1, corner: 1}; let ruler = false, stop = () => {}, mix = {...use};
  const sc = 24, cx = 450, y0 = 470, colH = 10.4 * sc;
  const draw = () => {
    const e = k.value / 100 < .01 ? 1 : 1 + (k.value / 100) ** 2 * 60, bow = u => .06 * sc * e * (1 - u * u) * mix.curve;
    const hx = 15.4 * sc, floor = (y, w) => { let d = `M${cx - w} ${y - bow(-1)}`; for (let i = -9; i <= 10; i++) d += `L${(cx + w * i / 10).toFixed(1)} ${(y - bow(i / 10)).toFixed(1)}`; return d; };
    const step = (y, w, h, f) => `<path d="${floor(y, w)}V${y + h}H${cx - w}z" fill="${f}" stroke="#7d8ea3" stroke-width="1.500"/>`;
    let s = `<defs><linearGradient id="re-s" x2="0" y2="1"><stop stop-color="#7db9e4"/><stop offset="1" stop-color="#e4f0f4"/></linearGradient></defs><rect width="900" height="560" fill="url(#re-s)"/><path d="M0 520Q450 486 900 520V560H0z" fill="#c9a46c"/>`;
    s += step(y0 + 18, hx + 30, 34, '#d8cdb8') + step(y0 + 9, hx + 22, 14, '#e9dfcb') + step(y0, hx + 14, 12, '#fbf4e4');
    s += `<rect x="${cx - hx + 40}" y="${y0 - colH}" width="${hx * 2 - 80}" height="${colH - bow(.7)}" fill="#6a7f9c" fill-opacity=".45"/>`;
    const topY = u => y0 - colH - bow(u);
    for (let i = 0; i < 8; i++) {
      const u = (i - 3.5) / 3.5, edge = i === 0 || i === 7, x = cx + u * (hx - 24), y = y0 - bow(u * .94), w = .95 * sc * (edge ? 1 + .02 * Math.min(e, 22) * mix.corner : 1) * 1.02, l = -u * .0072 * colH * Math.min(e, 30) * .5 * mix.lean, sw = .018 * sc * e * mix.swell * .75;
      const P = (t, d) => { const r = w * (1 - .22 * t) + sw * Math.sin(Math.PI * t ** .85) ; return `${(x + l * t + d * r).toFixed(1)} ${(y - colH * .93 * t).toFixed(1)}`; }, ts = Array.from({length: 13}, (_, j) => j / 12), cap = y - colH * .93, tx = x + l, tw = w * .78;
      s += `<path d="M${ts.map(t => P(t, -1)).join('L')}L${[...ts].reverse().map(t => P(t, 1)).join('L')}z" fill="#fff8ea"/><path d="M${ts.map(t => P(t, .25)).join('L')}L${[...ts].reverse().map(t => P(t, 1)).join('L')}z" fill="#d5c5a4"/>${[-.6, -.25, .1, .5].map(d => `<path d="M${ts.map(t => P(t, d)).join('L')}" fill="none" stroke="#b39f78" stroke-width="1.500"/>`).join('')}<path d="M${tx - tw} ${cap}l-${tw * .3}-${colH * .035}h${tw * 2.6}l-${tw * .3} ${colH * .035}zM${tx - tw * 1.36} ${cap - colH * .035}h${tw * 2.72}v-${colH * .035}h-${tw * 2.72}z" fill="#fff8ea"/>`;
    }
    const bandy = (o, h, f, ex = 0) => { let d = `M${cx - hx - ex} ${topY(1) - o}`; for (let i = -9; i <= 10; i++) d += `L${(cx + (hx + ex) * i / 10).toFixed(1)} ${(topY(i / 10) - o).toFixed(1)}`; for (let i = 10; i >= -10; i--) d += `L${(cx + (hx + ex) * i / 10).toFixed(1)} ${(topY(i / 10) - o - h).toFixed(1)}`; return `<path d="${d}z" fill="${f}"/>`; };
    s += bandy(0, 24, '#fbf4e4') + bandy(24, 26, '#2f63a8') + each(15, i => { const u = (i - 7) / 7.3; return `<rect x="${cx + u * hx - 7}" y="${topY(u) - 50}" width="14" height="26" fill="#fbf4e4"/><path d="M${cx + u * hx - 2.500} ${topY(u) - 48}v22M${cx + u * hx + 2.500} ${topY(u) - 48}v22" stroke="#2f63a8" stroke-width="2"/>`; }) + bandy(50, 10, '#fbf4e4', 14);
    const py = topY(0) - 60, pe = topY(1) - 60; s += `<path d="M${cx - hx - 14} ${pe}Q${cx} ${py * 2 - pe} ${cx + hx + 14} ${pe}L${cx} ${py - 84}z" fill="#fbf4e4"/><path d="M${cx - hx + 50} ${pe - 10 - (pe - py) * .3}Q${cx} ${py * 2 - pe - 10} ${cx + hx - 50} ${pe - 10 - (pe - py) * .3}L${cx} ${py - 68}z" fill="#b5412c"/><path d="M${cx - hx - 18} ${pe}L${cx} ${py - 88}L${cx + hx + 18} ${pe}" fill="none" stroke="#e0b24c" stroke-width="5"/><g fill="#f4d9a0">${[[-130, 16], [-84, 26], [-42, 40], [0, 52], [42, 40], [84, 26], [130, 16]].map(([a, h]) => `<path d="M${cx + a - 7} ${py - 11}q-1-${h} 7-${h}t7 ${h}z"/><circle cx="${cx + a}" cy="${py - 14 - h}" r="5"/>`).join('')}</g>`;
    if (ruler) s += `<path d="M${cx - hx - 14} ${y0}H${cx + hx + 14}" stroke="#d2281e" stroke-width="3"/><path d="M${cx - hx - 14} ${y0 - colH}H${cx + hx + 14}" stroke="#d2281e" stroke-width="3" stroke-dasharray="9 6"/>`;
    svg.innerHTML = s; D.$('#re-o', el).textContent = e < 1.05 ? 'life size' : `curves ${Math.round(e)} times larger`;
  };
  D.$$('[data-m]', el).forEach(b => b.onclick = () => { const m = b.dataset.m, v = use[m] = 1 - use[m]; b.setAttribute('aria-pressed', !!v); D.$('#re-p', el).textContent = M.find(x => x[0] === m)[2]; const f = mix[m]; D.tween(600, q => { mix[m] = f + (v - f) * q; draw(); }); });
  D.$('#re-p', el).textContent = 'Switch each refinement off and on to see what it does.';
  k.addEventListener('input', () => { stop(); draw(); });
  D.$('#re-true', el).onclick = e => { stop(); const f = +k.value, g = f < 2 ? 62 : 0; stop = D.tween(1800, q => { k.value = f + (g - f) * q; draw(); }, () => { D.$('#re-true', el).textContent = g ? 'Bring it to life size' : 'Exaggerate again'; D.$('#re-p', el).textContent = g ? 'Switch each refinement off and on to see what it does.' : 'At true size you would swear it is all straight. The masons cut thousands of blocks to a hair’s breadth for a difference that almost nobody could point to.'; }); };
  D.$('#re-line', el).onclick = e => { ruler = !ruler; e.target.setAttribute('aria-pressed', ruler); draw(); };
  draw();
};

/* ---------- The theatre: what can you hear? ---------- */
D.scenes.theatre = el => {
  const S = [['coin', 'A coin dropped', 42, 'Heard to about halfway up.'], ['whisper', 'A whisper', 12, 'You can catch a murmur to about halfway, but understand the words only in the front row.'], ['speech', 'Ordinary speech', 55, 'Our guess for a calm voice: clear in the lower half, and with effort above.'], ['stage', 'An actor in full voice', 100, 'Clear all the way to the top. Actors trained for it, and the crowd helped by being quiet.']];
  el.innerHTML = `<div class="split"><div class="pic">${svgOf('te-svg', 900, 600, 'A Greek theatre from above, with rows that light up as far as the sound carries')}</div><div><div class="blocks" role="group" aria-label="Sounds">${S.map(s => `<button type="button" data-v="${s[0]}">${s[1]}</button>`).join('')}</div><label class="rng" for="te-r" style="margin-top:18px">Your seat <small id="te-o"></small><input type="range" id="te-r" min="1" max="55" value="30"></label><div class="read" aria-live="polite" style="margin-top:16px"><h4 id="te-n"></h4><p id="te-p"></p></div><div class="row"><button type="button" class="main" id="te-go">Make the sound</button></div></div></div>
    <p class="fine">Based on measurements by Eindhoven University of Technology in 2017. The result for ordinary speech is this edition’s estimate. The theatre has 55 rows. It lost its stage building long ago, so an ancient audience may have heard a little better or worse than we do.</p>`;
  const svg = D.$('#te-svg', el), row = D.$('#te-r', el), cx = 450, cy = 470, R = n => 116 + n * 5.9; let s = S[0], t0 = -1e5;
  const arc = (r, a0 = -12, a1 = 192) => { const p = a => `${(cx + r * Math.cos(a * Math.PI / 180)).toFixed(1)} ${(cy - r * Math.sin(a * Math.PI / 180)).toFixed(1)}`; return `M${p(a0)}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 0 ${p(a1)}`; };
  svg.innerHTML = `<rect width="900" height="600" fill="#6b8f58"/>${each(30, i => `<circle cx="${(i * 173) % 900}" cy="${(i * 97) % 600}" r="${14 + (i * 7) % 14}" fill="#5a7d49"/>`)}<path d="${arc(286)}" fill="none" stroke="#c9b58c" stroke-width="350"/><g id="te-rows">${each(55, i => `<path d="${arc(R(i + 1) + (i > 33 ? 14 : 0))}" fill="none" stroke-width="4"/>`)}</g>${each(13, i => { const a = -12 + i * 17; return `<path d="M${cx + 118 * Math.cos(a * Math.PI / 180)} ${cy - 118 * Math.sin(a * Math.PI / 180)}L${cx + 324 * Math.cos(a * Math.PI / 180)} ${cy - 324 * Math.sin(a * Math.PI / 180)}" stroke="#b39c6d" stroke-width="7"/>`; })}${each(24, i => { const a = -10 + i * 8.7; return `<path d="M${cx + 336 * Math.cos(a * Math.PI / 180)} ${cy - 336 * Math.sin(a * Math.PI / 180)}L${cx + 456 * Math.cos(a * Math.PI / 180)} ${cy - 456 * Math.sin(a * Math.PI / 180)}" stroke="#b39c6d" stroke-width="6"/>`; })}<circle cx="${cx}" cy="${cy}" r="98" fill="#e2c48e"/><circle cx="${cx}" cy="${cy}" r="98" fill="none" stroke="#fbf0d4" stroke-width="7"/><path d="M280 574h340v26H280z" fill="#e9d9b6"/><path d="M280 566h340v10H280z" fill="#b5412c"/><g id="te-w" fill="none" stroke="#fff"></g><circle cx="${cx}" cy="${cy}" r="9" fill="#7a2a5e"/><g id="te-me"><circle r="13" fill="#f4b52e" stroke="#3a1230" stroke-width="4"/><circle r="4" fill="#3a1230"/></g>`;
  const rows = D.$$('#te-rows path', svg), w = D.$('#te-w', svg);
  const paint = reach => rows.forEach((p, i) => { const q = D.clamp((reach - i / 55 * 100) / 26 + .35, 0, 1); p.setAttribute('stroke', reach < 0 ? '#eee0bf' : D.mix('#d8c7a0', '#a3377d', q)); });
  const tell = () => {
    const n = +row.value, u = n / 55 * 100, A = 58 * Math.PI / 180, r = R(n) + (n > 34 ? 14 : 0); D.$('#te-me', svg).setAttribute('transform', `translate(${cx + r * Math.cos(A)} ${cy - r * Math.sin(A)})`); D.$('#te-o', el).textContent = `row ${n} of 55`;
    const v = s[0] === 'stage' ? 'You hear every word' : s[0] === 'speech' ? u < 50 ? 'You follow it well' : u < 80 ? 'You strain a little' : 'You lose some words' : s[0] === 'whisper' ? n <= 1 ? 'You catch the words' : u < 50 ? 'A murmur, but no words' : 'Nothing' : u < 45 ? 'A faint ring' : u < 55 ? 'Perhaps something' : 'Nothing';
    D.$('#te-n', el).textContent = v; D.$('#te-p', el).textContent = s[3];
  };
  const go = () => { t0 = performance.now(); D.calm && paint(s[2]); };
  D.choose(el, '.blocks button', v => { s = S.find(x => x[0] === v); tell(); go(); }, 'whisper'); row.addEventListener('input', tell); D.$('#te-go', el).onclick = go;
  if (!D.calm) D.loop(svg, now => { const t = (now - t0) / 1000; const f = D.clamp(t / 1.5, 0, 1); if (t < 2) paint(Math.min(s[2], f * 110)); w.innerHTML = t < 2.6 ? each(6, i => { const r = (t - i * .16) * 230; return r > 0 && r < 116 + s[2] * 3.4 ? `<path d="${arc(r, -90, 268)}" stroke-width="${5 - i * .6}" stroke-opacity="${D.clamp(1 - r / (120 + s[2] * 3.4), 0, .9)}"/>` : ''; }) : ''; }); else paint(s[2]);
};
