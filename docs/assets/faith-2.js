'use strict';
// Book 4 scenes: chapters 6 to 11.

/* ---------- Wisdom: completing the square ---------- */
D.scenes.square = el => {
  let b = 10, c = 39, step = 0, stop = () => {}, slide = 0;
  lay(el, svgOf('sq', 640, 600, 'A square of unknown side with two strips beside it'), `<p class="say" id="sq-e"></p><label class="rng" for="sq-b">Roots to add <small id="sq-bo"></small><input type="range" id="sq-b" min="2" max="14" step="2" value="10"></label><label class="rng" for="sq-c">They make together <small id="sq-co"></small><input type="range" id="sq-c" min="8" max="96" value="39"></label><div class="row"><button type="button" class="main" id="sq-n">Next step</button><button type="button" id="sq-0">Start again</button></div>${talk('sq')}`,
  'He wrote it all out in words, with no letters for the unknown, and gave a second proof with four strips instead of two. He also passed over negative answers, because no field has a side of minus thirteen.');
  const svg = D.$('#sq', el), num = v => Math.abs(v - Math.round(v)) < 1e-9 ? String(Math.round(v)) : v.toFixed(2);
  const draw = () => {
    const h = b / 2, S = c + h * h, x = Math.sqrt(S) - h, k = 400 / (x + h), X = 120, Y = 100, a = x * k, w = h * k, sl = 1 - slide, box = (x0, y0, W, H, f, t, big = 24, col = '#1d1206') => `<rect x="${x0}" y="${y0}" width="${W}" height="${H}" fill="${f}" stroke="#fff" stroke-width="3"/>${W > 30 && H > 20 ? word(x0 + W / 2, y0 + H / 2 + big / 3, t, Math.min(big, Math.max(15, Math.min(W, H) / 3)), col) : ''}`;
    let s = `<rect width="640" height="600" fill="#0c5c8a"/>${each(33, i => `<path d="M${i * 20} 0V600M0 ${i * 20}H640" stroke="#fff" stroke-opacity=".07"/>`)}`;
    s += box(X, Y, a, a, '#ffd45e', 'square');
    if (step >= 1) s += box(X + a + sl * 60, Y, w, a, '#7fd3e6', `${h} roots`, 22) + box(X, Y + a + sl * 60, a, w, '#7fd3e6', `${h} roots`, 22);
    if (step >= 2) s += `<rect x="${X + a}" y="${Y + a}" width="${w}" height="${w}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="8 7"/>` + (step === 2 ? word(X + a + w / 2, Y + a + w / 2 + 10, '?', 34, '#fff') : '');
    if (step >= 3) s += `<g opacity="${slide}">${box(X + a, Y + a, w, w, '#f08a4b', `${h} × ${h} = ${h * h}`, 24)}</g>`;
    if (step >= 1 && step < 4) s += `<path d="M${X} ${Y - 16}H${X + a}" stroke="#fff" stroke-width="3"/>` + word(X + a / 2, Y - 26, 'the root', 20, '#fff');
    if (step >= 4) s += `<path d="M${X} ${Y - 16}H${X + a + w}M${X} ${Y - 24}v16M${X + a + w} ${Y - 24}v16M${X + a} ${Y - 24}v16" stroke="#fff" stroke-width="3"/>` + word(X + a + w / 2, Y - 28, h, 24, '#ffb98a') + word(X + a / 2, Y - 28, num(x), 26, '#ffd45e') + word(X + 200, 550, `Whole side: ${num(x + h)}`, 26, '#fff');
    svg.innerHTML = s;
    D.$('#sq-bo', el).textContent = b; D.$('#sq-co', el).textContent = c;
    D.$('#sq-e', el).textContent = `One square and ${b} roots make ${c}`;
    tell('sq', ...[
      ['A square whose side nobody knows', `We are told only that the square, with ${b} of its own sides laid next to it, comes to ${c}. In our shorthand, x² + ${b}x = ${c}.`],
      ['Share the roots between two sides', `Each strip is ${h} wide and as long as the unknown side. The yellow and blue together measure ${c}.`],
      ['One corner is missing', 'The shape is almost a square. What would complete it?'],
      [`Add ${h} times ${h}`, `The corner is ${h * h}. The whole square is now ${c} plus ${h * h}, which is ${S}.`],
      [`The answer is ${num(x)}`, `A square of ${S} has a side of ${num(x + h)}. Take away the strip of ${h}, and the root is ${num(x)}. ${b === 10 && c === 39 ? 'This is al-Khwarizmi’s own example, and schoolbooks repeated it for eight hundred years.' : 'He gave a rule that never fails, for every number. That is what we mean by an algorithm.'}`],
    ][step]);
    D.$('#sq-n', el).textContent = ['Lay the roots beside it', 'What is missing?', 'Complete the square', 'Read the answer', 'Show it again'][step];
  };
  const go = n => { stop(); step = n; slide = n === 1 || n === 3 ? 0 : 1; if (n === 3) { stop = D.tween(900, k => { slide = k; draw(); }); } else if (n === 1) stop = D.tween(900, k => { slide = k; draw(); }); draw(); };
  D.$('#sq-n', el).onclick = () => go((step + 1) % 5); D.$('#sq-0', el).onclick = () => go(0);
  D.$('#sq-b', el).oninput = e => { stop(); slide = 1; b = +e.target.value; draw(); }; D.$('#sq-c', el).oninput = e => { stop(); slide = 1; c = +e.target.value; draw(); };
  go(1);
};

