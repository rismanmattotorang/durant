'use strict';
// Scenes for the chapters on tools, and on spirit and science.

/* ---------- Tools: which human power did it extend? ---------- */
D.scenes.tools = el => {
  // name, date, powers, gift, price, lesson
  const T = [
    ['Cut stone and fire', '3.3 million years ago', ['hand'], 'Meat, warmth, cooked food and evenings to talk in.', 'The first knife was also the first weapon.', 'A tool never has only one use.'],
    ['Farming', 'About 9000 BC', ['muscle'], 'Stored food, villages, and in time cities.', 'Early European farmers were about four centimetres shorter than the foragers before them. Rank and hard labour grew too.', 'A society can gain while its people, for a while, lose.'],
    ['Writing', 'About 3300 BC', ['memory'], 'Law, science, letters, and debts that outlive the lender.', 'Few could read. Whoever kept the records held the power.', 'Ask who gets to hold the tool.'],
    ['Iron', 'About 1200 BC', ['muscle', 'hand'], 'Cheap ploughs and axes that opened new land.', 'Cheap swords for whole armies.', 'Lower the price of a power and you spread it, for good and harm.'],
    ['Paper and print', 'AD 105 and 868', ['voice', 'memory'], 'Books for people who were not rich.', 'Rumour and propaganda travel on the same page. Rulers answered with censorship.', 'More speech needs better readers.'],
    ['Compass and gunpowder', 'About AD 1000', ['reach', 'muscle'], 'Ocean trade that joined the continents.', 'Conquest and slavery at the scale of an ocean.', 'Contact is not the same as friendship.'],
    ['Lens and telescope', 'AD 1609', ['senses'], 'Moons of Jupiter, and later the germs that cause disease.', 'Old certainties, and the freedom of some who questioned them.', 'Seeing further can feel like losing ground.'],
    ['Steam', 'AD 1776', ['muscle', 'reach'], 'British output per worker rose about 46 percent from 1780 to 1840.', 'Average real wages rose only about 12 percent over the same years.', 'Gains do not share themselves.'],
    ['Electricity', '1880s', ['muscle', 'senses'], 'Light after dark, clean motors, the modern home.', 'It took about four decades before productivity jumped.', 'Tools pay off when we redesign the work around them.'],
    ['Nitrogen from air', '1908', ['muscle'], 'Fertilizer that now helps feed about half of humanity.', 'The same chemistry made explosives for two world wars.', 'One discovery, two uses, and people choose.'],
    ['Computer and internet', '1945 onward', ['memory', 'voice', 'reach'], 'Most of what is written down, in every pocket.', 'Privacy, attention, and a few companies holding the keys.', 'Free tools are paid for somehow.'],
    ['Artificial intelligence', 'Now', ['mind', 'memory', 'voice'], 'Drafts, translations, tutors, and protein shapes that won a share of the 2024 Nobel Prize in Chemistry.', 'Not settled. Confident errors, lost work and concentrated power are the main worries.', 'This line is yours to write.'],
  ];
  const P = {mind: ['Judgement', 300, 74], senses: ['Senses', 300, 104], voice: ['Voice', 300, 134], memory: ['Memory', 214, 86], muscle: ['Strength', 226, 212], hand: ['Hands', 402, 282], reach: ['Reach', 340, 392]};
  el.innerHTML = `<div class="split"><div class="pic"><svg viewBox="0 0 600 470" id="tool-svg" role="img" aria-label="A human figure whose powers light up"></svg></div>
    <div><div class="read" aria-live="polite"><h4 id="tool-name"></h4><p id="tool-when" class="fine"></p></div><dl class="weigh"><div><dt>The gift</dt><dd id="tool-gift"></dd></div><div><dt>The price</dt><dd id="tool-cost"></dd></div></dl><p id="tool-lesson" class="lesson"></p></div></div>
    <div class="toolbar" role="group" aria-label="Twelve tools">${T.map((t, i) => `<button type="button" data-v="${i}">${t[0]}</button>`).join('')}</div>`;
  const svg = D.$('#tool-svg', el);
  svg.innerHTML = `<rect width="600" height="470" fill="#33475c"/><g fill="none" stroke="#fff" stroke-opacity=".12">${[70, 130, 190, 250, 310].map(r => `<circle cx="300" cy="235" r="${r}"/>`).join('')}</g>
    <g fill="#5d7690"><path d="M300 40c30 0 48 24 48 54s-20 60-48 60-48-30-48-60 18-54 48-54z"/><path d="M284 146h32v24q54 6 70 42l30 66-26 14-40-62v66l14 130h-42l-22-112-22 112h-42l14-130v-66l-40 62-26-14 30-66q16-36 70-42z"/></g><g id="tool-p"></g>`;
  const g = D.$('#tool-p', svg);
  const at = {mind: [300, 66, 24], senses: [300, 96, 13], voice: [300, 130, 11], memory: [334, 82, 15], muscle: [246, 200, 24], hand: [398, 280, 20], reach: [272, 405, 22]};
  const label = {mind: [430, 52], senses: [120, 98], voice: [430, 140], memory: [470, 94], muscle: [104, 200], hand: [500, 292], reach: [120, 420]};
  D.choose(el, '.toolbar button', v => {
    const i = +v, t = T[i], had = new Set(T.slice(0, i).flatMap(x => x[2]));
    ['name', 'when', 'gift', 'cost', 'lesson'].forEach((k, j) => D.$('#tool-' + k, el).textContent = t[[0, 1, 3, 4, 5][j]]);
    g.innerHTML = Object.keys(at).map(k => { const [x, y, r] = at[k], [lx, ly] = label[k], now = t[2].includes(k), old = had.has(k), c = now ? '#f4b52e' : old ? '#8fd6cf' : '#ffffff55';
      return `<g class="${now ? 'lit' : ''}"><path d="M${x} ${y}L${lx + (lx > 300 ? -8 : 8)} ${ly}" stroke="${c}" stroke-width="${now ? 3 : 1.5}" stroke-opacity="${now || old ? .9 : .4}"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}" fill-opacity="${now ? 1 : old ? .55 : .12}"/><text x="${lx}" y="${ly + 8}" text-anchor="${lx > 300 ? 'start' : 'end'}" style="fill:${now ? '#f4b52e' : '#fff'}" fill-opacity="${now || old ? 1 : .6}" font-size="${now ? 27 : 22}" font-weight="${now ? 700 : 400}">${P[k][0]}</text></g>`; }).join('');
  }, 0);
};

