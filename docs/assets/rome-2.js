'use strict';
// Book 3 scenes: chapters 5 to 9.

/* ---------- The Gracchi: farms and debts ---------- */
D.scenes.plots = el => {
  const C = 14, R = 9, N = C * R, gap = 50; let own, year, hist, r, timer = 0, on = false, then = 0;
  el.innerHTML = `<div class="split"><div class="pic">${svgOf('pl', 700, 470, 'A district of small farms')}</div><div><label class="rng" for="pl-s">Years away at war <small id="pl-so"></small><input type="range" id="pl-s" min="1" max="12" value="7"></label>
    <div class="row" id="pl-l" style="margin:12px 0"><button type="button" data-v="0">No land law</button><button type="button" data-v="1">The law of Gracchus</button></div><div class="row"><button type="button" class="main" id="pl-go">Run fifty years</button></div><div aria-live="polite" style="margin-top:18px"><p class="say" id="pl-t"></p><p id="pl-p"></p></div><svg id="pl-g" viewBox="0 0 400 150" role="img" aria-label="Families with land, year by year"></svg></div></div>
    <p class="fine">A small model with invented rates, made to show the mechanism. It is not a count of real farms. In the model the law returns some estate land to families every year, up to a limit.</p>`;
  const svg = D.$('#pl', el), sv = D.$('#pl-s', el); let law = 0;
  svg.innerHTML = `<rect width="700" height="470" fill="#6f8f45"/>` + each(N, i => `<g transform="translate(${2 + (i % C) * gap} ${10 + (i / C | 0) * gap})"><rect class="f" width="46" height="46" rx="3"/>${each(4, k => `<path d="M${7 + k * 11} 5v36" stroke="#000" stroke-opacity=".13" stroke-width="3"/>`)}<g class="h"><path d="M13 32V20l10-8 10 8v12z" fill="#fff6e0"/><path d="M9 21l14-12 14 12z" fill="#a5281f"/></g></g>`);
  const plots = D.$$('.f', svg), homes = D.$$('.h', svg);
  const draw = () => {
    const n = own.filter(x => x < 0).length;
    own.forEach((o, i) => { plots[i].setAttribute('fill', o < 0 ? '#e9bd52' : ['#3f6b34', '#4b5f8a', '#7a4a6b'][o]); homes[i].style.display = o < 0 ? '' : 'none'; });
    D.$('#pl-t', el).textContent = `Year ${year}. ${n} of ${N} families still have land.`;
    D.$('#pl-p', el).textContent = year === 0 ? 'Yellow squares are family farms. Three rich neighbours each begin with one square.' : year < 50 ? 'Families who lose their farms walk to Rome and look for work.' : n > N * .6 ? 'Most families kept their land. The army will still have farmers to call on next year.' : n > N * .3 ? 'The district has split. Some families hold on beside large estates.' : 'Three men own nearly everything, slaves do the work, and the soldiers have nothing to come home to.';
    D.$('#pl-g', el).innerHTML = `<path d="M36 10V126H392" fill="none" stroke="var(--line)" stroke-width="2"/><text x="30" y="18" font-size="14" text-anchor="end">${N}</text><text x="30" y="130" font-size="14" text-anchor="end">0</text><text x="392" y="146" font-size="14" text-anchor="end">50 years</text><path d="M${hist.map((h, i) => `${36 + i * 7.1} ${126 - h / N * 116}`).join('L')}" fill="none" stroke="var(--key)" stroke-width="4" stroke-linejoin="round"/>`;
  };
  const near = i => [[-1, 0], [1, 0], [0, -1], [0, 1]].map(([a, b]) => [i % C + a, (i / C | 0) + b]).filter(([x, y]) => x >= 0 && y >= 0 && x < C && y < R).map(([x, y]) => y * C + x);
  const reset = () => { r = D.rand(9); own = Array(N).fill(-1); own[C * 2 + 3] = 0; own[C * 6 + 6] = 1; own[C * 3 + 11] = 2; year = 0; hist = [N - 3]; draw(); };
  const step = () => {
    const s = +sv.value, next = own.slice();
    own.forEach((o, i) => { if (o >= 0) return; const rich = near(i).filter(k => own[k] >= 0); if (rich.length ? r() < .012 * s : r() < .0006 * s) next[i] = rich.length ? own[rich[r() * rich.length | 0]] : r() * 3 | 0; });
    if (law) for (const o of [0, 1, 2]) { const mine = next.map((x, i) => x === o ? i : -1).filter(i => i >= 0); mine.slice(8).sort(() => r() - .5).slice(0, 2).forEach(i => next[i] = -1); }
    own = next; year++; hist.push(own.filter(x => x < 0).length); draw();
  };
  D.$('#pl-go', el).onclick = () => { reset(); on = true; if (D.calm) while (year < 50) step(); };
  sv.oninput = () => { D.$('#pl-so', el).textContent = `${sv.value} ${sv.value > 1 ? 'years' : 'year'}`; on = false; reset(); }; sv.oninput();
  D.choose(el, '#pl-l button', v => { law = +v; on = false; reset(); }, 0);
  D.loop(svg, t => { if (on && t - then > 110) { then = t; step(); if (year >= 50) on = false; } });
};