/* ---------- Wisdom: the dark room ---------- */
D.scenes.camera = el => {
  const lamps = [['Red lamp', '#ff5a45', -78], ['Yellow lamp', '#ffd45e', 0], ['Blue lamp', '#66b8ff', 78]], on = [1, 1, 1];
  let hole = 6, up = 0, depth = 250;
  lay(el, '<canvas id="cm" role="img" aria-label="Three lamps outside a dark room, with their light falling through a hole onto the far wall"></canvas>', `<p style="margin:0 0 6px;font-weight:700">Cover a lamp, or uncover it</p><div class="row" id="cm-l">${lamps.map((l, i) => `<button type="button" data-l="${i}" aria-pressed="true">${l[0]}</button>`).join('')}</div>
    <label class="rng" for="cm-h">Size of the hole <small id="cm-ho"></small><input type="range" id="cm-h" min="2" max="60" value="6"></label><label class="rng" for="cm-u">Raise or lower the lamps<input type="range" id="cm-u" min="-70" max="70" value="0"></label><label class="rng" for="cm-d">Depth of the room<input type="range" id="cm-d" min="120" max="330" value="250"></label>${talk('cm')}`,
  'Seen from the side, with the far wall shown again face on at the lower right. Ibn al-Haytham’s lamps were real, and covering them one at a time was his own test.');
  const X = 330, Y = 200, L = 100, paint = sheet(D.$('#cm', el), 760, 620, g => {
    g.fillStyle = '#1d3350'; g.fillRect(0, 0, 760, 620); g.fillStyle = '#0a1420'; g.fillRect(X, 26, depth, 348); const S = X + depth;
    g.globalCompositeOperation = 'lighter';
    lamps.forEach(([, c, y0], i) => { if (!on[i]) return; const y = Y + y0 + up, f = 34, h = hole / 2;
      const G = g.createRadialGradient(L, y, 2, L, y, 74); G.addColorStop(0, c); G.addColorStop(1, 'transparent'); g.globalAlpha = .7; g.fillStyle = G; g.fillRect(L - 74, y - 74, 148, 148);
      const m = depth / (X - L), to = (py, hy) => hy + (hy - py) * m; g.fillStyle = c;
      g.globalAlpha = .16; g.beginPath(); g.moveTo(L, y); g.lineTo(X, Y - h); g.lineTo(X, Y + h); g.fill();
      g.save(); g.beginPath(); g.rect(X, 26, depth, 348); g.clip(); g.globalAlpha = .34; g.beginPath(); g.moveTo(X, Y - h); g.lineTo(S, to(y + f / 2, Y - h)); g.lineTo(S, to(y - f / 2, Y + h)); g.lineTo(X, Y + h); g.fill(); g.restore();
    });
    g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
    g.fillStyle = '#e4cfa0'; g.fillRect(X - 14, 14, 16, Y - hole / 2 - 14); g.fillRect(X - 14, Y + hole / 2, 16, 374 - Y - hole / 2); g.fillRect(X - 14, 12, depth + 30, 14); g.fillRect(X - 14, 374, depth + 30, 14); g.fillStyle = '#f6ecd2'; g.fillRect(S, 14, 16, 374);
    lamps.forEach(([, c, y0], i) => { const y = Y + y0 + up; g.fillStyle = '#b5813a'; g.beginPath(); g.moveTo(L - 24, y + 12); g.lineTo(L + 24, y + 12); g.lineTo(L + 14, y + 26); g.lineTo(L - 14, y + 26); g.fill(); if (on[i]) flame(g, L, y + 12, .8, c, 1); else { g.fillStyle = '#46566a'; g.beginPath(); g.ellipse(L, y, 20, 22, 0, 0, 7); g.fill(); } });
    // The far wall, face on. Every point of a flame paints a copy of the hole, so a wide hole blurs it.
    g.fillStyle = '#0a1420'; g.fillRect(414, 408, 330, 200); g.save(); g.beginPath(); g.rect(414, 408, 330, 200); g.clip(); g.globalCompositeOperation = 'lighter'; const m = depth / (X - L), blur = hole / 2 * (1 + m) * .62, n = blur < 3 ? 1 : 44;
    lamps.forEach(([, c, y0], i) => { if (!on[i]) return; for (let k = 0; k < n; k++) { const a = k * 2.4, r = blur * Math.sqrt(k / n); flame(g, 579 + Math.cos(a) * r, 508 - (y0 + up) * m * .62 + Math.sin(a) * r - 14 * m, -.8 * m * .9, c, n === 1 ? .8 : Math.min(1, .55 + hole / 90) / n * 1.6); } });
    g.restore(); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.strokeStyle = '#f6ecd2'; g.lineWidth = 5; g.strokeRect(414, 408, 330, 200);
    g.font = '700 19px "Alegreya Sans",sans-serif'; g.fillStyle = '#fff'; g.fillText('Outside', 22, 40); g.fillText('The far wall', 304, 440); g.fillText('The dark room', X + 14, 54);
  });
  const flame = (g, x, y, s, c, a) => { g.save(); g.translate(x, y); g.scale(Math.abs(s), s); g.globalAlpha = a; g.fillStyle = c; g.beginPath(); g.moveTo(0, -50); g.bezierCurveTo(6, -30, 18, -22, 14, -6); g.bezierCurveTo(10, 4, -10, 4, -14, -6); g.bezierCurveTo(-17, -20, -4, -26, 0, -50); g.fill(); g.restore(); };
  const show = (a, b) => { paint(); D.$('#cm-ho', el).textContent = hole < 12 ? 'pinhole' : hole < 34 ? 'coin' : 'window'; tell('cm', a, b); };
  const flip = ['Upside down, and quite sharp', 'Light travels in straight lines. What starts high goes through the hole and lands low, so the red lamp shines at the bottom of the wall.'];
  D.$$('[data-l]', el).forEach((x, i) => x.onclick = () => { on[i] ^= 1; x.setAttribute('aria-pressed', !!on[i]); show(on.some(v => v) ? 'Only its own light goes out' : 'Darkness', on.some(v => v) ? 'Three lights cross in one small hole and do not mix or push each other aside. Ibn al-Haytham used this to show that light from many things can enter one eye at once.' : 'With no lamp there is nothing to see, however hard you look. If the eye sent out rays of its own, this should not matter.'); });
  D.$('#cm-h', el).oninput = e => { hole = +e.target.value; hole < 14 ? show(...flip) : show('Brighter, and blurred', 'A wider hole lets in more light. But now every point of the flame lights a whole patch of wall, and the patches overlap. The eye and the camera solve this with a lens.'); };
  D.$('#cm-u', el).oninput = e => { up = +e.target.value; show(up < 0 ? 'The lamps go up and the image goes down' : 'The lamps go down and the image goes up', 'Everything turns about the hole, like a pair of scissors.'); };
  D.$('#cm-d', el).oninput = e => { depth = +e.target.value; show('A deeper room makes a larger picture', 'It is also dimmer, because the same light has to cover more wall. Painters later sat in rooms like this and traced what they saw.'); };
  show(...flip);
};

