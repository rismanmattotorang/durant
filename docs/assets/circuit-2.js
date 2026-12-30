'use strict';
// Book 14 scenes: chapters 4 to 8. The tools are in circuit-hero.js and at the top of circuit-1.js.

/* ---------- 1948: six questions ---------- */
D.scenes.twenty = el => {
  let left, goal, asked, bits, note = '';
  lay(el, svgOf('tw-v', 640, 470, 'A house with sixty-four windows. The lit ones may hide the lamp'), sub('Ask') + `<div class="row" style="flex-direction:column;align-items:stretch">${btn('tw-u', 'Is it in the upper half of what is left?')}${btn('tw-l', 'Is it in the left half of what is left?')}${btn('tw-o', 'Is it the first window that is left?')}</div>` + row(btn('tw-0', 'Hide the lamp again'), 1) + talk('tw'), 'Six bits, six yes or no answers, are enough for one of sixty-four, because two times itself six times is sixty-four. Twenty good questions are enough for one in a million. The worth of an answer is worked out with Shannon’s formula from the number of windows before and after.');
  const v = D.$('#tw-v', el), rnd = () => Math.floor(Math.random() * 64);
  const show = () => {
    v.innerHTML = plate(640, 470, '#14373f') + stars(40, 640, 130, 8) + sh('M96 74L266 26L436 74z', RED, 2) + sh(re(108, 74, 316, 366), SAND, 2.4) + fl(re(392, 74, 32, 366), '#0c2b27', .18)
      + each(64, i => { const c = i % 8, r = i / 8 | 0, x = 122 + c * 36.500, y = 88 + r * 42, on = left.includes(i), won = left.length === 1 && on; return (won ? glow(x + 13, y + 15, 60, 'a') : '') + sh(re(x, y, 27, 31), on ? (won ? '#fffbe0' : MUST) : DTEAL, 1.4) + ln(`M${x + 13.500} ${y}v31M${x} ${y + 14}h27`, 1.4, INK, .6) + (won ? man(x + 13, y + 31, .4, RED, {arm: 'wave'}) : ''); }) + sh(re(60, 436, 412, 14), BROWN, 1.6)
      + tx(536, 92, 'Bits in hand', 18, CREAM) + each(6, i => { const k = D.clamp(bits - i, 0, 1), y = 378 - i * 48; return sh(re(496, y, 80, 40), '#0b2430', 2) + fl(re(498, y + 38 - 36 * k, 76, 36 * k), PHOS, .9); }) + tx(536, 444, `${bits.toFixed(1)} of 6`, 21, CREAM);
  };
  const ask = f => { const S = f(), yes = S.includes(goal), was = left.length; left = left.filter(i => S.includes(i) === yes); const got = Math.log2(was / left.length); asked++; bits += got; show(); const done = left.length === 1; ['u', 'l', 'o'].forEach(k => D.$(`#tw-${k}`, el).disabled = done); if (done) keep(D.$('#tw-0', el));
    tell('tw', done ? `Found, with ${asked} question${asked > 1 ? 's' : ''}.` : `${yes ? 'Yes' : 'No'}. ${left.length} windows are left.`, done ? (asked > 6 ? 'Six would have been enough. A question to which you expect a no tells you little.' : asked < 6 ? 'That was luck. On the average nobody can do it in fewer than six.' : 'Exactly six. Each answer was worth one whole bit, and more than that no yes or no can give.') : `That answer was worth ${got.toFixed(2)} bits. ${got > .9 ? 'It cut the doubt in half.' : yes ? '' : 'You had nearly expected it.'}`); };
  const half = key => { const s = [...left].sort((a, b) => key(a) - key(b)); return s.slice(0, Math.ceil(s.length / 2)); };
  D.$('#tw-u', el).onclick = () => ask(() => half(i => i)); D.$('#tw-l', el).onclick = () => ask(() => half(i => (i % 8) * 8 + (i >> 3))); D.$('#tw-o', el).onclick = () => ask(() => [left[0]]);
  const reset = () => { left = Array.from({length: 64}, (_, i) => i); goal = rnd(); asked = 0; bits = 0; ['u', 'l', 'o'].forEach(k => D.$(`#tw-${k}`, el).disabled = false); show(); tell('tw', 'Behind one window there is a lamp.', 'You know nothing yet. That is six bits of not knowing.'); }; D.$('#tw-0', el).onclick = reset; reset();
};