/* ---------- Caesar: the cipher ---------- */
D.scenes.cipher = el => {
  const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', freq = [8.2, 1.5, 2.8, 4.3, 12.7, 2.2, 2, 6.1, 7, .2, .8, 4, 2.4, 6.7, 7.5, 1.9, .1, 6, 6.3, 9.1, 2.8, 1, 2.4, .2, 2, .1];
  const move = (s, k) => s.toUpperCase().replace(/[A-Z]/g, c => A[(A.indexOf(c) + k + 26) % 26]);
  el.innerHTML = `<div class="split"><div class="pic">${svgOf('ci', 700, 560, 'A cipher wheel with two rings of letters')}</div><div><label for="ci-t" style="font-weight:700">Your message</label><input type="text" id="ci-t" maxlength="60" value="Meet me at the bridge before dawn" autocomplete="off" spellcheck="false" style="margin:6px 0 16px">
    <label class="rng" for="ci-k">Turn the wheel <small id="ci-ko"></small><input type="range" id="ci-k" min="0" max="25" value="3"></label><p class="dim" style="margin:12px 0 0">What the courier carries</p><p id="ci-o" style="font:700 25px/1.25 ui-monospace,Menlo,Consolas,monospace;overflow-wrap:anywhere;margin:4px 0 16px"></p><div class="row"><button type="button" class="main" id="ci-b">Steal it and break it</button></div><div id="ci-r" aria-live="polite" style="margin-top:14px"></div></div></div><ol class="shifts" id="ci-l" hidden></ol>
    <p class="fine">Caesar’s alphabet had fewer letters than ours. He moved three places, says Suetonius, and Augustus moved only one.</p>`;
  const svg = D.$('#ci', el), t = D.$('#ci-t', el), k = D.$('#ci-k', el), cx = 350, cy = 280, ang = i => i / 26 * 360;
  const ringOf = (r, size, fill) => [...A].map((c, i) => `<text transform="rotate(${ang(i)}) translate(0 ${-r})" y="${size * .34}" font-size="${size}" font-weight="700" text-anchor="middle" style="fill:${fill};font-family:var(--display)">${c}</text>`).join('');
  svg.innerHTML = `<rect width="700" height="560" fill="#5e1019"/><g transform="translate(${cx} ${cy})"><circle r="262" fill="#d9a441"/><circle r="262" fill="none" stroke="#f3d48a" stroke-width="7"/>${ringOf(226, 34, '#3a1408')}<g id="ci-in"><circle r="190" fill="#f7ead0"/><circle r="190" fill="none" stroke="#8a5a1c" stroke-width="5"/>${ringOf(158, 30, '#a51d2d')}${each(26, i => `<path d="M0-190v12" stroke="#8a5a1c" stroke-width="3" transform="rotate(${ang(i + .5)})"/>`)}</g><circle r="112" fill="#d9a441"/><g transform="translate(0 6)"><path d="M-34 74v-26h-14l10-34q-20-52 24-72 54-10 56 38l14 30-14 5 2 22-22 3v34z" fill="#7a3f12"/><path d="M-40 0q-4-54 44-60 38 0 48 34-30-16-52-8-20 10-40 34z" fill="#f7e2a4"/></g><path d="M-18-262h36v78h-36z" fill="none" stroke="#fff" stroke-width="4"/></g>`;
  const wheel = D.$('#ci-in', el); let rot = 0, stop = () => {};
  const draw = () => {
    const n = +k.value; D.$('#ci-ko', el).textContent = n ? `${n} ${n > 1 ? 'letters' : 'letter'}` : 'no change'; D.$('#ci-o', el).textContent = move(t.value, n) || ' ';
    const from = rot, to = -ang(n); stop(); stop = D.tween(260, x => { rot = from + (to - from) * x; wheel.setAttribute('transform', `rotate(${rot})`); }); D.$('#ci-r', el).innerHTML = ''; D.$('#ci-l', el).hidden = true;
  };
  k.oninput = t.oninput = draw;
  D.$('#ci-b', el).onclick = () => {
    const c = move(t.value, +k.value), fit = s => { const l = s.replace(/[^A-Z]/g, ''); return l ? [...l].reduce((a, x) => a + Math.log(freq[A.indexOf(x)] / 100), 0) / l.length : -99; }, t0 = performance.now(), all = each(26, i => move(c, -i) + '\n').trim().split('\n'), best = all.reduce((a, s, i) => fit(s) > fit(all[a]) ? i : a, 0), ms = performance.now() - t0;
    D.$('#ci-l', el).hidden = false; D.$('#ci-l', el).innerHTML = all.map((s, i) => `<li${i === best ? ' class="hit"' : ''}>${String(i).padStart(2, ' ')} ${D.esc(s)}</li>`).join('');
    D.$('#ci-r', el).innerHTML = `<p class="say">${best === +k.value ? `Broken in ${ms < 1 ? 'less than a millisecond' : Math.ceil(ms) + ' milliseconds'}.` : 'The machine guessed wrong.'}</p><p>${best === +k.value ? 'There are only twenty-six positions, so your browser tried them all and chose the line whose letters look most like English.' : 'Your message is short or unusual, so its letters do not look like ordinary English. A person would still spot the right line below at once.'}</p>`;
  };
  draw();
};