/* ---------- Córdoba: a working astrolabe ---------- */
D.scenes.astrolabe = el => {
  const rad = Math.PI / 180, lat = 37.88, ob = 23.57, Q = 176, C = 330, rOf = d => Q * Math.tan((90 - d) / 2 * rad), TR = rOf(-ob);
  // Bright stars moved back about a thousand years by turning the sky fourteen degrees along the sun's path.
  const eqEc = (a, d) => [Math.atan2(Math.sin(a * rad) * Math.cos(ob * rad) + Math.tan(d * rad) * Math.sin(ob * rad), Math.cos(a * rad)) / rad, Math.asin(Math.sin(d * rad) * Math.cos(ob * rad) - Math.cos(d * rad) * Math.sin(ob * rad) * Math.sin(a * rad)) / rad];
  const ecEq = (l, b) => [(Math.atan2(Math.sin(l * rad) * Math.cos(ob * rad) - Math.tan(b * rad) * Math.sin(ob * rad), Math.cos(l * rad)) / rad + 360) % 360, Math.asin(Math.sin(b * rad) * Math.cos(ob * rad) + Math.cos(b * rad) * Math.sin(ob * rad) * Math.sin(l * rad)) / rad];
  const stars = [['Vega', 279.23, 38.78, 'the swooping eagle'], ['Arcturus', 213.92, 19.18], ['Capella', 79.17, 46], ['Rigel', 78.63, -8.2, 'the foot'], ['Betelgeuse', 88.79, 7.41, 'probably the hand of the giant'], ['Sirius', 101.29, -16.72], ['Aldebaran', 68.98, 16.51, 'the follower'], ['Regulus', 152.09, 11.97], ['Spica', 201.3, -11.16], ['Altair', 297.7, 8.87, 'the flying eagle'], ['Deneb', 310.36, 45.28, 'the tail'], ['Algol', 47.04, 40.96, 'the ghoul']].map(([n, a, d, m]) => { const [l, b] = eqEc(a, d), [A, B] = ecEq(l - 14, b); return {n, a: A, d: B, m}; });
  const altOf = (H, d) => Math.asin(Math.sin(lat * rad) * Math.sin(d * rad) + Math.cos(lat * rad) * Math.cos(d * rad) * Math.cos(H * rad)) / rad;
  const M = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], dm = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  let day = 172, hour = 9, ask = 'rise', stop = () => {};
  const clock = h => { h = (h + 24) % 24; const m = Math.round(h * 60 / 5) * 5; return `${Math.floor(m / 60) % 24}:${String(m % 60).padStart(2, '0')}`; };
  const dayName = d => { let i = 0; while (d >= dm[i]) d -= dm[i++]; return `${Math.floor(d) + 1} ${M[i]}`; };
  lay(el, svgOf('as', 660, 690, 'A brass astrolabe set for Córdoba'), `<label class="rng" for="as-d">Date <small id="as-do"></small><input type="range" id="as-d" min="0" max="364" value="172"></label><label class="rng" for="as-h">Hour by the sun <small id="as-ho"></small><input type="range" id="as-h" min="0" max="23.9" step="0.1" value="9"></label><div class="row"><button type="button" class="main" id="as-go">Turn the sky one day</button></div>
    <p style="margin:12px 0 6px;font-weight:700">Ask the astrolabe</p><div class="blocks" id="as-q">${D.chips([['rise', 'When does the sun rise today?'], ['high', 'How high is the sun now?'], ['star', 'Which bright stars are up?'], ['mecca', 'Which way is Mecca?']], 'q')}</div>${talk('as')}`,
  'Worked out for Córdoba, at 37.9 degrees north, with the stars set about where they stood in AD 1000. Dates follow our calendar and hours follow the sun, so noon is when it stands highest. The direction of Mecca is the great circle. Medieval mosques, Córdoba’s included, often pointed elsewhere.');
  const svg = D.$('#as', el), pt = (r, H) => [C + r * Math.sin(H * rad), C - r * Math.cos(H * rad)], alm = a => { const p = Q * Math.tan((180 - lat - a) / 2 * rad), q = Q * Math.tan((a - lat) / 2 * rad); return [(p + q) / 2, (p - q) / 2]; };
  const [hc, hr] = alm(0), ec = Array.from({length: 121}, (_, i) => { const [a, d] = ecEq(i * 3, 0); return pt(rOf(d), -a); }), zod = Array.from({length: 12}, (_, i) => { const [a, d] = ecEq(i * 30, 0); return pt(rOf(d), -a); });
  const plate = `<defs><radialGradient id="as-b"><stop stop-color="#f6df9c"/><stop offset=".7" stop-color="#d9aa4a"/><stop offset="1" stop-color="#a8752a"/></radialGradient><clipPath id="as-c"><circle cx="${C}" cy="${C}" r="${TR}"/></clipPath></defs><rect width="660" height="690" fill="#4a1d10"/><path d="M${C} 2q-20 0-20 18v10h40V20q0-18-20-18" fill="#d9aa4a"/><circle cx="${C}" cy="${C}" r="${TR + 46}" fill="#8f5f1e"/><circle cx="${C}" cy="${C}" r="${TR + 43}" fill="url(#as-b)"/>` +
    each(24, i => { const [x, y] = pt(TR + 23, i * 15), h = (i + 12) % 24; return word(x, y + 6, h === 0 ? 24 : h, 17, '#3a1f02') + `<path d="M${pt(TR + 1, i * 15 + 7.5).join(' ')}L${pt(TR + 9, i * 15 + 7.5).join(' ')}" stroke="#3a1f02" stroke-width="2"/>`; }) + `<circle cx="${C}" cy="${C}" r="${TR}" fill="#23395c"/><g clip-path="url(#as-c)"><circle cx="${C}" cy="${C - hc}" r="${hr}" fill="#8fc7dc"/>` +
    each(8, i => { const [c, r] = alm((i + 1) * 10); return `<circle cx="${C}" cy="${C - c}" r="${r}" fill="none" stroke="#1d4e66" stroke-width="1.2" stroke-opacity=".55"/>`; }) + `<circle cx="${C}" cy="${C}" r="${Q}" fill="none" stroke="#1d4e66" stroke-opacity=".5"/><circle cx="${C}" cy="${C}" r="${rOf(ob)}" fill="none" stroke="#1d4e66" stroke-opacity=".5"/><path d="M${C} 0V660M0 ${C}H660" stroke="#1d4e66" stroke-opacity=".45"/><circle cx="${C}" cy="${C - hc}" r="${hr}" fill="none" stroke="#fff" stroke-width="4"/></g><g id="as-r"></g><g id="as-t"></g>`;
  svg.innerHTML = plate;
  D.$('#as-r', el).innerHTML = `<path d="M${ec.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L')}z" fill="none" stroke="#7a4f12" stroke-width="17"/><path d="M${ec.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L')}z" fill="none" stroke="#e9bf5e" stroke-width="13"/>${zod.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4" fill="#5a3208"/>`).join('')}` + stars.map(s => { const [x, y] = pt(rOf(s.d), -s.a), k = Math.hypot(x - C, y - C), u = [(x - C) / k, (y - C) / k]; return `<path d="M${x - u[1] * 7 - u[0] * 20} ${y + u[0] * 7 - u[1] * 20}L${x} ${y}L${x + u[1] * 7 - u[0] * 20} ${y - u[0] * 7 - u[1] * 20}q${-u[0] * 8 - u[1] * 7} ${-u[1] * 8 + u[0] * 7} ${-u[1] * 14} ${u[0] * 14}" fill="#e9bf5e" stroke="#7a4f12" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="4.5" fill="#fff" stroke="#7a4f12" stroke-width="1.5"/>`; }).join('') + `<circle cx="${C}" cy="${C}" r="13" fill="#e9bf5e" stroke="#7a4f12" stroke-width="3"/>`;
  const draw = () => {
    const g = (day - 2) * 360 / 365.25 * rad, L = 280.46 + (day + 1) * .985647 + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g), [sa, sd] = ecEq(L, 0), H = (hour - 12) * 15, lst = H + sa, [sx, sy] = pt(rOf(sd), H), up = altOf(H, sd);
    D.$('#as-r', el).setAttribute('transform', `rotate(${lst} ${C} ${C})`);
    const half = Math.acos(D.clamp(-Math.tan(lat * rad) * Math.tan(sd * rad), -1, 1)) / rad / 15, seen = stars.filter(s => altOf(lst - s.a, s.d) > 5).sort((a, b) => altOf(lst - b.a, b.d) - altOf(lst - a.a, a.d));
    const q = Math.atan2(Math.sin((39.83 + 4.78) * rad), Math.cos(lat * rad) * Math.tan(21.42 * rad) - Math.sin(lat * rad) * Math.cos((39.83 + 4.78) * rad)) / rad;
    D.$('#as-t', el).innerHTML = [[0, -TR + 22, 'South'], [0, TR - 12, 'North'], [-TR + 30, 6, 'East'], [TR - 30, 6, 'West']].map(q => `<text x="${C + q[0]}" y="${C + q[1]}" font-size="16" font-weight="700" text-anchor="middle" style="fill:#ffe9b0;paint-order:stroke;stroke:#14243c;stroke-width:4px">${q[2]}</text>`).join('') + stars.map(s => { const [x, y] = pt(rOf(s.d), lst - s.a), a = altOf(lst - s.a, s.d); return a > 0 ? mapName(x + (x > C + 90 ? -10 : 10), s.n === 'Betelgeuse' ? y + 20 : y - 8, s.n, 15, x > C + 90 ? 'end' : 'start') : ''; }).join('') + `<path d="M${C} ${C}L${pt(TR + 40, H).join(' ')}" stroke="#a32a20" stroke-width="5" stroke-linecap="round"/><circle cx="${sx}" cy="${sy}" r="15" fill="#ffd45e" stroke="#a32a20" stroke-width="4"/>${ask === 'mecca' ? `<g transform="translate(${C} ${C}) rotate(${q - 180})"><path d="M0-150l17 36H7v96H-7v-96h-10z" fill="#0e6b3c" stroke="#fff" stroke-width="3"/></g>` : ''}` + word(C, 680, `${dayName(day)}, ${clock(hour)}`, 24, '#ffe9b0');
    D.$('#as-do', el).textContent = dayName(day); D.$('#as-ho', el).textContent = clock(hour); D.$('#as-h', el).value = hour;
    const [a, b] = {rise: [`Sunrise at ${clock(12 - half)}, sunset at ${clock(12 + half)}`, `Turn the net until the sun touches the white horizon line on the east side, and read the hour under the red pointer. The day is about ${half * 2 % 1 > .95 ? Math.ceil(half * 2) : Math.floor(half * 2)} hours${half * 2 % 1 > .2 && half * 2 % 1 < .95 ? ` and ${Math.round(half * 2 % 1 * 12) * 5} minutes` : ''} long.`],
      high: [up > 0 ? `${Math.round(up)} degrees above the horizon` : 'It is below the horizon', up > 0 ? 'In practice you did this backwards. You hung the astrolabe from your thumb, measured the height of the sun, turned the net to match, and read the time of day.' : 'At night you took the height of a star instead. That is why the net carries so many of them.'],
      star: [up > -6 ? 'The sun is too bright' : seen.length ? `Look for ${seen.slice(0, 3).map(s => s.n).join(', ')}` : 'None of these twelve', up > -6 ? 'Set a later hour, and the stars inside the pale circle are the ones above you.' : (n => n ? `${n.n} is an Arabic name: ${n.m}. Hundreds of stars still carry the names that these instrument makers engraved.` : 'Every pointer on the net marks one star. The ones inside the pale circle are up.')(seen.find(s => s.m))],
      mecca: [`A little south of east, ${Math.round(q)} degrees from north`, 'The shortest way over the round earth leaves Córdoba almost due east. Working this out for any town was one of the hard problems of the age, and al-Biruni wrote a whole book on it.']}[ask];
    tell('as', a, b);
  };
  D.$('#as-d', el).oninput = e => { stop(); day = +e.target.value; draw(); }; D.$('#as-h', el).oninput = e => { stop(); hour = +e.target.value; draw(); };
  D.$('#as-go', el).onclick = () => { stop(); const h = hour; stop = D.tween(12000, k => { hour = (h + 24 * k) % 24; draw(); }, () => { hour = h; draw(); }); };
  let ready = 0; D.choose(el, '#as-q button', v => { ask = v; if (ready) draw(); }, 'rise'); ready = 1; draw();
};

/* ---------- Khayyam: star patterns ---------- */
D.scenes.pattern = el => {
  const R3 = Math.sqrt(3), pal = {turquoise: ['Turquoise', ['#1597a5', '#0f3f7a', '#e9b83f', '#fbf3df'], '#fbf3df'], night: ['Lapis and gold', ['#1b2f7a', '#d9a22a', '#0c1a4a', '#3f63c4'], '#f6d780'], brick: ['Brick and glaze', ['#b5633a', '#18929c', '#7a3a22', '#f0d3a0'], '#fff4dc'], pome: ['Pomegranate', ['#8f1d3a', '#f0c65a', '#0e6b62', '#fbe9d6'], '#fff']};
  let grid = 'g12', ang = 62, hid = 0, tint = 'turquoise', stop = () => {}, zoom = 1;
  const kinds = {g4: 'Squares', g6: 'Hexagons', g8: 'Octagons', g12: 'Twelve sides', g46: 'Four, six, twelve'};
  lay(el, '<canvas id="pt" role="img" aria-label="An endless star pattern"></canvas>', `<p style="margin:0 0 6px;font-weight:700">The hidden grid</p><div class="row" id="pt-g">${D.chips(Object.entries(kinds), 'g')}</div><label class="rng" for="pt-a">Angle of the lines <small id="pt-ao"></small><input type="range" id="pt-a" min="18" max="80" value="62"></label><p style="margin:10px 0 6px;font-weight:700">Tiles</p><div class="row" id="pt-c">${D.chips(Object.entries(pal).map(([k, p]) => [k, p[0]]), 'c')}</div><div class="row"><button type="button" id="pt-h" aria-pressed="false">Show the grid</button><button type="button" class="main" id="pt-m">Let it breathe</button></div>${talk('pt')}`,
  'This is the method called polygons in contact, described by E. H. Hankin in 1925 from scratches he found on Indian buildings and drawn out in the Topkapi scroll of about 1500. Master builders probably knew several ways.');
  const poly = (x, y, n, a, t0, k) => ({x, y, n, a, t0, k}), ap = n => .5 / Math.tan(Math.PI / n);
  const tiles = g => { const o = [], tri = (d, f) => { for (let j = -7; j < 8; j++) for (let i = -9; i < 10; i++) f((i + (j & 1) / 2) * d, j * d * R3 / 2); };
    if (g === 'g4') for (let i = -8; i < 9; i++) for (let j = -7; j < 8; j++) o.push(poly(i * 1.7, j * 1.7, 4, .85, 0, (i + j) & 1 ? 1 : 0));
    if (g === 'g6') tri(2.1, (x, y) => o.push(poly(x, y, 6, 1.05, 0, 0)));
    if (g === 'g8') { const d = 2 * ap(8); for (let i = -5; i < 6; i++) for (let j = -5; j < 6; j++) o.push(poly(i * d, j * d, 8, ap(8), 0, 0), poly((i + .5) * d, (j + .5) * d, 4, .5, Math.PI / 4, 1)); }
    if (g === 'g12') { const d = 2 * ap(12); tri(d, (x, y) => o.push(poly(x, y, 12, ap(12), 0, 0), poly(x + d / 2, y + d / 2 / R3, 3, ap(3), Math.PI / 6, 1), poly(x + d / 2, y - d / 2 / R3, 3, ap(3), -Math.PI / 6, 1))); }
    if (g === 'g46') { const d = 2 * ap(12) + 1; tri(d, (x, y) => { o.push(poly(x, y, 12, ap(12), 0, 0), poly(x + d / 2, y + d / 2 / R3, 6, ap(6), Math.PI / 6, 1), poly(x + d / 2, y - d / 2 / R3, 6, ap(6), Math.PI / 6, 1)); [0, 1, 2].forEach(k => o.push(poly(x + Math.cos(k * Math.PI / 3) * d / 2, y + Math.sin(k * Math.PI / 3) * d / 2, 4, .5, k * Math.PI / 3, 2))); }); }
    return o; };
  let T = tiles(grid);
  const paint = sheet(D.$('#pt', el), 720, 640, g => {
    const [, col, line] = pal[tint], u = {g4: 74, g6: 82, g8: 62, g12: 58, g46: 52}[grid] * zoom, th = ang * Math.PI / 180, bg = col[1]; g.fillStyle = bg; g.fillRect(0, 0, 720, 640); g.lineJoin = 'round'; const S = [];
    for (const p of T) { const x = 360 + p.x * u, y = 320 + p.y * u, R = p.a * u / Math.cos(Math.PI / p.n); if (x < -R || y < -R || x > 720 + R || y > 640 + R) continue; const t = Math.tan(Math.PI / p.n), s = p.a * t / (Math.cos(th) + Math.sin(th) * t), q = (p.a - s * Math.sin(th)) / Math.cos(Math.PI / p.n), pts = [];
      for (let i = 0; i < p.n; i++) { const a = p.t0 + i * 2 * Math.PI / p.n, b = a + Math.PI / p.n; pts.push([x + Math.cos(a) * p.a * u, y + Math.sin(a) * p.a * u], [x + Math.cos(b) * q * u, y + Math.sin(b) * q * u]); }
      const path = new Path2D(); pts.forEach((v, i) => i ? path.lineTo(...v) : path.moveTo(...v)); path.closePath(); g.fillStyle = [col[0], col[2], col[3]][p.k]; g.fill(path);
      if (p.n > 6) { const c = new Path2D(); for (let i = 0; i < p.n * 2; i++) { const a = p.t0 + i * Math.PI / p.n, r = u * p.a * (i % 2 ? .2 : .42) * (.6 + q / p.a * .5); c.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } c.closePath(); g.fillStyle = col[2]; g.fill(c); g.fillStyle = col[3]; g.beginPath(); g.arc(x, y, u * p.a * .09, 0, 7); g.fill(); }
      S.push([path, p, x, y, R]); }
    for (const [w, c] of [[9, 'rgba(10,15,30,.45)'], [6, line]]) { g.lineWidth = w * zoom; g.strokeStyle = c; for (const s of S) g.stroke(s[0]); }
    if (hid) { g.lineWidth = 3; g.strokeStyle = '#e0453a'; g.setLineDash([9, 6]); for (const [, p, x, y, R] of S) { g.beginPath(); for (let i = 0; i < p.n; i++) { const a = p.t0 + (i + .5) * 2 * Math.PI / p.n; g.lineTo(x + Math.cos(a) * R, y + Math.sin(a) * R); } g.closePath(); g.stroke(); } g.setLineDash([]); }
  });
  const show = () => { paint(); D.$('#pt-ao', el).textContent = `${Math.round(ang)}°`; const [a, b] = ang < 34 ? ['Soft and wide', 'The lines leave each edge at a low angle and the stars are almost full polygons.'] : ang < 56 ? ['Balanced', 'Stars and the spaces between them are about equal. The eye can choose which to see.'] : ang < 70 ? ['Sharp stars', 'Many Persian and Moroccan walls sit near here.'] : ['Needles', 'The stars shrink to rays, and the spaces between become the pattern.']; tell('pt', a, `${b} From the middle of every edge two lines set out at the same angle, and they stop where they meet a neighbour. Nobody has to measure the whole wall.`); };
  let ready = 0;
  D.choose(el, '#pt-g button', v => { grid = v; T = tiles(v); if (ready) show(); }, grid); D.choose(el, '#pt-c button', v => { tint = v; if (ready) show(); }, tint);
  D.$('#pt-a', el).oninput = e => { stop(); ang = +e.target.value; show(); }; D.$('#pt-h', el).onclick = e => { hid ^= 1; e.target.setAttribute('aria-pressed', !!hid); show(); };
  D.$('#pt-m', el).onclick = () => { stop(); const a = ang; stop = D.tween(9000, k => { ang = D.clamp(a - Math.sin(k * 2 * Math.PI) * 24, 18, 80); D.$('#pt-a', el).value = ang; show(); }, () => { ang = a; D.$('#pt-a', el).value = a; show(); }); };
  ready = 1; show();
};

/* ---------- Byzantium: letters for a language ---------- */
D.scenes.letters = el => {
  // sound: [Greek of the ninth century, Glagolitic, Cyrillic, is it missing in Greek]
  const S = {a: ['α', 'ⰰ', 'а'], b: ['·', 'ⰱ', 'б', 1], v: ['β', 'ⰲ', 'в'], w: ['ου', 'ⰲ', 'в'], g: ['γ', 'ⰳ', 'г'], d: ['δ', 'ⰴ', 'д'], e: ['ε', 'ⰵ', 'е'], zh: ['·', 'ⰶ', 'ж', 1], z: ['ζ', 'ⰸ', 'з'], i: ['ι', 'ⰻ', 'и'], y: ['ι', 'ⰻ', 'и'], k: ['κ', 'ⰽ', 'к'], c: ['κ', 'ⰽ', 'к'], q: ['κ', 'ⰽ', 'к'], l: ['λ', 'ⰾ', 'л'], m: ['μ', 'ⰿ', 'м'], n: ['ν', 'ⱀ', 'н'], o: ['ο', 'ⱁ', 'о'], p: ['π', 'ⱂ', 'п'], r: ['ρ', 'ⱃ', 'р'], s: ['σ', 'ⱄ', 'с'], t: ['τ', 'ⱅ', 'т'], u: ['ου', 'ⱆ', 'оу'], f: ['φ', 'ⱇ', 'ф'], ph: ['φ', 'ⱇ', 'ф'], h: ['χ', 'ⱈ', 'х'], kh: ['χ', 'ⱈ', 'х'], th: ['θ', 'ⱅ', 'т'], x: ['ξ', 'ⰽⱄ', 'кс'], ts: ['·', 'ⱌ', 'ц', 1], ch: ['·', 'ⱍ', 'ч', 1], sh: ['·', 'ⱎ', 'ш', 1], j: ['·', 'ⰴⰶ', 'дж', 1]};
  const miss = {b: ['The sound b', 'By Cyril’s day the Greek letter beta was read as v. Cyrillic keeps it for v and makes a new sign beside it for b.'], zh: ['The sound in the middle of measure', 'Greek had nothing like it. The Glagolitic letter looks like no other alphabet, and scholars still argue about where it came from.'], ts: ['The sound in tsar', 'Probably taken from the Hebrew letter tsade, which Cyril knew.'], ch: ['The sound in church', 'Again a letter with a Hebrew look. Cyril studied Hebrew on his mission to the Khazars.'], sh: ['The sound in ship', 'Nearly the same as Hebrew shin, ש. It is one of the clearest borrowings in the alphabet.']};
  el.innerHTML = `<div class="split"><div class="pic" style="background:#4a1034;padding:clamp(18px,3vw,34px);color:#fff"><style>@font-face{font-family:Glagolitic;src:url(../assets/fonts/noto-glagolitic.woff2) format('woff2');font-display:swap}.lt-r{display:grid;grid-template-columns:118px 1fr;gap:6px 16px;align-items:center;border-top:1px solid #ffffff33;padding:14px 0}.lt-r b{color:#f4c9de}.lt-w{display:flex;flex-wrap:wrap;gap:6px;font:600 clamp(30px,5vw,52px)/1.15 "Alegreya",Georgia,serif}.lt-w span{min-width:.8em;text-align:center;padding:2px 7px;border-radius:8px;background:#ffffff14}.lt-w .new{background:#f0c65a;color:#3a0c28}.lt-w .no{background:repeating-linear-gradient(45deg,#ffffff22 0 6px,transparent 6px 12px);color:transparent}@media(max-width:600px){.lt-r{grid-template-columns:1fr}}</style><div id="lt-o"></div></div>
    <div><label for="lt-i" style="font-weight:700">A name</label><input id="lt-i" maxlength="12" autocomplete="off" spellcheck="false" value="Natasha" style="display:block;width:100%;margin:6px 0 12px;padding:12px 14px;font:inherit;font-size:22px;border:2px solid var(--key,#7d1f5a);border-radius:10px;background:#fff;color:#1d1206"><div class="row" id="lt-t">${['Boris', 'Cyril', 'Zhivko', 'Rastislav', 'Fatima'].map(n => `<button type="button" data-n="${n}">${n}</button>`).join('')}</div><p style="margin:14px 0 6px;font-weight:700">Sounds that Greek could not write</p><div class="row" id="lt-m">${Object.keys(miss).map(k => `<button type="button" data-m="${k}">${k} <span style="font-family:Glagolitic,serif">${S[k][1]}</span> ${S[k][2]}</button>`).join('')}</div>${talk('lt')}</div></div>
    <p class="fine">A rough match of sounds, made for play. English spelling hides many sounds, so spell the name as you say it. Glagolitic was Cyril’s own alphabet of about 863. Cyrillic took shape a generation later in Bulgaria, built on Greek capitals, and was named in his honour.</p>`;
  const inp = D.$('#lt-i', el);
  const show = say => { const t = inp.value.normalize('NFD').toLowerCase().replace(/[^a-z]/g, ''), a = []; for (let i = 0; i < t.length;) { const k = S[t.slice(i, i + 2)] ? t.slice(i, i + 2) : t[i]; a.push(k); i += k.length; }
    const row = (n, i, f = '') => `<div class="lt-r"><b>${n}</b><div class="lt-w" ${f}>${a.map((k, j) => { const g = S[k], x = i === 0 && k === 's' && j === a.length - 1 ? 'ς' : g[i]; return `<span class="${g[3] ? i ? 'new' : 'no' : ''}"${i === 0 && g[3] ? ' title="No Greek letter"' : ''}>${x}</span>`; }).join('')}</div></div>`;
    D.$('#lt-o', el).innerHTML = `<div class="lt-r" style="border:0"><b>By sound</b><div class="lt-w">${a.map(k => `<span>${k}</span>`).join('')}</div></div>` + row('Greek', 0, 'lang="el"') + row('Glagolitic', 1, 'lang="cu-Glag" style="font-family:Glagolitic,serif"') + row('Cyrillic', 2, 'lang="cu"');
    if (say) return; const n = a.filter(k => S[k][3]).length; tell('lt', !a.length ? 'Type any name' : n ? `Greek is missing ${n === 1 ? 'one sound' : `${n} sounds`} here` : 'Greek could write this one', !a.length ? 'Use Latin letters, and spell it the way it sounds.' : n ? 'The striped gaps are why Cyril could not simply borrow. The gold letters are the new ones.' : 'Slavic speech needed more. Try a name with sh, zh, ch or b in it.'); };
  inp.oninput = () => show(); D.$$('[data-n]', el).forEach(b => b.onclick = () => { inp.value = b.dataset.n; show(); }); D.$$('[data-m]', el).forEach(b => b.onclick = () => tell('lt', ...miss[b.dataset.m]));
  show();
};

/* ---------- Jews: a page of the Talmud ---------- */
D.scenes.page = el => {
  const B = [
    ['mishnah', 'Mishnah', 'about 200', '#f0b23c', 'The Mishnah asks', 'From what hour in the evening may one say the Shema? It is the first question of the whole Talmud. Three rabbis at once give three different answers, and nobody is declared the winner.', 'Judah the Prince and his circle in Galilee, in Hebrew'],
    ['gemara', 'Gemara', '200 to 600', '#e0703a', 'The Gemara asks why it was asked', 'Why begin with the evening and not the morning? How does the teacher know we must say it at all? Voices from two countries and ten generations answer one another as if they sat in one room.', 'The academies of Babylonia, in Aramaic'],
    ['rashi', 'Rashi', 'about 1090', '#4c8fe0', 'Rashi explains', 'A few plain words beside each hard phrase, always in the inner column. He made the Talmud something that a person could study alone. Now and then he gives the French word.', 'Solomon ben Isaac of Troyes, who may have grown vines for a living'],
    ['tosafot', 'Tosafot', '1100 to 1300', '#59b37c', 'His grandsons object', 'On this very page they quote Rashi and then ask how he can be right. They hunt through distant volumes for contradictions and make peace between them.', 'The schools of France and Germany'],
    ['refs', 'References', 'after 1500', '#a98be0', 'The margin points outward', 'Cross-references to the Bible, to other pages and to the later codes of law. Joshua Boaz worked most of them out in Italy in the 1540s. They are links, four centuries before the web.', 'Joshua Boaz ben Simon Baruch'],
    ['notes', 'Later notes', '1700 to 1880', '#e58bb5', 'The conversation goes on', 'Corrections and remarks by scholars as late as the nineteenth century. The edition printed at Vilna in the 1880s fixed the page as it is studied today.', 'Among them Elijah, the Gaon of Vilna'],
  ];
  let lit = 6, stop = () => {}, pick = 0;
  lay(el, svgOf('tp', 620, 780, 'The layout of a Talmud page, with six blocks of text'), `<div class="blocks" id="tp-c">${B.map((b, i) => `<button type="button" data-b="${i}" aria-pressed="false" style="display:flex;justify-content:space-between;gap:12px"><span><i style="display:inline-block;width:13px;height:13px;border-radius:3px;background:${b[3]};margin-right:9px"></i>${b[1]}</span><span style="font-weight:400">${b[2]}</span></button>`).join('')}</div><div class="row" style="margin-top:12px"><button type="button" class="main" id="tp-go">Light them in the order they were written</button></div>${talk('tp')}`,
  'The layout follows Berakhot, page 2a, the opening page. The lines stand for text and are not letters. Rashi’s commentary has shared the printed page with the Tosafot since the first complete printed Talmud, made in Venice from 1520 to 1523.');
  const svg = D.$('#tp', el), r = D.rand(8);
  // Fills a box with rows of short strokes that look like lines of Hebrew type, set from the right.
  const ink = (x, y, w, h, lh, th, c) => { let s = ''; for (let yy = y + lh * .7; yy < y + h - 2; yy += lh) { let X = x + w; const last = yy + lh >= y + h - 2 ? x + w * .4 : x; while (X > last + 9) { const L = Math.min(X - x, 8 + r() * 24); s += `M${X.toFixed(0)} ${yy.toFixed(0)}h-${L.toFixed(0)}`; X -= L + 5; } } return `<path d="${s}" stroke="${c}" stroke-width="${th}" stroke-dasharray="7 1.6"/>`; };
  const box = {mishnah: [[206, 118, 212, 116]], gemara: [[206, 234, 212, 414]], rashi: [[432, 118, 112, 470]], tosafot: [[80, 118, 112, 572], [192, 662, 226, 60]], refs: [[556, 118, 50, 340], [14, 118, 52, 300]], notes: [[432, 602, 174, 120], [14, 434, 52, 256]]};
  const body = Object.fromEntries(B.map(b => [b[0], box[b[0]].map((q, i) => ({mishnah: ink(q[0] + 8, q[1] + (i ? 8 : 40), q[2] - 16, q[3] - 48, 17, 7, '#1d1206'), gemara: ink(q[0] + 8, q[1] + 8, q[2] - 16, q[3] - 14, 17, 7, '#1d1206')}[b[0]] || ink(q[0] + 6, q[1] + 6, q[2] - 12, q[3] - 10, b[0] === 'refs' || b[0] === 'notes' ? 11 : 13, b[0] === 'refs' || b[0] === 'notes' ? 3 : 4.4, '#3a2a1a'))).join('')]));
  const draw = () => {
    svg.innerHTML = `<rect width="620" height="780" fill="#1b2f63"/><rect x="4" y="8" width="612" height="764" rx="4" fill="#fbf3df"/><text x="310" y="72" font-size="42" font-weight="700" text-anchor="middle" direction="rtl" lang="he" style="fill:#1d1206;font-family:Georgia,'Times New Roman',serif">מאימתי</text>${word(96, 66, 'page 2', 18, '#6a5a3a')}${word(524, 66, 'Blessings', 18, '#6a5a3a')}<path d="M60 92H560" stroke="#6a5a3a" stroke-width="2"/>` +
      B.map((b, i) => `<g class="node" data-g="${i}" tabindex="0" role="button" aria-label="${b[1]}, ${b[2]}" opacity="${i < lit ? 1 : .08}">${box[b[0]].map(q => `<rect x="${q[0]}" y="${q[1]}" width="${q[2]}" height="${q[3]}" rx="4" fill="${b[3]}" fill-opacity="${pick === i ? .62 : .2}" stroke="${b[3]}" stroke-width="${pick === i ? 4 : 1.5}"/>`).join('')}${b[0] === 'mishnah' ? `<rect x="318" y="126" width="92" height="30" rx="3" fill="#1d1206"/><path d="M328 141h16m6 0h22m6 0h20" stroke="#f0b23c" stroke-width="13"/>` : ''}${body[b[0]]}</g>`).join('') + word(310, 756, pick >= 0 ? `${B[pick][1]}, ${B[pick][2]}` : '', 21);
    D.$$('[data-g]', svg).forEach(g => press(g, () => sel(+g.dataset.g, 1)));
  };
  const show = i => { pick = i; D.$$('[data-b]', el).forEach((b, k) => b.setAttribute('aria-pressed', k === i)); draw(); tell('tp', B[i][4], `${B[i][5]} (${B[i][6]}.)`); };
  const sel = (i, f) => { stop(); lit = 6; show(i); if (f) D.$(`[data-g="${i}"]`, svg).focus({preventScroll: true}); };
  D.$$('[data-b]', el).forEach((b, i) => b.onclick = () => sel(i));
  D.$('#tp-go', el).onclick = () => { stop(); let last = -1; stop = D.tween(18000, k => { const n = Math.min(5, Math.floor(k * 6)); if (n !== last) { last = n; lit = n + 1; show(n); } }); };
  show(0);
};

/* ---------- Monks: copying and mending ---------- */
D.scenes.copyist = el => {
  const T = 'the wise man built his house on rock and slept well when the storm came'.split(' ');
  const slip = {wise: ['wide', 'wine'], man: ['men'], built: ['burnt', 'bought'], his: ['this'], house: ['horse', 'hose'], on: ['in', 'of'], rock: ['rook', 'cork'], and: ['', 'and and'], slept: ['swept', 'stepped'], well: ['', 'wall'], when: ['then'], the: ['thee', ''], storm: ['store', 'stork'], came: ['come', 'cane']};
  // One lost original, two lost copies, then more copies. Books D, E, F and G survive. Three of them share a parent.
  const tree = {O: [330, 60, null, 'The original', 'about 700'], A: [150, 190, 'O', 'Lost copy', 'about 800'], B: [430, 190, 'O', 'Lost copy', 'about 800'], C: [500, 320, 'B', 'Lost copy', 'about 900'], D: [110, 450, 'A', 'Book D', 'about 1000'], E: [280, 450, 'B', 'Book E', 'about 1000'], F: [430, 450, 'C', 'Book F', 'about 1000'], G: [570, 450, 'C', 'Book G', 'about 1000']}, live = ['D', 'E', 'F', 'G'];
  let seed = 3, text = {}, mode = 0, pick = 'O', guess = [], grown = 1, stop = () => {};
  el.innerHTML = `<div class="split"><div class="pic"><svg id="cp" viewBox="0 0 660 540" role="img" aria-label="A family tree of copies"></svg></div><div><div class="row"><button type="button" class="main" id="cp-go">Copy it again</button><button type="button" id="cp-r" aria-pressed="false">Now rebuild the original</button></div>${talk('cp')}<div id="cp-w"></div></div></div><p class="fine">The sentence is ours, echoing a parable. Real scribes made just these kinds of slip: skipping a word, writing one twice, and reading an unclear word as a familiar one. Building the family tree of copies became a science in the nineteenth century.</p>`;
  const svg = D.$('#cp', el);
  const make = () => { const r = D.rand(seed * 71 + 5); text = {O: [...T]}; for (const k of ['A', 'B', 'C', 'D', 'E', 'F', 'G']) { const w = [...text[tree[k][2]]], n = k === 'B' || k === 'A' ? 3 : 2; for (let i = 0, t = 0; i < n && t < 60; t++) { const j = r() * T.length | 0, o = slip[T[j]]; if (w[j] !== T[j] || (k === 'A' && text.B && text.B[j] !== T[j])) continue; if (k === 'B' && text.A[j] !== T[j]) continue; w[j] = o[r() * o.length | 0]; i++; } text[k] = w; } guess = T.map(() => null); };
  const wrong = k => text[k].filter((w, i) => w !== T[i]).length;
  const draw = () => {
    const vis = k => tree[k][1] <= 60 + grown * 390 + 1, hide = k => mode === 1 && !live.includes(k);
    svg.innerHTML = `<rect width="660" height="540" fill="#2c4710"/>${each(9, i => `<path d="M${i * 80} 540q40-60 20-120" stroke="#3f6212" stroke-width="16" fill="none"/>`)}` + Object.entries(tree).filter(([k, t]) => t[2] && vis(k)).map(([, t]) => { const p = tree[t[2]]; return `<path d="M${p[0]} ${p[1] + 74}C${p[0]} ${p[1] + 96} ${t[0]} ${t[1] - 60} ${t[0]} ${t[1] - 30}" fill="none" stroke="#cfe08a" stroke-width="4" ${mode ? 'stroke-dasharray="4 8" stroke-opacity=".7"' : ''}/>`; }).join('') +
      Object.entries(tree).filter(([k]) => vis(k)).map(([k, t]) => `<g class="node" data-k="${k}" tabindex="0" role="button" aria-label="${t[3]}, ${t[4]}" transform="translate(${t[0]} ${t[1]})" opacity="${hide(k) ? .38 : 1}"><rect x="-38" y="-30" width="76" height="60" rx="5" fill="${pick === k ? '#f0c65a' : live.includes(k) ? '#fbf3df' : '#d8cba6'}" stroke="${pick === k ? '#fff' : '#6b4a1c'}" stroke-width="3"/><path d="M0-30V30" stroke="#6b4a1c" stroke-width="2"/>${hide(k) ? word(0, 12, '?', 34) : each(4, i => `<path d="M-31 ${-18 + i * 12}h24M7 ${-18 + i * 12}h24" stroke="#6b4a1c" stroke-width="2.5"/>`)}${!mode && k !== 'O' ? `<circle cx="38" cy="-30" r="15" fill="#c0392b" stroke="#fff" stroke-width="2"/>${word(38, -24, wrong(k), 17, '#fff')}` : ''}${word(0, 50, mode && !live.includes(k) ? 'Lost' : t[3], 17, '#fff')}${word(0, 69, t[4], 15, '#d8e6ae', 'middle', 400)}</g>`).join('');
    D.$$('[data-k]', svg).forEach(g => press(g, () => { pick = g.dataset.k; draw(); D.$(`[data-k="${pick}"]`, svg).focus({preventScroll: true}); if (!mode) read(); }));
  };
  const html = k => text[k].map((w, i) => w === T[i] ? w : `<mark style="background:#f7c8bd;color:#5a1208;border-radius:4px;padding:0 4px">${w || '(left out)'}</mark>`).join(' ');
  const read = () => { const n = wrong(pick); tell('cp', pick === 'O' ? 'What the author wrote' : `${tree[pick][3]}: ${n} ${n === 1 ? 'slip' : 'slips'}`, ''); D.$('#cp-p', el).innerHTML = `“${html(pick)}.”`; D.$('#cp-w', el).innerHTML = `<p style="margin-top:12px">${pick === 'O' ? 'Select any copy to read it. The red number counts the places where it differs from the original.' : 'Every slip is handed on. A tired eye adds a new one, and nobody can tell from this book alone.'}</p>`; };
  const quiz = () => {
    const ds = T.map((_, i) => [...new Set(live.map(k => text[k][i]))]).map((v, i) => v.length > 1 ? i : -1).filter(i => i >= 0), left = ds.filter(i => guess[i] === null).length, ok = ds.filter(i => guess[i] === T[i]).length;
    tell('cp', left ? `The books disagree in ${ds.length} places` : ok === ds.length ? 'You have the author’s words' : `${ok} of ${ds.length} places are right`, left ? 'Choose the reading you trust. Count families, not books: E, F and G share a parent, so three books can be one witness repeated.' : ok === ds.length ? 'No surviving copy has them all. You put the text back together from its mistakes, which is how we have most of the books of the ancient world.' : 'Look again at the red ones. Ask which word could have been misread as the other.');
    D.$('#cp-w', el).innerHTML = `<p style="line-height:1.9;margin:12px 0">“${T.map((w, i) => ds.includes(i) ? guess[i] === null ? '<b>____</b>' : `<b style="color:${left || guess[i] === T[i] ? 'inherit' : '#c0392b'};text-decoration:underline">${guess[i] || '(nothing)'}</b>` : text.D[i]).join(' ')}.”</p>` + ds.map(i => `<div class="row" style="margin:7px 0">${[...new Set(live.map(k => text[k][i]))].map(v => `<button type="button" data-i="${i}" data-w="${v}" aria-pressed="${guess[i] === v}">${v || '(nothing)'} <small>${live.filter(k => text[k][i] === v).join(' ')}</small></button>`).join('')}</div>`).join('');
    D.$$('#cp-w [data-i]', el).forEach(b => b.onclick = () => { guess[+b.dataset.i] = b.dataset.w; quiz(); D.$(`#cp-w [data-i="${b.dataset.i}"][data-w="${b.dataset.w}"]`, el).focus({preventScroll: true}); });
  };
  const run = () => { stop(); mode = 0; D.$('#cp-r', el).setAttribute('aria-pressed', false); pick = 'O'; read(); stop = D.tween(3600, k => { grown = k; draw(); }, () => { grown = 1; pick = 'G'; draw(); read(); }); };
  D.$('#cp-go', el).onclick = () => { seed++; make(); run(); };
  D.$('#cp-r', el).onclick = () => { stop(); grown = 1; mode ^= 1; D.$('#cp-r', el).setAttribute('aria-pressed', !!mode); pick = mode ? '' : 'G'; draw(); mode ? quiz() : read(); };
  make(); pick = 'G'; draw(); read();
};