/* ---------- 1948: noise ---------- */
D.scenes.noise = el => {
  const A = ['........................', '....##............##....', '....###..........###....', '....####........####....', '....################....', '...##################...', '...####..######..####...', '...####..######..####...', '...##################...', '.######.###..###.######.', '...######.#..#.######...', '.########..##..########.', '....################....', '......############......', '........................', '........................'], bitsOf = A.join('').split('').map(c => +(c === '#'));
  let how = 'one', seed = 5;
  lay(el, svgOf('no-v', 640, 430, 'The picture as it was sent and as it arrived'), slider('no-n', 'Bits that the storm turns over', 0, 25, 8) + sub('How to send it') + row(D.chips([['one', 'As it is'], ['three', 'Everything three times'], ['ham', 'With Hamming’s check bits']], 'no')) + row(btn('no-g', 'Send it again', 1), 1) + talk('no'), 'Hamming’s code adds three check bits to each four, and can mend one mistake in every group of seven. It is the real code of 1950, worked out here bit by bit. The codes in a telephone are far better, and come within a hair of Shannon’s limit.');
  const v = D.$('#no-v', el), n = D.$('#no-n', el);
  const send = () => { const r = D.rand(seed * 7919 + 13), p = n.value / 100, flip1 = b => r() < p ? 1 - b : b;
    if (how === 'one') return [bitsOf.map(flip1), 384];
    if (how === 'three') return [bitsOf.map(b => +(flip1(b) + flip1(b) + flip1(b) > 1)), 1152];
    const out = []; for (let i = 0; i < 384; i += 4) { const [a, b, c, d] = bitsOf.slice(i, i + 4), w = [a ^ b ^ d, a ^ c ^ d, a, b ^ c ^ d, b, c, d].map(flip1), s = (w[0] ^ w[2] ^ w[4] ^ w[6]) + 2 * (w[1] ^ w[2] ^ w[5] ^ w[6]) + 4 * (w[3] ^ w[4] ^ w[5] ^ w[6]); if (s) w[s - 1] ^= 1; out.push(w[2], w[4], w[5], w[6]); } return [out, 672]; };
  const pic = (b, x, y, ref) => sh(re(x - 6, y - 6, 252, 172), '#08261f', 2.4) + each(384, i => { const X = x + (i % 24) * 10, Y = y + (i / 24 | 0) * 10; return b[i] ? fl(re(X, Y, 9, 9), ref && !ref[i] ? ORG : PHOS) : ref && ref[i] ? fl(re(X, Y, 9, 9), ORG, .45) : ''; });
  const show = () => {
    const [got, cost] = send(), wrong = got.filter((b, i) => b !== bitsOf[i]).length, r = D.rand(seed + 3), amp = 3 + n.value * 1.5; D.$('#no-n-o', el).textContent = `${n.value} in a hundred`;
    let z = 'M44 250'; for (let i = 1; i < 90; i++) z += `L${44 + i * 6.200} ${N(250 + (r() - .5) * amp * 2)}`;
    v.innerHTML = plate(640, 430, '#d9b25a') + tx(164, 40, 'Sent', 20) + tx(476, 40, 'Arrived', 20) + pic(bitsOf, 44, 58) + pic(got, 356, 58, bitsOf) + ln('M290 140H344m-12-9l12 9-12 9', 4) + ln(z, 3.500, RED) + tx(320, 306, 'the line', 18)
      + tx(44, 346, 'Bits on the line', 18, INK, 'start') + sh(re(44, 356, 552, 30), CREAM, 1.6) + fl(re(46, 358, 548 * 384 / 1152, 26), TEAL) + fl(re(46 + 548 / 3, 358, 548 * (cost - 384) / 1152, 26), ORG) + tx(56, 377, '384 for the picture', 16, WHITE, 'start') + (cost > 384 ? tx(56 + 548 / 3, 377, `${cost - 384} to protect it`, 16, INK, 'start') : '');
    tell('no', wrong ? `${wrong} of 384 dots are wrong.` : 'Every dot is right.', how === 'one' ? 'The cat is exposed to the weather. A wrong dot cannot be told from a right one.' : how === 'three' ? 'Two out of three win. It works, and costs three times as much, and Shannon knew that one could do better.' : n.value > 12 ? 'Two mistakes in one group of seven are too many for this code. In heavy weather a longer code is needed.' : 'Three check bits point to the place of the mistake, and it is turned back. The code says more than it must, and cleverly.');
  };
  n.oninput = show; D.$('#no-g', el).onclick = () => { seed++; show(); }; D.choose(el, '[data-no]', k => { how = k; show(); }, 'one');
};

/* ---------- 1966: Eliza ---------- */
D.scenes.eliza = el => {
  const SWAP = {i: 'you', me: 'you', my: 'your', mine: 'yours', am: 'are', you: 'I', your: 'my', yours: 'mine', are: 'am', myself: 'yourself', yourself: 'myself', "i'm": 'you are', "you're": 'I am', was: 'were'};
  const turn = s => s.toLowerCase().replace(/[.?!,]+$/g, '').split(/\s+/).map(w => SWAP[w.replace('’', "'")] || w).join(' ');
  const R = [
    [/\b(?:computer|computers|machine|machines|program)\b/i, ['Do machines worry you?', 'What do you think that machines have to do with it?'], 'If the word computer or machine appears, answer with a fixed sentence.'],
    [/\bi(?:'m|’m| am) (.+)/i, ['How long have you been $?', 'Do you think it is normal to be $?'], 'If it says “I am” and something, ask how long, and hand the something back.'],
    [/\bi feel (.+)/i, ['Do you often feel $?', 'What makes you feel $?'], 'If it says “I feel” and something, hand it back with “often”.'],
    [/\bmy (mother|father|sister|brother|wife|husband|son|daughter|children|parents|family)\b(.*)/i, ['Tell me more about your family.', 'Who else in your family comes to mind?'], 'If a member of the family appears, ask about the family. This one was a joke about doctors of the soul.'],
    [/\bmy (.+)/i, ['Why do you say that your $?', 'Does it matter to you that your $?'], 'If it says “my” and something, turn “my” into “your”, and ask.'],
    [/\bbecause (.+)/i, ['Is that the real reason?', 'What other reasons might there be?'], 'If it says “because”, doubt it politely.'],
    [/\bi (?:want|need) (.+)/i, ['What would it mean to you if you got $?', 'Why do you want $?'], 'If it says “I want” or “I need”, ask what it would mean.'],
    [/\byou (.+)/i, ['We were speaking of you, and not of me.', 'What makes you think that I $?'], 'If it says “you”, turn the talk back to the speaker.'],
    [/\?$/, ['Why do you ask?', 'What answer would please you most?'], 'If it ends with a question mark, answer with a question.'],
    [/.*/, ['Please go on.', 'I see. And then?', 'What does that suggest to you?'], 'If nothing fits, say something that always fits.'],
  ];
  let count = {}, log = [];
  el.innerHTML = `<div class="split"><div class="pic"><div style="background:#0b2b26;border:12px solid ${CREAM};border-radius:18px;box-shadow:inset 0 0 60px #000a;padding:18px 20px;height:400px;overflow-y:auto;font:18px/1.5 ui-monospace,Menlo,Consolas,monospace;color:${PHOS}" id="ez-l" tabindex="0" role="log" aria-label="The conversation"></div></div><div>
    <label for="ez-i" style="display:block;margin:0 0 6px;font-weight:700">Say something</label><input type="text" id="ez-i" maxlength="80" autocomplete="off" placeholder="I am tired of my work">
    <div class="row" style="margin-top:10px">${btn('ez-g', 'Send', 1)}${btn('ez-0', 'Leave the room')}</div>${sub('Or borrow a line')}<div class="row">${['I am a little sad.', 'My mother never calls.', 'Do you understand me?', 'I feel that you listen.', 'It rained all day.'].map(t => `<button type="button" data-ez="1">${t}</button>`).join('')}</div>${talk('ez')}</div></div><p class="fine">The rules are ours, made after Weizenbaum’s of 1966, and there are ten of them. He had a few dozen. What you type stays on this page and is not sent anywhere.</p>`;
  const L = D.$('#ez-l', el), I = D.$('#ez-i', el);
  const paint = () => { L.innerHTML = log.map(([w, t]) => `<p style="margin:0 0 8px;color:${w ? '#ffd9a0' : PHOS}">${w ? '&gt; ' : ''}${D.esc(t)}</p>`).join(''); L.scrollTop = L.scrollHeight; };
  const say = t => { t = t.trim(); if (!t) return; const i = R.findIndex(r => r[0].test(t)), r = R[i], m = t.match(r[0]), a = r[1][(count[i] = (count[i] ?? -1) + 1) % r[1].length]; log.push([1, t], [0, a.replace('$', turn(m[1] || ''))]); paint(); tell('ez', 'How it was done', r[2]); };
  const reset = () => { log = [[0, 'How do you do. Please tell me what is on your mind.']]; count = {}; paint(); tell('ez', 'Nobody is there.', 'She does not know what a mother is, or rain. She looks for a word, and turns the sentence round.'); };
  D.$('#ez-g', el).onclick = () => { say(I.value); I.value = ''; }; I.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); say(I.value); I.value = ''; } }; D.$('#ez-0', el).onclick = reset; D.$$('[data-ez]', el).forEach(b => b.onclick = () => say(b.textContent)); reset();
};