/* ---------- Caesar: the leap year ---------- */
D.scenes.leapyear = el => {
  const T = 365.2422, rules = [['none', 'No leap days', 365, 'About one day lost every four years. After 750 years, spring would come in the autumn months.'], ['four', 'One year in four', 365.25, 'Caesar’s rule. It gains about one day in 128 years, which nobody notices in a lifetime.'], ['three', 'One year in three', 365 + 1 / 3, 'The mistake that the priests made after Caesar’s death. Augustus had to stop leap days for years to repair it.'], ['greg', 'Four, but skip three in 400 years', 365.2425, 'The rule of Pope Gregory, 1582, and of your phone. It drifts by about one day in three thousand years.']];
  el.innerHTML = `<div class="split"><div class="pic">${svgOf('ly', 700, 560, 'The year as a circle of seasons')}</div><div><div id="ly-r" class="blocks">${rules.map(r => `<button type="button" data-v="${r[0]}">${r[1]}</button>`).join('')}</div><label class="rng" for="ly-y" style="margin-top:18px">Years after the reform <small id="ly-yo"></small><input type="range" id="ly-y" min="0" max="2000" step="10" value="0"></label><div class="row"><button type="button" class="main" id="ly-go">Let the centuries run</button></div><div aria-live="polite" style="margin-top:16px"><p class="say" id="ly-s"></p><p id="ly-p"></p></div></div></div>
    <p class="fine">The ring shows the real seasons in the northern half of the world. The festival is fixed by the calendar at the first day of spring in year zero. Numbers use a year of 365.2422 days.</p>`;
  const svg = D.$('#ly', el), y = D.$('#ly-y', el); let rule = rules[1], on = false, then = 0, pos = 0;
  const P = (r, a) => `${(350 + r * Math.sin(a)).toFixed(1)} ${(280 - r * Math.cos(a)).toFixed(1)}`, seg = (i, r, R) => { const a = i * Math.PI / 2, b = a + Math.PI / 2; return `M${P(r, a)}L${P(R, a)}A${R} ${R} 0 0 1 ${P(R, b)}L${P(r, b)}A${r} ${r} 0 0 0 ${P(r, a)}z`; };
  const S = [['Spring', '#7fb069'], ['Summer', '#f0b93a'], ['Autumn', '#c9603a'], ['Winter', '#7fa9c9']];
  svg.innerHTML = `<rect width="700" height="560" fill="#251a3d"/>${S.map(([n, c], i) => { const a = i * Math.PI / 2 + Math.PI / 4; return `<path d="${seg(i, 168, 246)}" fill="${c}"/><text transform="translate(${P(207, a).replace(' ', ' ')}) rotate(${i * 90 + 45 + (i === 1 || i === 2 ? 180 : 0)})" y="9" font-size="27" font-weight="700" text-anchor="middle" style="fill:#251a3d;font-family:var(--display)">${n}</text>`; }).join('')}<circle cx="350" cy="280" r="54" fill="#ffd158"/>${each(12, i => `<path d="M350 206v-16" stroke="#ffd158" stroke-width="7" stroke-linecap="round" transform="rotate(${i * 30} 350 280)"/>`)}<path id="ly-a" fill="#fff" fill-opacity=".28"/><g id="ly-m"><path d="M350 128l-15-34h30z" fill="#fff"/><path d="M350 128v-96" stroke="#fff" stroke-width="5"/><circle cx="350" cy="30" r="17" fill="#fff"/><path d="M350 18q7 8 0 12-7-4 0-12zM342 34q8-10 16 0-8 8-16 0z" fill="#c2417a"/></g>`;
  const draw = () => {
    const n = +y.value, d = (rule[2] - T) * n, a = -d / T * 2 * Math.PI, dd = Math.abs(d);
    D.$('#ly-yo', el).textContent = n; D.$('#ly-m', el).setAttribute('transform', `rotate(${a * 180 / Math.PI} 350 280)`);
    const w = D.clamp(Math.abs(a), 0, 6.28); D.$('#ly-a', el).setAttribute('d', w < .01 ? '' : `M350 280L${P(246, 0)}A246 246 0 ${w > Math.PI ? 1 : 0} ${a > 0 ? 1 : 0} ${P(246, a)}z`);
    const si = Math.floor((((a / (Math.PI / 2)) % 4) + 4) % 4 + 1e-6) % 4; // where in the real year the festival now falls
    D.$('#ly-s', el).textContent = dd < .5 ? 'The spring festival is on time.' : `The festival is ${dd < 1.5 ? 'about a day' : Math.round(dd) + ' days'} ${d > 0 ? 'early' : 'late'}${dd > 12 ? `, in ${['spring', 'summer', 'autumn', 'winter'][si]}` : ''}.`;
    D.$('#ly-p', el).textContent = rule[3];
  };
  D.choose(el, '#ly-r button', v => { rule = rules.find(r => r[0] === v); draw(); }, 'four');
  const play = v => { on = v; D.$('#ly-go', el).textContent = v ? 'Pause' : 'Let the centuries run'; };
  D.$('#ly-go', el).onclick = () => { if (+y.value >= 2000) y.value = 0; pos = +y.value; if (D.calm) { y.value = 2000; draw(); } else play(!on); };
  y.oninput = () => { play(false); draw(); };
  D.loop(svg, t => { if (on) { pos = Math.min(2000, pos + Math.min(60, t - then) * .16); y.value = pos; draw(); if (pos >= 2000) play(false); } then = t; });
};