/* ---------- Tools: the bridge ---------- */
D.scenes.steer = el => {
  const S = [
    ['share', 'Who shares the gains', 'A few owners', 'Nearly everyone', 'Scribes kept writing to themselves for two thousand years. The alphabet gave it away.', 'Rich and unequal', 'The crossing works for the few who own it. Everyone else watches from the near side, as in the first decades of steam.'],
    ['check', 'Who can check it', 'Nobody outside', 'Independent inspectors', 'Persia sent inspectors who did not answer to the governor they inspected.', 'Powerful and unchecked', 'It may work well for years. Nobody outside could tell you if it stopped.'],
    ['pace', 'How fast rules and schools adapt', 'Decades behind', 'In step', 'Electric factories needed about forty years to reorganize. AI may not wait that long.', 'Faster than its rules', 'The tool changes each season and the law each decade. Most harm happens in the space between.'],
    ['skill', 'What people keep practising', 'Leave it to the machine', 'Keep learning', 'Every chapter here survived because someone still knew how to read it.', 'Comfortable and dependent', 'Life is easy. Fewer people each year can tell a good answer from a bad one, or say no.'],
  ];
  el.innerHTML = `<div class="split"><div><div class="pic"><svg viewBox="0 0 760 420" id="b-svg" role="img" aria-label="A bridge held up by four towers, one for each choice"></svg></div><div class="read" aria-live="polite"><h4 id="b-t"></h4><p id="b-p"></p></div></div>
    <div class="dials">${S.map((s, i) => `<label for="b-${s[0]}"><b>${s[1]}</b></label><input type="range" id="b-${s[0]}" min="0" max="100" value="${[35, 45, 30, 60][i]}"><p class="ends"><span>${s[2]}</span><span>${s[3]}</span></p><p class="fine">${s[4]}</p>`).join('')}</div></div>
    <p class="fine">The bridge follows simple invented rules: it is only as strong as its weakest tower. It is a way to think, not a forecast. Experts disagree about whether superintelligence will arrive, when, and what it would do.</p>`;
  const svg = D.$('#b-svg', el), ins = S.map(s => D.$('#b-' + s[0], el));
  let v = ins.map(i => +i.value), now = 0;
  const X = [210, 325, 440, 555], y0 = 232;
  const draw = t => {
    const min = Math.min(...v), avg = v.reduce((a, b) => a + b) / 4, ok = D.clamp((min - 20) / 50, 0, 1), top = v.map(k => y0 - 40 - k * 1.25);
    // Deck height: weak towers let it sink.
    const drop = x => { let d = 0; X.forEach((a, i) => { d += (1 - v[i] / 100) ** 2 * 96 * Math.exp(-(((x - a) / 62) ** 2)); }); return y0 + d; };
    const deck = Array.from({length: 53}, (_, i) => 120 + i * 10), line = deck.map(x => `${x} ${drop(x).toFixed(1)}`).join('L');
    const a = D.mix('#3c4a63', '#8fcfd6', ok), b = D.mix('#7b5a63', '#ffe6b8', ok);
    let s = `<defs><linearGradient id="b-g" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="760" height="420" fill="url(#b-g)"/><circle cx="640" cy="${190 - ok * 110}" r="34" fill="#fff6d6" fill-opacity="${.35 + ok * .65}"/>`;
    s += `<path d="M0 420V${y0}h120l22 60-14 60 24 68zM760 420V${y0}H640l-18 70 12 50-20 68z" fill="#1b2938"/><path d="M0 ${y0}h120v9H0zM640 ${y0}h120v9H640z" fill="#6f9a72"/>`;
    s += `<g fill="${D.mix('#f4b52e', '#f4b52e', 0)}">${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${662 + i * 16} ${y0}v-${26 + (i * 37) % 34 + ok * 26}h12v${26 + (i * 37) % 34 + ok * 26}z" fill-opacity="${.35 + ok * .65}"/>`).join('')}</g>`;
    s += `<path d="M152 420q230-34 470 0z" fill="#2f6f8f" fill-opacity=".7"/>`;
    const pts = [[120, y0 - 6], ...X.map((x, i) => [x, top[i]]), [640, y0 - 6]];
    s += X.map((x, i) => `<path d="M${x - 6} 410L${x - 3} ${top[i]}h6L${x + 6} 410z" fill="${v[i] < 40 ? '#d9694a' : '#fff'}"/><text x="${x}" y="${top[i] - 12}" text-anchor="middle" font-size="19" font-weight="700" style="fill:#fff" stroke="#1b2938" stroke-width="4" paint-order="stroke">${['Share', 'Check', 'Pace', 'Skill'][i]}</text>`).join('');
    for (let i = 0; i < pts.length - 1; i++) { const [x1, y1] = pts[i], [x2, y2] = pts[i + 1], m = (x1 + x2) / 2, sag = Math.max(y1, y2) + 24; s += `<path d="M${x1} ${y1}Q${m} ${sag} ${x2} ${y2}" fill="none" stroke="#fff" stroke-width="2.5"/>`; for (let k = 1; k < 5; k++) { const u = k / 5, hx = (1 - u) ** 2 * x1 + 2 * u * (1 - u) * m + u * u * x2, hy = (1 - u) ** 2 * y1 + 2 * u * (1 - u) * sag + u * u * y2; if (hy < drop(hx)) s += `<path d="M${hx} ${hy}V${drop(hx)}" stroke="#fff" stroke-opacity=".6"/>`; } }
    s += `<path d="M${line}" fill="none" stroke="#1b2938" stroke-width="10" stroke-linejoin="round"/><path d="M${line}" fill="none" stroke="#f4b52e" stroke-width="3" transform="translate(0-5)"/>`;
    // Walkers. Few cross when few share, and they stop at a deep sag.
    const n = Math.round(3 + v[0] / 100 * 17), stop = X.find((x, i) => v[i] < 22);
    for (let i = 0; i < 20; i++) { const u = ((i * .618) % 1 + t / 26000 * (1 + avg / 100)) % 1; let x = 60 + u * 640; const go = i < n; if (!go) x = 22 + (i * 29) % 92; else if (stop && x > stop - 26 && x < 640) x = stop - 28 - (i * 7) % 60; const y = x > 120 && x < 640 ? drop(x) - 8 : y0, c = ['#fff', '#ffd978', '#f3a5b1', '#bfe6e0'][i % 4]; s += `<g transform="translate(${x.toFixed(1)} ${(y - Math.abs(Math.sin(t / 190 + i)) * (go ? 1.6 : 0)).toFixed(1)})" fill="${c}"><circle cy="-21" r="4.6"/><path d="M-4.5 0-3-15h6L4.5 0z"/></g>`; }
    svg.innerHTML = s;
  };
  const read = () => {
    v = ins.map(i => +i.value); const min = Math.min(...v), i = v.indexOf(min), s = S[i];
    D.$('#b-t', el).textContent = min >= 70 ? 'A crossing for everyone' : min >= 55 ? `Nearly across. Weakest point: ${s[1].toLowerCase()}` : s[5];
    D.$('#b-p', el).textContent = min >= 70 ? 'All four towers hold. Nothing in history says this is guaranteed, and nothing says it is impossible. Notice that not one of these choices is technical.' : min >= 55 ? 'Strong in most places. One neglected choice still sets the limit for all the others.' : s[6];
    draw(now);
  };
  ins.forEach(i => i.addEventListener('input', read)); read();
  if (!D.calm) D.loop(svg, t => { now = t; draw(t); });
};

/* ---------- Spirit and science: two streams ---------- */
D.scenes.rivers = el => {
  // date, title, distance between the streams (0 to 1), text
  const E = [
    ['Before writing', 'One person, one job', 0, 'Healer, priest and star-watcher were often the same person. A story about the sky was also a calendar.'],
    ['1600 BC', 'Egypt: the surgeon and the spell', .16, 'A surgical manual reasons through 48 injuries case by case. On the back of the same roll are eight magic spells.'],
    ['700 BC', 'Babylon: omens, carefully filed', .06, 'Priests recorded the planets for centuries to read the gods’ intentions. The records outlived the reason, and became astronomy.'],
    ['500 BC', 'India and China: ask for reasons', .36, 'Indian sceptics rejected scripture as proof. The Buddha told listeners to judge a teaching by its fruits. Confucius advised respecting spirits and attending to people.'],
    ['AD 830', 'Baghdad: knowledge as worship', .1, 'Scholars of several faiths translated Greek, Persian and Indian science. Prayer times and the direction of Mecca set real problems for astronomers.'],
    ['AD 850', 'China: the elixir that exploded', .14, 'Alchemists looking for immortality mixed sulphur and saltpetre. Their search for eternal life gave the world gunpowder.'],
    ['1350', 'Damascus: the mosque timekeeper', .12, 'Ibn al-Shatir kept the hours of prayer and rebuilt the mathematics of the planets.'],
    ['1633', 'Rome: the trial', .8, 'Copernicus, who moved the Earth on paper, was a church canon. Ninety years later Galileo was tried for insisting it was so. The quarrel was about evidence, and about who may interpret scripture.'],
    ['1687', 'Newton: one law, one lawgiver', .34, 'Newton joined the falling apple and the Moon in one law. He believed he was reading God’s design.'],
    ['1859', 'Darwin, and the story of a war', 1, 'Evolution removed the need for separate creations. Some churches fought it and some accepted it. Popular books then told all of history as a war, which historians now reject.'],
    ['1931', 'A priest and the first moment', .4, 'Father Georges Lemaître proposed that the universe began from one tiny state. He kept his physics and his faith in separate rooms, both open.'],
    ['Today', 'Wary neighbours', .5, 'About 76 percent of people identified with a religion in 2020. A review of 47 trials found moderate evidence that meditation programs ease anxiety and depression, and no good evidence that they sharpen attention. Faiths now publish on AI.'],
  ];
  const F = {
    talk: ['In conversation', .12, 'Traditions bring long practice with suffering, duty and restraint. Science brings tests. Baghdad and Lemaître are the precedents. The danger is borrowing each other’s authority: comfort offered as evidence, or evidence offered as meaning.'],
    apart: ['Side by side', .55, 'One asks how, the other asks why, and they rarely speak. It is peaceful. The danger is a very powerful tool that everybody can explain and nobody has asked the purpose of.'],
    war: ['At odds', 1.12, 'Both become badges, as they did around 1633 and 1859. The danger is that people accept or refuse medicine, climate findings or AI safety because of who said it.'],
  };
  const W = 1500, H = 420, n = E.length, X = i => 70 + i * 108, mid = i => 210 + Math.sin(i * .9) * 20;
  el.innerHTML = `<div class="pic"><svg id="v-svg" role="img" aria-label="Two streams, one gold and one turquoise, that join and separate over time"></svg></div>
    <input type="range" id="v-t" min="0" max="${n}" step="1" value="0" aria-label="Move along the river">
    <div class="split"><div class="read" aria-live="polite"><p class="fine" id="v-d"></p><h4 id="v-h"></h4><p id="v-p"></p></div>
    <div><p><b>After today</b> <span class="fine">speculation</span></p><div class="toolbar" id="v-f">${Object.entries(F).map(([k, f]) => `<button type="button" data-v="${k}">${f[0]}</button>`).join('')}</div><p class="fine">The past does not decide between them. In every century above, people did.</p></div></div>`;
  const svg = D.$('#v-svg', el), t = D.$('#v-t', el);
  let fut = 'talk', gap = F.talk[1], cam = 0, stop = () => {};
  const smooth = p => p.reduce((s, [x, y], i) => { if (!i) return `M${x} ${y}`; const [a, b] = p[i - 1], h = (x - a) / 2; return s + `C${a + h} ${b} ${x - h} ${y} ${x} ${y}`; }, '');
  const wide = () => svg.clientWidth > 620 || !svg.clientWidth && innerWidth > 720;
  const paint = () => {
    const i = +t.value, gs = E.map(e => e[2]), p = d => [[-80, 210], ...gs.map((g, k) => [X(k), mid(k) + d * (12 + g * 120)])];
    const f = d => [[X(n - 1), mid(n - 1) + d * (12 + gs[n - 1] * 120)], [X(n - 1) + 116, mid(n) + d * (12 + gap * 124)], [W + 60, mid(n) + d * (12 + gap * 132)]];
    const vw = wide() ? W : 560, x0 = wide() ? 0 : D.clamp(cam - 280, 0, W - 560), x = X(Math.min(i, n - 1)), g = i < n ? gs[i] : gap;
    svg.setAttribute('viewBox', `${x0} 0 ${vw} ${H}`);
    const line = (d, c, w, extra = '') => `<path d="${smooth(p(d))}" fill="none" stroke="${c}" stroke-width="${w}" ${extra}/><path d="${smooth(f(d))}" fill="none" stroke="${c}" stroke-width="${w}" stroke-opacity=".75" stroke-dasharray=".1 40" stroke-linecap="round"/>`;
    svg.innerHTML = `<rect x="0" width="${W}" height="${H}" fill="#241650"/><g style="mix-blend-mode:screen">${line(-1, '#f4b52e', 30, 'stroke-opacity=".95"')}</g><g style="mix-blend-mode:screen">${line(1, '#1aa79f', 30, 'stroke-opacity=".95"')}</g>
      <g class="flow" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2.5" stroke-dasharray="16 40" stroke-linecap="round"><path d="${smooth(p(-1))}"/><path d="${smooth(p(1))}"/></g>
      <text x="${x0 + 20}" y="40" style="fill:#ffd978" font-size="24" font-weight="700">Meaning</text><text x="${x0 + 132}" y="40" style="fill:#7fe0d8" font-size="24" font-weight="700">Tested knowledge</text>
      ${i < n ? `<path d="M${x} ${mid(i) - 12 - g * 120}V${mid(i) + 12 + g * 120}" stroke="#fff" stroke-width="3"/>` : ''}
      ${E.map((e, k) => `<g class="ev" data-i="${k}" style="cursor:pointer"><rect x="${X(k) - 54}" width="108" height="${H}" fill="#fff" fill-opacity="${k === i ? .08 : 0}"/><circle cx="${X(k)}" cy="${mid(k)}" r="${k === i ? 13 : 7}" fill="#fff"/>${k % 2 === 0 || k === i || !wide() ? `<text x="${X(k)}" y="${H - 16}" text-anchor="middle" style="fill:#fff" fill-opacity="${k === i ? 1 : .75}" font-size="${k ? 22 : 19}" font-weight="${k === i ? 700 : 400}">${k === 0 ? 'Early' : e[0]}</text>` : ''}</g>`).join('')}
      <text x="${W - 90}" y="${H - 16}" text-anchor="middle" style="fill:#fff" font-size="22">Next</text>`;
  };
  const show = () => {
    const i = +t.value, e = E[i], f = F[fut];
    D.$('#v-d', el).textContent = e ? e[0] : 'After today, speculation'; D.$('#v-h', el).textContent = e ? e[1] : f[0]; D.$('#v-p', el).textContent = e ? e[3] : f[2];
    stop(); const from = cam, to = i < n ? X(i) : W; stop = D.tween(500, k => { cam = D.lerp(from, to, k); paint(); });
  };
  t.addEventListener('input', show);
  svg.addEventListener('click', ev => { const k = ev.target.closest('.ev'); if (k) { t.value = k.dataset.i; show(); } });
  let ready = false;
  D.choose(el, '#v-f button', k => { fut = k; const a = gap, b = F[k][1]; if (ready) { t.value = n; show(); } stop(); const from = cam; stop = D.tween(700, u => { gap = D.lerp(a, b, u); if (ready) cam = D.lerp(from, W, u); paint(); }); }, 'talk');
  ready = true; show();
  addEventListener('resize', paint); addEventListener('leaf-change', paint);
};

/* ---------- One quiet minute ---------- */
D.scenes.breath = el => {
  const Q = ['What would you still want to learn if a machine already knew it?', 'Which old habit of yours was once somebody’s invention?', 'What should never be made faster?', 'If someone read your civilization from one clay tablet, what should it say?', 'What do you believe that no experiment could change?', 'Who paid the price for the tool you used most today?'];
  el.innerHTML = `<div class="breath"><svg viewBox="-200 -200 400 400" id="h-svg" role="img" aria-label="A circle that grows as you breathe in and shrinks as you breathe out">${[178, 140, 102].map((r, i) => `<circle r="${r}" fill="#8f78dd" fill-opacity="${.16 + i * .12}"/>`).join('')}<circle id="h-c" r="70" fill="#f4b52e"/><circle r="188" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="4"/><circle id="h-r" r="188" fill="none" stroke="#fff" stroke-width="4" pathLength="1" stroke-dasharray="0 1" transform="rotate(-90)"/></svg>
    <div class="read"><h4 id="h-t" aria-live="polite">Ready when you are</h4><p id="h-p">Four seconds in, six seconds out. If you want music, turn it on at the top of the page.</p><button type="button" class="main" id="h-b">Begin</button></div></div>`;
  const c = D.$('#h-c', el), r = D.$('#h-r', el), h = D.$('#h-t', el), p = D.$('#h-p', el), b = D.$('#h-b', el);
  let run = false, t0 = 0, q = 0, word = '';
  const end = done => { run = false; b.textContent = 'Begin again'; c.setAttribute('r', 70); if (done) { r.setAttribute('stroke-dasharray', '1 0'); h.textContent = Q[q++ % Q.length]; p.textContent = 'Keep it for the rest of the day. There is no answer key.'; } else { r.setAttribute('stroke-dasharray', '0 1'); h.textContent = 'Ready when you are'; } };
  const step = () => {
    if (!run) return; const s = (performance.now() - t0) / 1000; if (s >= 60) return end(true);
    const k = s % 10, u = k < 4 ? k / 4 : 1 - (k - 4) / 6, e = .5 - Math.cos(u * Math.PI) / 2, w = k < 4 ? 'Breathe in' : 'Breathe out';
    if (D.calm) c.setAttribute('fill-opacity', .4 + e * .6); else c.setAttribute('r', 62 + e * 108);
    r.setAttribute('stroke-dasharray', `${s / 60} 1`); if (w !== word) h.textContent = word = w; requestAnimationFrame(step);
  };
  b.onclick = () => { if (run) return end(false); run = true; word = ''; t0 = performance.now(); p.textContent = 'Let the shoulders drop. Nothing here is graded.'; b.textContent = 'Stop'; step(); };
};