/* ---------- 1958: one artificial cell ---------- */
D.scenes.neuron = el => {
  const SET = {camps: [[.2, .3, 0], [.28, .52, 0], [.36, .22, 0], [.16, .7, 0], [.42, .42, 0], [.62, .62, 1], [.74, .4, 1], [.82, .7, 1], [.68, .84, 1], [.88, .3, 1], [.54, .8, 1]], cross: [[.22, .24, 0], [.3, .32, 0], [.18, .36, 0], [.78, .76, 0], [.7, .68, 0], [.82, .64, 0], [.24, .76, 1], [.32, .68, 1], [.18, .66, 1], [.76, .24, 1], [.68, .32, 1], [.82, .36, 1]]};
  let pts, w, step = 0, kind = 0, set = 'camps', timer = 0;
  lay(el, svgOf('nn-v', 640, 440, 'Orange and teal points, and the line that the cell has drawn between them', 'style="cursor:crosshair;touch-action:manipulation"'), row(D.chips([['camps', 'Two camps'], ['cross', 'A cross']], 'nn')) + sub('Add a point of your own: press on the picture') + row(D.chips([['0', 'Orange'], ['1', 'Teal']], 'nk')) + row(btn('nn-1', 'Look at one point', 1) + btn('nn-g', 'Learn until it is right') + btn('nn-0', 'Forget'), 1) + talk('nn'), 'This is Rosenblatt’s rule of 1958. If the cell is right, nothing changes. If it is wrong, the line is pushed a little towards the point. When a line exists the rule will find it, which was proved. Minsky and Papert’s book of 1969 is about what no line can do.');
  const v = D.$('#nn-v', el), X = x => 40 + x * 560, Y = y => 400 - y * 360, f = p => w[0] + w[1] * p[0] + w[2] * p[1] > 0 ? 1 : 0, bad = () => pts.filter(p => f(p) !== p[2]);
  const show = (hit = null) => {
    // The side of the line that the cell calls teal.
    const C = [[0, 0], [1, 0], [1, 1], [0, 1]], g = p => w[0] + w[1] * p[0] + w[2] * p[1], poly = []; C.forEach((c, i) => { const n = C[(i + 1) % 4], a = g(c), b = g(n); if (a > 0) poly.push(c); if (a > 0 !== b > 0) { const t = a / (a - b); poly.push([c[0] + (n[0] - c[0]) * t, c[1] + (n[1] - c[1]) * t]); } });
    v.innerHTML = plate(640, 440) + fl(re(40, 40, 560, 360), ORG, .2) + (poly.length > 2 ? sh(path(poly.map(p => [X(p[0]), Y(p[1])])) + 'z', '#a9d3c8', 3) : '') + pts.map(p => { const x = X(p[0]), y = Y(p[1]), wrong = f(p) !== p[2]; return (p === hit ? glow(x, y, 46, 'a') : '') + (p[2] ? sh(re(x - 11, y - 11, 22, 22), TEAL, 2) : sh(ci(x, y, 12), ORG, 2)) + (wrong ? ln(`M${x - 6} ${y - 6}l12 12m0-12l-12 12`, 3.500, INK) : ''); }).join('') + ln(re(40, 40, 560, 360), 2.4);
  };
  const say = (a, b) => { const n = bad().length; tell('nn', a || (n ? `${n} of ${pts.length} points are on the wrong side.` : 'Every point is on its own side.'), b || (n ? `The cell has looked at ${step} points so far. A cross marks the ones that it gets wrong.` : `It took ${step} looks. Nobody told the cell where to put the line. It was only told when it was wrong.`)); };
  const one = () => { const b = bad(), p = b.length ? b[step % b.length] : pts[step % pts.length]; step++; const e = p[2] - f(p); w = [w[0] + e * .16, w[1] + e * p[0] * .4, w[2] + e * p[1] * .4]; show(p); };
  const halt = () => { clearInterval(timer); timer = 0; D.$('#nn-g', el).textContent = 'Learn until it is right'; };
  const finish = () => { halt(); show(); if (bad().length) say(`${step} looks, and still wrong.`, 'It will never be right. No straight line has the orange corners on one side and the teal corners on the other. Two layers of cells could do it, and in 1969 nobody had a good way to teach two layers.'); else say(); };
  D.$('#nn-1', el).onclick = () => { halt(); one(); say(); };
  D.$('#nn-g', el).onclick = () => { if (timer) { halt(); return; } const end = step + (set === 'cross' ? 90 : 600); if (D.calm) { while (bad().length && step < end) one(); return finish(); } D.$('#nn-g', el).textContent = 'Pause'; timer = setInterval(() => { if (!bad().length || step >= end) return finish(); one(); say(); }, 55); };
  const reset = () => { halt(); w = [.1, -.5, .32]; step = 0; show(); say('The cell knows nothing yet.', 'Its line is where chance put it. Orange should be on the one side, and teal on the other.'); };
  D.$('#nn-0', el).onclick = reset; v.onclick = e => { const [x, y] = spot(e, v, 640, 440), a = (x - 40) / 560, b = (400 - y) / 360; if (a < 0 || a > 1 || b < 0 || b > 1) return; pts.push([a, b, kind]); show(); say(); };
  D.choose(el, '[data-nk]', k => { kind = +k; }, '0'); D.choose(el, '[data-nn]', k => { set = k; pts = SET[k].map(p => [...p]); reset(); }, 'camps');
};