/* ---------- Lucretius: the swerve ---------- */
D.scenes.motes = el => {
  const W = 1000, H = 560, N = 170, tones = ['#ffd158', '#fff3d0', '#ff9d6b', '#8ec5ff'];
  el.innerHTML = `<div class="pic wide"><canvas id="mo" role="img" aria-label="Atoms falling through a beam of light"></canvas></div><div class="split even" style="margin-top:18px"><div><label class="rng" for="mo-s">How much the atoms swerve <small id="mo-o"></small><input type="range" id="mo-s" min="0" max="10" value="0"></label><div class="row"><button type="button" id="mo-r">Start the universe again</button></div></div><div aria-live="polite"><p class="say" id="mo-t"></p><p id="mo-p"></p></div></div><p class="fine">A picture of the argument, and not a simulation of real atoms. Real atoms have no fixed downward direction, and they join by electrical forces.</p>`;
  const cv = D.$('#mo', el), s = D.$('#mo-s', el), rnd = D.rand(21); let A = [], links = [], then = 0, tick = 0, best = 0;
  const reset = () => { A = Array.from({length: N}, (_, i) => ({x: 30 + (i * 67.7) % 940, y: rnd() * H, vx: 0, r: 4 + rnd() * 5, c: i % 4, g: i})); links = []; best = 0; };
  const count = () => { const m = {}; A.forEach(a => m[a.g] = (m[a.g] || 0) + 1); return Math.max(...Object.values(m)); };
  const paint = sheet(cv, W, H, g => {
    g.fillStyle = '#1b1c4a'; g.fillRect(0, 0, W, H); const b = g.createLinearGradient(0, 0, W, H); b.addColorStop(0, '#ffe9b055'); b.addColorStop(1, '#ffe9b010'); g.fillStyle = b; g.beginPath(); g.moveTo(-40, -20); g.lineTo(620, -20); g.lineTo(1040, H + 20); g.lineTo(200, H + 20); g.fill();
    g.strokeStyle = '#ffffff70'; g.lineWidth = 3; g.beginPath(); for (const [a, c] of links) if (Math.abs(a.y - c.y) < 60) { g.moveTo(a.x, a.y); g.lineTo(c.x, c.y); } g.stroke();
    for (const a of A) { g.fillStyle = tones[a.c]; g.beginPath(); g.arc(a.x, a.y, a.r, 0, 7); g.fill(); }
  });
  const tell = () => { const v = +s.value; best = count(); D.$('#mo-o', el).textContent = v ? `${v} of 10` : 'not at all'; D.$('#mo-t', el).textContent = !v ? (best > 1 ? 'The nudges have stopped, but what has joined stays joined.' : 'An endless, silent rain.') : best < 4 ? 'First collisions.' : best < 12 ? 'Clusters are forming.' : 'Something like a world.'; D.$('#mo-p', el).textContent = !v && best < 2 ? 'Every atom keeps to its own line. Nothing meets, so nothing begins. Now move the slider by the smallest amount.' : `The largest group so far has ${best} atoms. Big ones are fragile, and sometimes break apart, just as Lucretius expected of our own world.`; };
  s.oninput = tell; D.$('#mo-r', el).onclick = () => { reset(); tell(); paint(); };
  D.loop(cv, t => {
    const dt = Math.min(40, t - then) / 16; then = t; const v = +s.value, gs = {};
    for (const a of A) { if (v && Math.random() < .004 * v * dt) a.vx += (Math.random() - .5) * v * .16; a.vx *= .996; (gs[a.g] ||= []).push(a); }
    for (const k in gs) { const G = gs[k], vx = G.reduce((x, a) => x + a.vx, 0) / G.length, vy = 1.05 / (1 + Math.log2(G.length) * .35); for (const a of G) { a.x += vx * dt; a.y += vy * dt; a.vx = vx; } if (G.every(a => a.y > H + 20)) for (const a of G) a.y -= H + 60; const mx = G[0].x; if (mx < -20 || mx > W + 20) for (const a of G) a.x += mx < 0 ? W + 30 : -W - 30; if (G.length > 26 && Math.random() < .004) { links = links.filter(([a]) => a.g !== +k); G.forEach(a => { a.g = A.indexOf(a); a.vx = (Math.random() - .5) * 2.4; a.x += (Math.random() - .5) * 90; a.y += (Math.random() - .5) * 90; a.free = t + 2500; }); } }
    if (v) for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { const a = A[i], b = A[j]; if (a.g === b.g || a.free > t || b.free > t) continue; const dx = a.x - b.x, dy = a.y - b.y, q = a.r + b.r + 1; if (dx * dx + dy * dy < q * q) { links.push([a, b]); const [m, n] = [a.g, b.g]; A.forEach(c => { if (c.g === n) c.g = m; }); } }
    paint(); if (++tick % 40 === 0 && count() !== best) tell();
  });
  reset(); tell();
};