/* ---------- 1956: the dock ---------- */
D.scenes.dock = el => {
  lay(el, svgOf('dk-v', 760, 500, 'Two ships. The left is loaded by hand and the right with a crane'), slider('dk-h', 'Hours since work began', 0, 144, 0) + row(btn('dk-g', 'Work', 1), 1) + talk('dk'), 'Each ship takes 5,000 tons. The costs are McLean’s own sums from 1956: $5.83 a ton for loose cargo and $0.158 for boxes. The pace on the left is that of the Warrior in 1954, six days. The pace on the right is a box of eighteen tons every seven minutes, and later cranes were faster. The Ideal-X herself carried only fifty-eight boxes.', 'wide');
  const v = D.$('#dk-v', el), h = D.$('#dk-h', el); let stop = null;
  const hull = (x, k, boxes) => { const cols = 9, n = Math.round(k * 36); return sh(`M${x} 330H${x + 330}L${x + 300} 410H${x + 24}z`, boxes ? TEAL : BROWN, 2.4) + fl(`M${x + 12} 362H${x + 318}L${x + 300} 410H${x + 24}z`, '#0c2b27', .25) + sh(re(x + 14, 262, 46, 68), CREAM, 2) + each(2, i => fl(re(x + 22 + i * 18, 272, 11, 11), DTEAL)) + sh(re(x + 24, 236, 20, 26), ORG, 2)
    + each(n, i => { const c = i % cols, r = i / cols | 0, X = x + 72 + c * 26, Y = 306 - r * 24; return boxes ? sh(re(X, Y, 25, 23), HUE[(i * 7) % 5], 1.3) + ln(`M${X + 7} ${Y + 4}v15m6-15v15m6-15v15`, 1, INK, .5) : sh([`M${X + 2} ${Y + 23}Q${X - 2} ${Y + 4} ${X + 12} ${Y + 5}Q${X + 26} ${Y + 4} ${X + 22} ${Y + 23}z`, re(X + 2, Y + 6, 20, 17), ci(X + 12, Y + 13, 9.500)][i % 3], [SAND, '#b98a5a', CREAM][(i * 5) % 3], 1.2); }); };
  const show = () => {
    const t = +h.value, a = D.clamp(t / 144, 0, 1), b = D.clamp(t / 32.400, 0, 1), day = Math.floor(t / 24) + 1; D.$('#dk-h-o', el).textContent = t ? `${t} hours, day ${Math.min(6, day)}` : 'nothing yet';
    v.innerHTML = plate(760, 500, '#cfe3dc') + fl(re(0, 380, 760, 120), '#3b8a96') + each(8, i => ln(`M${20 + i * 98} ${440 + (i % 3) * 18}q18-8 36 0`, 2.4, WHITE, .5)) + sh(re(0, 210, 380, 0), SAND, 0)
      + tx(190, 40, 'With hooks and shoulders', 22) + tx(570, 40, 'With one crane', 22) + ln('M380 24V476', 2, GRN, .6, 'stroke-dasharray="8 8"') + hull(26, a, 0) + hull(406, b, 1)
      + (a < 1 ? each(7, i => { const k = D.calm ? i / 7 : (i / 7 + t * .13) % 1, x = 356 - k * 210, y = 330 - Math.sin(k * Math.PI) * 5; return man(x, y, .66, HUE[i % 5], {hat: 'cap', left: 1, arm: 'up'}) + sh(`M${x - 11} ${y - 50}q8-12 20-4q8 10-4 14h-14z`, SAND, 1.2); }) : tx(190, 214, 'Six days, and the ship can go', 18, GRN))
      + (b < 1 ? at(570, 330, 1, ln('M130 0V-210M130-196H-60M130-150L60-196', 11, INK) + ln('M130 0V-210M130-196H-60M130-150L60-196', 7, ORG) + (() => { const k = D.calm ? .5 : (t * .55) % 1, y = -150 + Math.abs(Math.sin(k * Math.PI)) * 70; return ln(`M${-50 + k * 90}-196V${N(y)}`, 2.4) + sh(re(-64 + k * 90, y, 28, 24), RED, 1.4); })()) + man(728, 330, .7, BLUE, {hat: 'hard', arm: 'up', left: 1}) : tx(570, 214, 'A day and a half. It is already at sea', 18, GRN))
      + card(190, 446, `$${num(a * 5000 * 5.83)} so far`, 22) + card(570, 446, `$${num(b * 5000 * .158)} so far`, 22);
    tell('dk', !t ? 'Two ships, and the same cargo.' : b < 1 ? `${num(a * 100)} in a hundred, and ${num(b * 100)} in a hundred.` : a < 1 ? 'The right-hand ship has gone.' : 'Twenty-nine thousand dollars, or eight hundred.', !t ? 'On the left work many men who know their trade. On the right works one crane.' : b < 1 ? 'The men on the left are not slow. There are only so many things.' : a < 1 ? `It is day ${day}. The left-hand ship pays for the pier and the crew, and has earned nothing yet.` : 'The ship on the right has crossed half the ocean by now. A ship earns only while it moves.');
  };
  h.oninput = () => { stop?.(); show(); }; D.$('#dk-g', el).onclick = () => { stop?.(); const s = +h.value >= 144 ? 0 : +h.value; stop = D.tween(9000 * (1 - s / 144) + 300, k => { h.value = s + (144 - s) * k; show(); }); }; show();
};