/* ---------- Augustus: the powers behind the façade ---------- */
D.scenes.offices = el => {
  const P = [['Command of the frontier provinces', 'Armies', 'The Senate gave him the provinces that happened to contain almost every legion.', '27 BC'], ['The power of a tribune', 'The veto', 'He held no office of tribune. He only had its powers, for life. He could forbid anything, and nobody could touch him.', '23 BC'], ['Authority over other governors', 'Provinces', 'If a governor disagreed, his order outranked theirs.', '23 BC'], ['First name on the Senate’s roll', 'Debate', 'He spoke first. Few people care to disagree with a man who has the army.', '28 BC'], ['Recommending candidates', 'Elections', 'Elections went on. The names he liked tended to win.', 'from the 20s BC'], ['Egypt, and a private fortune', 'Money', 'Egypt was run by his own agent. When the state treasury was short, he lent it money.', '30 BC'], ['Chief priest', 'Religion', 'He waited politely for his rival to die, and then was elected by enormous crowds.', '12 BC']];
  let has = new Set(), inside = 0;
  el.innerHTML = `<div class="split"><div class="pic">${svgOf('of', 700, 520, 'A temple front with seven columns')}</div><div><div class="row" id="of-v" style="margin-bottom:12px"><button type="button" data-v="0">Seen from the street</button><button type="button" data-v="1">Look behind the paint</button></div><div class="blocks" id="of-b"></div></div></div><div aria-live="polite" style="margin-top:18px"><p class="say" id="of-s"></p><p id="of-p" style="max-width:44em"></p></div>`;
  const svg = D.$('#of', el);
  const draw = last => {
    svg.innerHTML = `<rect width="700" height="520" fill="#bfe0ea"/><path d="M0 430h700v90H0z" fill="#d8bd8a"/><path d="M40 470h620v-20H40zM60 450h580v-18H60z" fill="#fff6e2"/><path d="M40 470h620v-7H40zM60 450h580v-6H60z" fill="#d8bf90"/><path d="M80 432V190h540v242z" fill="#7a4a3a"/>${P.map((p, i) => { const x = 116 + i * 78, own = has.has(i) && inside; return `<path d="M${x - 21} 432V206h42v226z" fill="${own ? '#b3261e' : '#fffaf0'}"/><path d="M${x + 6} 432V206h15v226z" fill="${own ? '#7d1711' : '#dccaa8'}"/><path d="M${x - 29} 206l-3-18h64l-3 18zM${x - 29} 432h58v-10h-58z" fill="${own ? '#f4c65a' : '#fffaf0'}"/><text transform="translate(${x - 1} 400) rotate(-90)" font-size="23" font-weight="700" style="fill:${own ? '#fff' : '#6b4a2a'};font-family:var(--display)">${p[1]}</text>`; }).join('')}<path d="M64 188h572v-38H64z" fill="#fffaf0"/><path d="M64 188h572v-7H64z" fill="#d8bf90"/><text x="350" y="177" font-size="25" font-weight="700" text-anchor="middle" letter-spacing="3" style="fill:#8a1c2c;font-family:var(--display)">RES · PVBLICA · RESTITVTA</text><path d="M44 150 350 44l306 106z" fill="#fffaf0"/><path d="M100 142 350 58l250 84z" fill="#2f6f8f"/><path d="M44 150 350 44l306 106" fill="none" stroke="#d39a35" stroke-width="7"/><path d="M350 78l9 18 20 2-15 14 4 20-18-10-18 10 4-20-15-14 20-2z" fill="#f4c65a"/>` +
      (inside && has.size ? `<g><path d="M350 126L${[...has].map(i => `${116 + i * 78} 190M350 126`).join('L')}" stroke="#f4c65a" stroke-width="4" fill="none"/></g>` : '');
    const free = P.filter((_, i) => !has.has(i)).map(p => p[1].toLowerCase());
    D.$('#of-b', el).innerHTML = P.map((p, i) => `<button type="button" data-i="${i}" aria-pressed="${has.has(i)}">${p[0]}</button>`).join('');
    D.$$('[data-i]', el).forEach(b => b.onclick = () => { const i = +b.dataset.i; has.has(i) ? has.delete(i) : has.add(i); draw(i); D.$(`[data-i="${i}"]`, el).focus(); });
    D.$('#of-s', el).textContent = !has.size ? 'The Republic stands. Seven parts of it can say no.' : free.length ? `${has.size} of 7 columns belong to one man.` : 'Nobody is left who can say no, and the building has not changed.';
    D.$('#of-p', el).textContent = last != null && has.has(last) ? `${P[last][3]}. ${P[last][2]}` : free.length ? `Still independent: ${free.join(', ')}.` : 'The inscription is still true to anyone who walks past.';
  };
  D.choose(el, '#of-v button', v => { inside = +v; draw(); }, 0);
};