/* ---------- Stacking for three ports ---------- */
D.scenes.stow = el => {
  const P = {S: ['Singapore', ORG], C: ['Colombo', MUST], R: ['Rotterdam', TEAL]}, Q = [...'CRSRCSRCS']; let st, i, done, digs;
  lay(el, svgOf('st-v', 640, 470, 'A ship with three stacks, and a row of boxes waiting on the quay'), row([0, 1, 2].map(k => btn(`st-${k}`, ['Left stack', 'Middle stack', 'Right stack'][k])).join('')) + row(btn('st-u', 'Take the last one back') + btn('st-n', 'Empty the ship'), 1) + talk('st'), 'Boxes come to the quay in any order. Real ships carry thousands, and a computer makes the plan, which must also keep the weight low, the cold boxes near a plug, and the dangerous ones apart. Every dig costs time, and it happens every day.');
  const v = D.$('#st-v', el);
  const crate = (x, y, k, s = 1) => sh(re(x, y, 124 * s, 46 * s), P[k][1], 2) + each(9, j => ln(`M${N(x + (10 + j * 13) * s)} ${N(y + 5 * s)}V${N(y + 41 * s)}`, 1.2, INK, .35)) + card(x + 62 * s, y + 23 * s, s === 1 ? P[k][0] : k, s === 1 ? 17 : 16);
  const show = () => { v.innerHTML = plate(640, 470, '#cfe3dc') + fl(re(0, 330, 640, 140), '#3b8a96') + sh('M40 262H560L532 372H76z', RED, 2.6) + fl('M54 316H546L532 372H76z', '#0c2b27', .25) + sh(re(56, 120, 70, 142), CREAM, 2.2) + each(6, j => fl(re(66 + (j % 2) * 28, 134 + (j / 2 | 0) * 30, 20, 16), DTEAL)) + sh(re(74, 84, 30, 36), ORG, 2)
      + st.map((s, c) => [0, 1, 2].map(r => { const x = 142 + c * 134, y = 212 - r * 50; return s[r] ? crate(x, y, s[r]) : ln(re(x, y, 124, 46), 1.8, GRN, .5, 'stroke-dasharray="6 6"'); }).join('')).join('')
      + tx(30, 404, i < 9 ? 'On the quay. The next one is at the left' : 'The quay is empty', 18, CREAM, 'start') + Q.slice(i).map((k, j) => crate(30 + j * 66, 416, k, .48)).join(''); };
  const count = () => { const s = st.map(a => [...a]); let n = 0; for (const p of 'SC') for (const a of s) { const low = a.indexOf(p); if (low < 0) continue; const move = a.slice(low).filter(x => x !== p); n += move.length; a.splice(low, a.length, ...move); } return n; };
  const say = () => { [0, 1, 2].forEach(k => D.$(`#st-${k}`, el).disabled = st[k].length > 2 || i > 8); D.$('#st-u', el).disabled = !done.length; show();
    if (i < 9) tell('st', `Next: a box for ${P[Q[i]][0]}.`, i ? 'What leaves first should lie on top.' : 'The ship calls at Singapore, then at Colombo, and at Rotterdam last. Where do you put it?');
    else { digs = count(); keep(D.$('#st-n', el)); tell('st', digs ? `${digs} box${digs > 1 ? 'es have' : ' has'} to be dug out.` : 'Nobody has to dig.', digs ? 'Somewhere a box lies under one that goes further. It must be lifted off, set down on the quay, and put back. Try again.' : 'Every box can be lifted straight off in its port. You have done what a planner is paid for.'); } };
  [0, 1, 2].forEach(k => D.$(`#st-${k}`, el).onclick = () => { st[k].push(Q[i++]); done.push(k); say(); }); D.$('#st-u', el).onclick = () => { st[done.pop()].pop(); i--; say(); };
  const reset = () => { st = [[], [], []]; i = 0; done = []; say(); }; D.$('#st-n', el).onclick = reset; reset();
};

/* ---------- 1958: Keeling's curve ---------- */
D.scenes.keeling = el => {
  const T = [[1958, 315.200], [1959, 315.980], [1965, 320.040], [1970, 325.680], [1975, 331.130], [1980, 338.760], [1985, 346.120], [1990, 354.450], [1995, 360.970], [2000, 369.710], [2005, 380.020], [2010, 390.100], [2012, 394.060], [2013, 396.700]];
  const sea = f => 3.050 * Math.sin((f - .110) * 2 * Math.PI) - .700 * Math.sin((f - .040) * 4 * Math.PI), val = y => along(T, y - .5) + sea(y % 1), MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  let mode = 'all';
  lay(el, svgOf('kc-v', 640, 470, 'The curve of carbon dioxide on Mauna Loa'), slider('kc-y', 'Month', 0, 657, 0) + row(D.chips([['all', 'All the years'], ['one', 'One year, close up']], 'kc')) + row(btn('kc-g', 'Let the years pass', 1), 1) + talk('kc'), 'Yearly means are those published by NOAA and the Scripps Institution. The seasonal wave is drawn as an average wave of the right size, so a single month may differ a little from the real reading. Real readings have small gaps.');
  const v = D.$('#kc-v', el), i = D.$('#kc-y', el); let stop = null;
  const show = () => {
    const y = 1958.2 + i.value / 12, yr = Math.floor(y + 1e-6), mo = Math.min(11, Math.floor((y - yr) * 12 + .01)), c = val(y), f = y - yr, leaf = D.clamp(.5 + .5 * Math.sin((f - .28) * 2 * Math.PI), 0, 1); D.$('#kc-y-o', el).textContent = `${MON[mo]} ${yr}`; i.setAttribute('aria-valuetext', `${MON[mo]} ${yr}, ${num(c)} parts in a million`);
    const all = mode === 'all', a = all ? 1958 : yr, b = all ? 2013 : yr + 1, lo = all ? 308 : Math.floor(val(yr + .74)) - 2, hi = all ? 400 : lo + 11, X = t => 76 + (t - a) / (b - a) * 540, Y = p => 318 - (p - lo) / (hi - lo) * 268;
    let d = ''; const from = all ? 1958.2 : yr, to = all ? y : Math.min(y, yr + 1); for (let t = from; t <= to + 1e-6; t += all ? .06 : .02) d += `${d ? 'L' : 'M'}${N(X(t))} ${N(Y(val(t)))}`; d += (d ? 'L' : 'M') + `${N(X(to))} ${N(Y(val(to)))}`;
    v.innerHTML = plate(640, 470) + (all ? [320, 340, 360, 380, 400] : [lo + 2, lo + 5, lo + 8, lo + 11]).map(p => ln(`M76 ${N(Y(p))}H616`, 1.2, GRN, .3) + tx(68, Y(p) + 6, p, 17, GRN, 'end')).join('') + (all ? [1960, 1970, 1980, 1990, 2000, 2010].map(t => tx(X(t), 344, t, 17)).join('') : ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'].map((t, k) => tx(X(yr + (k + .5) / 12), 344, t, 17)).join('')) + ln('M76 318H616M76 318V36', 2.4) + ln(d, all ? 3.400 : 6, ORG) + sh(ci(X(to), Y(val(to)), 8), RED, 2)
      + tx(92, 62, `${c.toFixed(1)}`, 40, INK, 'start') + tx(92, 84, 'parts in a million', 16, GRN, 'start')
      // A northern wood that takes in its breath and lets it out.
      + fl('M0 440Q320 410 640 440V470H0z', LEAF) + each(11, k => { const x = 40 + k * 56, s = .44 + (k % 3) * .06; return at(x, 450 + (k % 2) * 6, s, fl(re(-4, -44, 8, 44), BROWN) + ln('M0-40L-14-62M0-46L14-70M0-50V-84', 4, BROWN) + (leaf > .06 ? `<g opacity="${N(leaf)}">${sh(ci(0, -72, 16 + 14 * leaf, 18 + 14 * leaf), D.mix(MUST, LEAF, leaf), 1.4)}</g>` : '')); }) + tx(320, 372, leaf > .55 ? 'The northern woods are breathing in' : leaf < .3 ? 'The leaves are down, and give it back' : f < .5 ? 'The buds are opening' : 'The leaves turn', 18, GRN);
    const first = +i.value < 3; tell('kc', first ? '29 March 1958: the pen writes 313.' : `${num(c)} parts in a million.`, first ? 'The mean of that first month came out near 316. Nobody knew what would come next.' : +i.value < 14 ? 'It has gone up in spring and down in summer. Keeling thought at first that something was broken.' : yr < 1965 ? 'Each winter ends a little higher than the last.' : yr < 1990 ? `That is ${num(along(T, y - .5) - 315)} more than in 1958. The teeth are the breath of the woods, and the slope is ours.` : 'Before the engines it had stood near 280 for thousands of years. In May 2026 the mean was about 432.');
  };
  i.oninput = () => { stop?.(); show(); }; D.choose(el, '[data-kc]', m => { mode = m; show(); }, 'all');
  D.$('#kc-g', el).onclick = () => { stop?.(); const s = +i.value >= 650 ? 0 : +i.value, e = mode === 'one' ? Math.min(657, s + 24) : 657; stop = D.tween(mode === 'one' ? 7000 : 10000, k => { i.value = s + (e - s) * k; show(); }); };
};

/* ---------- 1974: chlorine and ozone ---------- */
D.scenes.ozone = el => {
  let mode = 'atom', n = 0, stop = null, ph = 0;
  lay(el, svgOf('oz-v', 640, 450, 'High air with molecules of ozone and one atom of chlorine'), row(D.chips([['atom', 'One atom'], ['pact', 'The treaty']], 'oz')) + `<div id="oz-a">${row(btn('oz-g', 'Let the sun in', 1) + btn('oz-0', 'Start again'), 1)}</div><div id="oz-b">${slider('oz-y', 'The treaty is signed in', 1980, 2020, 1987)}</div>` + talk('oz'), 'The figure of a hundred thousand for one atom is the usual rough estimate. The curve of the treaty is a simple model of ours, made to agree with two published results: that the layer is expected to heal in the second half of this century, and that without a treaty about two thirds would have been gone by 2065.');
  const v = D.$('#oz-v', el), y = D.$('#oz-y', el), O = (x, y0, c = BLUE, s = 1) => sh(ci(x, y0, 13 * s), c, 1.6) + fl(ci(x - 4 * s, y0 - 4 * s, 3.500 * s), '#fff', .6);
  const o3 = (x, y0) => O(x - 13, y0 + 7) + O(x + 13, y0 + 7) + O(x, y0 - 11), o2 = (x, y0) => O(x - 9, y0, PALE) + O(x + 9, y0, PALE);
  const atom = () => { const p = ph % 1, cx = 320, cy = 200, hit = p > .35, R = D.rand(4), gone = Math.min(20, Math.round(n / 100000 * 20));
    v.innerHTML = plate(640, 450, '#163a55') + glow(600, 20, 220, 'a', n ? .9 : .35) + each(20, i => { const x = 60 + (i % 5) * 130 + (R() - .5) * 36, yy = 60 + (i / 5 | 0) * 84 + (R() - .5) * 24; return Math.hypot(x - cx, yy - cy) < 82 ? '' : i < gone ? `<g opacity=".55">${o2(x, yy)}</g>` : o3(x, yy); })
      + (n >= 100000 ? '' : n ? (hit ? o2(cx + 40 + p * 34, cy - 34 - p * 20) + O(cx - 22, cy + 8) : o3(cx + 60 - p * 110, cy)) : '') + glow(cx - 40, cy, 54, 'g', .8) + sh(ci(cx - 44, cy, 21), LEAF, 2) + tx(cx - 44, cy + 7, 'Cl', 20, INK)
      + sh(re(120, 372, 400, 54), CREAM, 2) + tx(320, 408, `${num(n)} molecules of ozone broken`, 21); };
  const model = s => { let c = 1, m = 1; const out = []; for (let t = 1980; t <= 2070; t++) { c = t < s + 7 ? c * 1.028 : 1 + (c - 1) * .972; m = c; out.push([t, D.clamp(100 - 7.100 * (c - 1), 5, 100)]); } return out; };
  const pact = () => { const s = +y.value, P = model(s), Q = model(3000), X = t => 74 + (t - 1980) / 90 * 540, Y = p => 350 - p / 100 * 290, now = P.at(-1)[1], low = Math.min(...P.map(p => p[1])), hurt = 100 - low; D.$('#oz-y-o', el).textContent = s;
    v.innerHTML = plate(640, 450) + [0, 50, 100].map(p => ln(`M74 ${Y(p)}H614`, 1.2, GRN, .35) + tx(66, Y(p) + 6, p, 17, GRN, 'end')).join('') + [1980, 2000, 2020, 2040, 2060].map(t => tx(X(t), 378, t, 17)).join('') + fl(path(P.map(([t, p]) => [X(t), Y(p)])) + `L${X(2070)} 350L74 350z`, BLUE, .4) + ln(path(Q.map(([t, p]) => [X(t), Y(p)])), 4, RED, .9, 'stroke-dasharray="10 8"') + ln(path(P.map(([t, p]) => [X(t), Y(p)])), 6, DTEAL) + ln(`M${X(s)} 60V350`, 2.4, ORG) + card(D.clamp(X(s), 130, 540), 400 + 20, `Signed in ${s}`, 18, MUST) + tx(X(2040), Y(44), 'never signed', 18, RED, 'end') + tx(82, 52, 'Ozone, where 100 is the year 1980', 17, GRN, 'start');
    tell('oz', s === 1987 ? 'Signed in 1987, as it was.' : s < 1987 ? `Signed ${1987 - s} years sooner.` : `Signed ${s - 1987} years later.`, s <= 1988 ? 'The layer thins for some years more, because the gases last so long, and then slowly heals.' : `At the worst ${num(hurt)} in a hundred would have been lost, and in 2070 ${num(100 - now)} in a hundred would still be missing. Waiting for certainty has a price.`); };
  const draw = () => mode === 'atom' ? atom() : pact();
  const say0 = () => tell('oz', 'One atom, torn from a spray can.', 'It has floated up for years. Down here it would have been harmless.');
  D.$('#oz-g', el).onclick = () => { stop?.(); const s = n >= 100000 ? 0 : n; tell('oz', 'It breaks one, and is free again.', 'The chlorine takes one oxygen, loses it to another, and looks for the next. It is not used up.'); stop = D.tween(7000, k => { n = Math.round(s + (100000 - s) * k ** 2.500); ph = k * 26; if (mode === 'atom') atom(); }, () => { n = 100000; if (mode === 'atom') { atom(); tell('oz', 'A hundred thousand, and the atom is still there.', 'In the end it meets something else, and is washed out with the rain. The veil that it has torn keeps us from being burnt.'); } }); };
  D.$('#oz-0', el).onclick = () => { stop?.(); n = 0; ph = 0; atom(); say0(); }; y.oninput = pact;
  D.choose(el, '[data-oz]', m => { mode = m; stop?.(); D.$('#oz-a', el).hidden = m !== 'atom'; D.$('#oz-b', el).hidden = m === 'atom'; draw(); if (m === 'atom') say0(); }, 'atom');
};

/* ---------- 1969: packets ---------- */
D.scenes.packets = el => {
  const T = {la: ['Los Angeles', 104, 364], sf: ['Stanford', 62, 214], ut: ['Utah', 192, 200], tx: ['Texas', 290, 360], il: ['Illinois', 388, 190], dc: ['Washington', 520, 256], bo: ['Boston', 566, 130]}, E = [['la', 'sf'], ['la', 'ut'], ['la', 'tx'], ['sf', 'ut'], ['ut', 'il'], ['tx', 'dc'], ['il', 'dc'], ['il', 'bo'], ['dc', 'bo'], ['tx', 'il']], MSG = ['LO ', 'AND ', 'BEHO', 'LD'], COL = [ORG, MUST, RED, PHOS];
  let dead = new Set(), stop = null, dots = [], got = [];
  lay(el, svgOf('pk-v', 640, 440, 'Seven towns joined by lines. Press on a town to knock it out').replace('role="img"', 'role="group"'), row(btn('pk-g', 'Send the message', 1) + btn('pk-0', 'Mend everything')) + talk('pk'), 'The first network joined places like these, and the lines are simplified. Each packet carries the address, its number and a few letters. Real packets hold up to some fifteen hundred characters, and cross an ocean in less time than a blink.');
  const v = D.$('#pk-v', el);
  const route = salt => { const R = D.rand(salt * 91 + 7), dist = {la: 0}, prev = {}, open = new Set(Object.keys(T).filter(t => !dead.has(t))); while (open.size) { const u = [...open].reduce((a, b) => (dist[b] ?? 1e9) < (dist[a] ?? 1e9) ? b : a); open.delete(u); if (dist[u] === undefined) break; E.forEach(([a, b]) => { const w = a === u ? b : b === u ? a : null; if (!w || !open.has(w)) return; const d = dist[u] + 1 + R() * 1.600; if (d < (dist[w] ?? 1e9)) { dist[w] = d; prev[w] = u; } }); } if (dist.bo === undefined || dead.has('bo')) return null; const p = ['bo']; while (p[0] !== 'la') p.unshift(prev[p[0]]); return p; };
  const html = () => plate(640, 440, '#0f3f3c') + E.map(([a, b]) => { const off = dead.has(a) || dead.has(b), p = `M${T[a][1]} ${T[a][2]}L${T[b][1]} ${T[b][2]}`; return ln(p, 7, '#08261f') + ln(p, 3, off ? GREY : PHOS, off ? .35 : .8, off ? 'stroke-dasharray="5 9"' : ''); }).join('')
    + Object.entries(T).map(([k, [t, x, yy]]) => { const off = dead.has(k), fix = k === 'la' || k === 'bo', g = at(x, yy + 16, .56, off ? sh('M-40 0L-20-44 0-20 18-60 40-10 30 6z', GREY, 3) + ln('M-18-60L18-90M18-60L-18-90', 7, RED) : imp(0, 0)) + tx(x, yy + 46, t, 17, off ? GREY : CREAM); return fix ? `<g>${g}</g>` : hot('pk', k, `${t}, ${off ? 'dead. Press to mend' : 'working. Press to knock out'}`, fl(re(x - 34, yy - 66, 68, 120), '#fff', 0) + g); }).join('')
    + sh(re(24, 24, 230, 46), CREAM, 1.6) + MSG.map((m, i) => mono(36 + [0, 40, 92, 158][i], 54, m.trim(), 22, [ORG, '#a8741c', RED, TEAL][i])).join('') + sh(re(392, 24, 224, 46), CREAM, 1.6) + MSG.map((m, i) => got.includes(i) ? mono(404 + [0, 40, 92, 158][i], 54, m.trim(), 22, [ORG, '#a8741c', RED, TEAL][i]) : '').join('') + tx(26, 92, 'Sent', 16, PALE, 'start') + tx(384, 53, 'Arrived', 16, PALE, 'end')
    + dots.map(d => glow(d.x, d.y, 22, 'w', .7) + sh(re(d.x - 13, d.y - 9, 26, 18), COL[d.i], 1.6) + tx(d.x, d.y + 6, d.i + 1, 15, INK)).join('');
  const show = () => again(v, 'pk', html(), k => { stop?.(); dots = []; got = []; dead.has(k) ? dead.delete(k) : dead.add(k); show(); tell('pk', dead.has(k) ? `${T[k][0]} is silent.` : `${T[k][0]} is back.`, 'Nobody has to be told. The next packet will find out by itself.'); });
  D.$('#pk-g', el).onclick = () => { stop?.(); got = []; const R = MSG.map((_, i) => route(i + 1 + dead.size * 5)); if (!R[0]) { dots = []; show(); return tell('pk', 'There is no way through.', 'If every road is cut, no cleverness helps. A network needs more roads than it uses.'); }
    const ways = new Set(R.map(r => r.join())).size; tell('pk', 'Four packets are on their way.', 'Each town looks at the address and passes the packet on to a neighbour.');
    stop = D.tween(4200, k => { dots = []; R.forEach((r, i) => { const t = D.clamp((k - i * .1) / .7, 0, 1) * (r.length - 1), a = Math.min(r.length - 2, Math.floor(t)), q = t - a, [, x, yy] = T[r[a]], [, x2, y2] = T[r[a + 1]]; if (t >= r.length - 1) { if (!got.includes(i)) got.push(i); } else if (k > i * .1) dots.push({i, x: x + (x2 - x) * q, y: yy + (y2 - yy) * q}); }); show(); }, () => { dots = []; got = [0, 1, 2, 3]; show(); tell('pk', 'All four have arrived.', dead.size ? `${[...dead].map(k => T[k][0]).join(' and ')} ${dead.size > 1 ? 'are' : 'is'} dead, and it did not matter. They went round.` : `They took ${ways > 1 ? 'different roads' : 'the same road'}, and were put in order at the end by their numbers.`); }); };
  D.$('#pk-0', el).onclick = () => { stop?.(); dead.clear(); dots = []; got = []; show(); say0(); };
  const say0 = () => tell('pk', 'Los Angeles has something to say to Boston.', 'Send it. Then press on a town in the middle, and send it again.'); show(); say0();
};

/* ---------- 29 October 1969 ---------- */
D.scenes.login = el => {
  let n = 0; const W = 'LOGIN';
  lay(el, svgOf('lg-v', 640, 430, 'Two terminals, in Los Angeles and at Stanford, and two men on the telephone'), row([...W].map((c, i) => `<button type="button" data-lg="${i}" aria-label="Type ${c}" style="font-weight:700;min-width:52px">${c}</button>`).join('')) + row(btn('lg-0', 'Mend it, and try again', 1), 1) + talk('lg'), 'Charley Kline typed in Los Angeles, and Bill Duvall watched at the Stanford Research Institute. What they say here is put together from what they told later. The logbook has one line for it: talked to SRI, host to host. About an hour later the whole word went through.');
  const v = D.$('#lg-v', el);
  const T = [['Half past ten in the evening.', 'Kline has a headset on, and Duvall is at the other end of the telephone. Type an L.'], ['Did you get the L?', 'Got the L, says the telephone. The first letter has crossed.'], ['Did you get the O?', 'Got the O. Three hundred and fifty miles, two different computers.'], ['It has fallen over.', 'When the G came the computer at Stanford helpfully wanted to finish the word, and sent back three letters at once. Nothing had been made ready for more than one. The first message on the internet is LO.']];
  const show = () => { const crash = n === 3; v.innerHTML = plate(640, 430, '#24433f') + stars(26, 640, 120, 29) + crt(154, 250, 1.36, mono(8, 32, W.slice(0, n), 30) + (n < 3 ? fl(re(10 + n * 18, 12, 14, 24), PHOS, .8) : '') + mono(8, 62, 'UCLA', 15, '#4fae86'), CREAM, {keys: 1}) + crt(486, 250, 1.36, crash ? each(10, i => fl(re(0, i * 7, 96 - (i * 37) % 60, 4), i % 2 ? RED : PHOS, .7)) : mono(8, 32, W.slice(0, Math.min(n, 2)), 30) + mono(8, 62, 'SRI', 15, '#4fae86'), ORG, {keys: 1})
      + ln('M262 226C300 330 350 330 390 226', 6, '#08261f') + ln('M262 226C300 330 350 330 390 226', 3, crash ? RED : PHOS) + man(60, 416, 1.1, BLUE, {arm: 'hold', long: 1, hair: '#6a4426'}) + man(584, 416, 1.1, MUST, {arm: 'hold', left: 1, hair: '#2a1a14'}) + (crash ? glow(486, 170, 130, 'r', .8) + card(486, 64, 'crash', 22, RED, WHITE) : n ? card(486, 64, `Got the ${W[n - 1]}`, 19) + card(154, 64, `Did you get the ${W[n - 1]}?`, 19) : card(320, 64, '29 October 1969', 20)); D.$$('[data-lg]', el).forEach((b, i) => b.disabled = i !== n || crash); D.$('#lg-0', el).disabled = !n; tell('lg', ...T[n]); };
  D.$$('[data-lg]', el).forEach((b, i) => b.onclick = () => { n = i + 1; show(); (n < 3 ? D.$(`[data-lg="${n}"]`, el) : D.$('#lg-0', el)).focus({preventScroll: true}); }); D.$('#lg-0', el).onclick = () => { n = 0; show(); D.$('[data-lg="0"]', el).focus({preventScroll: true}); }; show();
};