/* ---------- Ovid: Daphne becomes a laurel ---------- */
D.scenes.daphne = el => {
  el.innerHTML = `<div class="pic">${svgOf('da', 1000, 600, 'Daphne turning into a laurel tree')}</div><div class="river-ui flat"><button class="main" type="button" id="da-go">Play</button><input type="range" id="da-t" min="0" max="1000" value="0" aria-label="How far the change has gone"><output id="da-o"></output></div><div aria-live="polite"><p class="say" id="da-s"></p><p id="da-p" style="max-width:44em"></p></div>`;
  const svg = D.$('#da', el), t = D.$('#da-t', el), L = (a, b, k) => a.map((v, i) => +(v + (b[i] - v) * k).toFixed(1)), ease = k => k * k * (3 - 2 * k), part = (k, a, b) => ease(D.clamp((k - a) / (b - a), 0, 1));
  const words = [[0, 'She runs, and the god is gaining.', 'Cupid has shot them both. Apollo’s arrow makes him love, and Daphne’s makes her want to be left alone.'], [.2, 'She calls to her father, a river god.', 'Destroy this beauty that pleases too well, she prays. Before she has finished, a heaviness takes hold of her limbs.'], [.45, 'Bark closes over her.', 'Her hair becomes leaves and her arms become branches. Her quick feet stick fast in slow roots.'], [.8, 'Only her brightness remains.', 'Apollo puts his hand on the trunk and still feels a heart. If she cannot be his wife, she will be his tree. Emperors and winners wear laurel because of this story. Nobody in the poem asks Daphne again.']];
  const r = D.rand(4), leaves = [];
  // Branches start as arms and strands of hair, and end as a crown.
  const limbs = [[[520, 226, 566, 176, 596, 122, 612, 74], [512, 300, 560, 220, 640, 160, 720, 92]], [[486, 228, 440, 186, 424, 132, 440, 84], [494, 300, 440, 220, 370, 170, 296, 116]], [[500, 170, 476, 160, 440, 168, 404, 180], [500, 290, 470, 210, 420, 120, 400, 52]], [[506, 168, 480, 178, 446, 196, 416, 214], [508, 290, 540, 200, 580, 110, 602, 40]], [[504, 166, 476, 150, 446, 146, 412, 150], [502, 280, 502, 190, 496, 100, 504, 22]]];
  limbs.forEach((l, i) => { for (let j = 0; j < 22; j++) leaves.push([i, .28 + r() * .72, r() * 360, .7 + r() * .8, r(), (r() - .5) * 60, (r() - .5) * 52]); });
  const at = (p, u) => { const v = 1 - u, c = [v ** 3, 3 * v * v * u, 3 * v * u * u, u ** 3]; return [0, 1].map(d => c.reduce((s, w, i) => s + w * p[i * 2 + d], 0)); };
  const bodyA = [500, 214, 540, 214, 536, 262, 526, 300, 520, 332, 556, 400, 590, 470, 596, 520, 560, 536, 520, 530, 486, 540, 452, 536, 430, 520, 462, 460, 476, 400, 482, 340, 478, 300, 470, 262, 466, 214, 500, 214], bodyB = [500, 262, 540, 250, 534, 330, 532, 380, 534, 430, 540, 480, 566, 520, 640, 556, 560, 546, 530, 556, 500, 560, 470, 556, 440, 546, 360, 556, 434, 520, 462, 480, 468, 430, 470, 380, 468, 330, 500, 262];
  const draw = k => {
    const turn = part(k, .3, .85), arm = part(k, .22, .9), grow = part(k, .38, 1), b = L(bodyA, bodyB, turn), skin = D.mix('#d99a6c', '#7a5330', part(k, .3, .75)), robe = D.mix('#f7efe0', '#7a5330', part(k, .32, .72)), dark = D.mix('#d8c5a6', '#573818', part(k, .32, .72)), run = 1 - part(k, .1, .45);
    const body = `M${b[0]} ${b[1]}` + each(6, i => `C${b.slice(2 + i * 6, 8 + i * 6).join(' ')}`) + 'z';
    svg.innerHTML = `<defs><linearGradient id="da-g" x2="0" y2="1"><stop stop-color="${D.mix('#f6c9a0', '#9fd3cf', k)}"/><stop offset="1" stop-color="${D.mix('#fbe7c4', '#e8f2d8', k)}"/></linearGradient></defs><rect width="1000" height="600" fill="url(#da-g)"/><path d="M0 470Q180 380 400 440T1000 400V600H0z" fill="#8fae72"/><path d="M0 540Q300 500 560 530T1000 510V600H0z" fill="#5f8549"/>
      <path d="M620 600Q720 540 1000 548V600z" fill="#7fc0cf"/><g transform="translate(${190 + 74 * part(k, 0, .3)} 520) scale(1.12)"><g transform="rotate(${8 * run})"><path d="M-34 0-6-132q-26-40-10-94h42q22 44 2 96l${26 + 24 * run} 60-6 70h-14l-2-62-40-54-18 60-12 24z" fill="#c98a5a"/><path d="M-16-226q18-14 42 0 20 50 2 104l-46 4q-20-50 2-108z" fill="#a51d2d"/><path d="M-14-220q-50 40-84 ${26 + 20 * run} 40 20 84-10z" fill="#c62f35"/><path d="M18-212L${84 + 10 * run} ${-196 + 14 * (1 - run)}" stroke="#c98a5a" stroke-width="17" stroke-linecap="round"/><circle cx="8" cy="-256" r="24" fill="#c98a5a"/><path d="M-18-256q-2-34 28-34 28 2 24 34-14-16-28-14-16 2-24 14z" fill="#e0a83a"/><path d="M12-300v-16M-12-292l-10-12M34-292l10-12" stroke="#f4c65a" stroke-width="5" stroke-linecap="round"/></g></g>
      ${limbs.map(([a, z], i) => { const p = L(a, z, arm); return `<path d="M${p[0]} ${p[1]}C${p.slice(2).join(' ')}" fill="none" stroke="${i > 1 ? D.mix('#5a2d18', '#6b4524', turn) : skin}" stroke-width="${(i > 1 ? 13 : 16) + turn * 4}" stroke-linecap="round" stroke-opacity="${i > 1 ? 1 : 1}"/>`; }).join('')}
      <path d="${body}" fill="${robe}"/><path d="M${b[2] - 6} ${b[3] + 20}Q${b[8] - 18} ${b[9]} ${b[14] - 26} ${b[15]}L${b[14]} ${b[15]}Q${b[8] + 6} ${b[9]} ${b[2]} ${b[3] + 20}z" fill="${dark}"/><path d="M490 250q6 120-14 270M508 330q4 90 16 190" stroke="${dark}" stroke-width="5" fill="none" stroke-opacity="${.5 + turn * .5}"/>
      <g opacity="${1 - part(k, .5, .82)}" transform="translate(0 ${turn * 40})"><path d="M490 224v-24h20v24z" fill="${skin}"/><ellipse cx="502" cy="178" rx="24" ry="29" fill="${skin}"/><path d="M476 178q-6-42 30-44 28 2 22 34-16-14-30-10-12 6-14 34z" fill="${D.mix('#5a2d18', '#3f6b34', part(k, .3, .6))}"/><path d="M512 176h9M520 182l5 8h-7M510 200q6 3 10-1" stroke="#5a2d18" stroke-width="2.6" fill="none"/></g>
      ${leaves.map(([i, u, a, s, w, ox, oy]) => { const g = D.clamp((grow * 1.7 - w * .7), 0, 1); if (!g) return ''; const p = at(L(limbs[i][0], limbs[i][1], arm), u); return `<path d="M0 0Q12-20 0-46-12-20 0 0z" transform="translate(${(p[0] + ox * g).toFixed(1)} ${(p[1] + oy * g).toFixed(1)}) rotate(${a.toFixed(0)}) scale(${(s * g * 1.15).toFixed(2)})" fill="${['#2f7a4a', '#4d9a56', '#1f5f3c', '#7db35a'][i % 4 ^ (w * 4 | 0) % 4]}"/>`; }).join('')}`;
    const w = words.filter(x => k >= x[0]).pop(); if (D.$('#da-s', el).textContent !== w[1]) { D.$('#da-s', el).textContent = w[1]; D.$('#da-p', el).textContent = w[2]; }
    D.$('#da-o', el).textContent = k < .2 ? 'A runner' : k < .45 ? 'A prayer' : k < .8 ? 'Neither one nor the other' : 'A laurel tree';
  };
  let on = false, k = 0, then = 0; const play = v => { on = v; D.$('#da-go', el).textContent = v ? 'Pause' : 'Play'; };
  D.$('#da-go', el).onclick = () => { if (k >= 1) k = 0; if (D.calm) { k = 1; t.value = 1000; draw(1); } else play(!on); };
  t.oninput = () => { play(false); k = t.value / 1000; draw(k); };
  D.loop(svg, n => { if (on) { k = Math.min(1, k + Math.min(60, n - then) / 14000); t.value = k * 1000; draw(k); if (k >= 1) play(false); } then = n; });
  draw(0);
};

/* ---------- The Caesars: how they came and went ---------- */
D.scenes.heirs = el => {
  const E = [['Augustus', '27 BC to AD 14', 'war', 'bed', 'Won the civil wars. Died at seventy-five.'], ['Tiberius', '14 to 37', 'adopted', 'doubt', 'Stepson and adopted heir. Some said that he was smothered.'], ['Caligula', '37 to 41', 'family', 'killed', 'Great-grandson of Augustus. Cut down by officers of his guard.'], ['Claudius', '41 to 54', 'guard', 'doubt', 'Found behind a curtain and proclaimed by the guard. Probably poisoned.'], ['Nero', '54 to 68', 'adopted', 'suicide', 'Stepson of Claudius. Killed himself when the guard deserted him.'],
    ['Galba', '68 to 69', 'army', 'killed', 'Proclaimed in Spain. Killed in the Forum after seven months.'], ['Otho', '69', 'guard', 'suicide', 'Bought the guard. Took his own life after three months, to end the war.'], ['Vitellius', '69', 'army', 'killed', 'Raised by the legions on the Rhine. Killed when Vespasian’s men took Rome.'], ['Vespasian', '69 to 79', 'army', 'bed', 'Raised by the legions of the east. Died of illness, trying to stand up.'], ['Titus', '79 to 81', 'family', 'bed', 'Son of Vespasian. Died of fever after two years.'],
    ['Domitian', '81 to 96', 'family', 'killed', 'Brother of Titus. Stabbed by members of his own household.'], ['Nerva', '96 to 98', 'senate', 'bed', 'Chosen by the Senate. Died of a stroke or fever.'], ['Trajan', '98 to 117', 'adopted', 'bed', 'Adopted by Nerva. Died travelling home from the east.'], ['Hadrian', '117 to 138', 'adopted', 'bed', 'Adopted by Trajan on his deathbed, or so it was announced.'], ['Antoninus Pius', '138 to 161', 'adopted', 'bed', 'Adopted by Hadrian. Reigned twenty-three years in peace.'],
    ['Marcus Aurelius', '161 to 180', 'adopted', 'bed', 'Adopted by Antoninus. Died on campaign.'], ['Lucius Verus', '161 to 169', 'adopted', 'bed', 'Ruled beside Marcus. Died of illness, perhaps the plague.'], ['Commodus', '177 to 192', 'family', 'killed', 'Son of Marcus. Strangled by a wrestler.']];
  const came = [['adopted', 'Adopted by the emperor before'], ['family', 'Born into the family'], ['army', 'Raised by the legions'], ['guard', 'Raised by the palace guard'], ['senate', 'Chosen by the Senate'], ['war', 'Won a civil war']], left = [['bed', 'Died of age or illness', '#3f7d5a'], ['doubt', 'Suspected murder', '#c98a1c'], ['suicide', 'Took his own life', '#7a4a8a'], ['killed', 'Killed', '#b3261e']];
  const col = x => left.find(l => l[0] === x)[2];
  el.innerHTML = `<div class="row" id="he-m" style="margin-bottom:18px"><button type="button" data-v="time">In order of time</button><button type="button" data-v="came">By how they came to power</button><button type="button" data-v="left">By how it ended</button></div><div class="split"><div class="busts" id="he-g"></div><div><p class="row" id="he-k" style="gap:6px 18px;font-size:17px;margin-bottom:18px">${left.map(l => `<span><i style="display:inline-block;width:14px;height:14px;border-radius:3px;background:${l[2]};vertical-align:-1px;margin-right:7px"></i>${l[1]}</span>`).join('')}</p><div aria-live="polite"><p class="say" id="he-s"></p><p id="he-p"></p></div></div></div><p class="fine">Colours show how each reign ended. Ancient writers liked a murder, so the doubtful cases may have been ordinary deaths.</p>`;
  const bust = (i, c) => `<svg viewBox="0 0 58 62" aria-hidden="true"><path d="M5 62q1-20 17-23v-8h14v8q16 3 17 23z" fill="${c}"/><ellipse cx="29" cy="19" rx="${11.5 + i % 3}" ry="15" fill="#f0dfc4"/><path d="M${17 - i % 2} 17q-1-17 13-17t12 17q-12-8-25 0z" fill="${i % 4 === 3 ? '#e9bd52' : '#6b4a35'}"/>${i > 12 ? '<path d="M19 22q0 14 10 15 11-1 11-15-4 6-11 5-7 1-10-5z" fill="#6b4a35"/>' : ''}<path d="M24 19h3M32 19h3" stroke="#3a2016" stroke-width="2"/></svg>`;
  const pick = i => { D.$('#he-s', el).textContent = `${E[i][0]}, ${E[i][1]}`; D.$('#he-p', el).textContent = E[i][4]; D.$$('[data-e]', el).forEach(b => b.setAttribute('aria-pressed', +b.dataset.e === i)); };
  D.choose(el, '#he-m button', v => {
    const sets = v === 'time' ? [[null, E.map((_, i) => i)]] : (v === 'came' ? came : left).map(([k, t]) => [t, E.map((e, i) => e[v === 'came' ? 2 : 3] === k ? i : -1).filter(i => i >= 0)]);
    D.$('#he-g', el).innerHTML = sets.map(([t, l]) => `<div>${t ? `<h4>${t}, ${l.length}</h4>` : ''}<div class="set">${l.map(i => `<button type="button" data-e="${i}">${bust(i, col(E[i][3]))}${E[i][0]}</button>`).join('')}</div></div>`).join('');
    D.$$('[data-e]', el).forEach(b => b.onclick = () => pick(+b.dataset.e));
    const [a, b] = v === 'time' ? ['Eighteen rulers in 219 years', 'Select a face for the story. Then sort them.'] : v === 'came' ? ['Adoption was the safest road.', 'Of the seven who were adopted, five died of age or illness. Of the four who inherited by birth, one did.'] : ['Half died in bed.', 'Nine died of age or illness, five were killed, two took their own lives and two remain in doubt. In the third century the odds became much worse.'];
    D.$('#he-s', el).textContent = a; D.$('#he-p', el).textContent = b;
  }, 'time');
};
