'use strict';
// Book 2 scenes: the map, and chapters 1 to 5.
const ink2 = Object.fromEntries(BOOK.chapters.map(c => [c.id, c.field]));
const svgOf = (id, w, h, label, extra = '') => `<svg id="${id}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" ${extra}></svg>`;
const each = (n, g) => Array.from({length: n}, (_, i) => g(i)).join('');

/* ---------- Map ---------- */
D.scenes.atlas = el => {
  const civ = [
    ['crete', 'Knossos', 'knossos', -1950, -1375, ''], ['homer', 'Mycenae', 'mycenae', -1600, -1100, ''], ['homer', 'Troy', 'troy', -2950, -1100, ''],
    ['sparta', 'Sparta', 'sparta', -800, -371, ''], ['athens', 'Athens', 'athens', -620, -146, ''], ['ionia', 'Miletus', 'miletus', -1000, -494, ''],
    ['west', 'Croton', 'croton', -710, -400, ''], ['gods', 'Olympia', 'olympia', -776, 393, ''], ['alexandria', 'Syracuse', 'syracuse', -734, -212, ''],
    ['west', 'Massalia', 'massalia', -600, -49, ''], ['alexander', 'Pella', 'pella', -400, -168, ''], ['alexandria', 'Alexandria', 'alexandria', -331, 400, ''], ['heritage', 'Rome', 'rome', -509, 400, ''],
  ];
  const trips = [
    [-1450, 'mycenae', 'knossos', 'Mainland Greeks take over Knossos'], [-1190, 'mycenae', 'troy', 'The age that Homer’s war remembers'], [-1040, 'athens', 'miletus', 'Greeks settle the coast of Asia'],
    [-800, 'tyre', 'athens', 'The alphabet arrives from Phoenicia'], [-734, 'corinth', 'syracuse', 'Corinth founds Syracuse'], [-600, 'miletus', 'massalia', 'Ionians from Phocaea found Massalia, now Marseille'],
    [-530, 'miletus', 'croton', 'Pythagoras leaves Samos for Italy'], [-480, 'sardis', 'athens', 'Xerxes marches on Greece'], [-415, 'athens', 'syracuse', 'Athens sails to disaster in Sicily'], [-331, 'pella', 'alexandria', 'Alexander founds Alexandria'],
    [-146, 'rome', 'corinth', 'Rome destroys Corinth'], [-60, 'athens', 'rome', 'Greek books and teachers go to Rome'],
  ];
  const off = {knossos: [14, 6], mycenae: [-14, -8, 'end'], troy: [14, 2], sparta: [-13, 22, 'end'], athens: [14, -8], miletus: [14, 10], croton: [14, 6], olympia: [-14, 6, 'end'], syracuse: [-14, 20, 'end'], massalia: [14, 22], pella: [-4, -18, 'middle'], alexandria: [16, 6], rome: [14, 0]};
  D.atlas(el, {P: MAP.pts, civ, trips, off, colors: ink2, min: -3000, max: 400, start: -450, box: [30, 40, 1080, 590], land: 'land-2.svg', look: .72, label: 'Map of the Mediterranean and Aegean seas', bend: () => .16, fade: 330, gap: 130, grow: 70, say: 'Important now', none: 'Farming villages around the Aegean, and the first towns.',
    note: 'Spans are approximate and show when each place matters most in this book. Many of them are still inhabited.'});
};

/* ---------- Crete: read Linear B ---------- */
D.scenes.linear = el => {
  const S = {ko: '𐀒', no: '𐀜', so: '𐀰', a: '𐀀', mi: '𐀖', ni: '𐀛', tu: '𐀶', ri: '𐀪', pa: '𐀞', i: '𐀂', to: '𐀵', ti: '𐀴', po: '𐀡', wo: '𐀺', wa: '𐀷'};
  const words = [['a', 'mi', 'ni', 'so'], ['ko', 'no', 'so'], ['tu', 'ri', 'so'], ['pa', 'i', 'to']];
  const towns = [['Knossos', 'ko no so'], ['Phaistos', 'pa i to'], ['Amnisos', 'a mi ni so'], ['Tylissos', 'tu ri so']];
  const hints = {'a mi ni so': 'The palace’s own harbour town.', 'ko no so': 'The palace itself.', 'tu ri so': 'L and R share one sign in this script.', 'pa i to': 'The scribes leave out the s at the end of a syllable.'};
  el.innerHTML = `<div class="split"><div class="tablet pic"><svg viewBox="0 0 700 452" id="lb-svg" role="img" aria-label="A clay tablet with four words in Linear B"></svg></div>
    <div><div id="lb-read" aria-live="polite"><p class="say" id="lb-say"></p><p id="lb-p"></p></div><div class="toolbar" role="group" aria-label="Town names" id="lb-towns"></div><div class="row" style="margin-top:14px"><button type="button" id="lb-reset">Clear</button><button type="button" id="lb-show">Show me</button></div></div></div>
    <div id="lb-more" class="lb-more"></div>
    <p class="fine">The real work took years. Ventris also used grids of signs that shared a vowel or a consonant, built on patterns that Alice Kober had found. The place names were his great guess.</p>`;
  const svg = D.$('#lb-svg', el), say = (a, b) => { D.$('#lb-say', el).textContent = a; D.$('#lb-p', el).textContent = b; };
  let done = {}, cur = 0;
  const known = () => new Set(Object.keys(done).flatMap(i => words[i]));
  const word = (w, x, y, size, k) => w.map((s, j) => `<g transform="translate(${x + j * size * 1.5} ${y})"><text class="sign" font-size="${size}" text-anchor="middle" style="font-family:var(--signs);fill:${k.has(s) ? '#4a1c06' : '#7a4a26'}">${S[s]}</text><text y="${size * .5}" font-size="19" font-weight="700" text-anchor="middle" style="fill:${k.has(s) ? '#8f1d0c' : '#a8794f'}">${k.has(s) ? s : '?'}</text></g>`).join('');
  const draw = () => {
    const k = known();
    svg.innerHTML = `<rect width="700" height="452" fill="#5e3c24"/><path d="M34 30Q350 8 664 28q18 190 2 392Q350 446 36 424 14 226 34 30z" fill="#d6a472"/><path d="M34 30Q350 8 664 28l-4 14Q350 24 46 44z" fill="#ecc497"/>${words.map((w, i) => `<g class="node" data-w="${i}" tabindex="0" role="button" aria-pressed="${i === cur}" aria-label="Word ${i + 1}, ${w.length} signs${done[i] ? ', read as ' + done[i] : ''}"><rect x="54" y="${46 + i * 92}" width="592" height="82" rx="8" fill="${i === cur ? '#f4d9b2' : '#d6a472'}" fill-opacity="${i === cur ? 1 : .01}"/>${word(w, 112, 99 + i * 92, 58, k)}<text x="630" y="${96 + i * 92}" font-size="26" font-weight="700" text-anchor="end" style="font-family:var(--display);fill:#4a1c06">${done[i] || ''}</text></g>${i < 3 ? `<path d="M56 ${134 + i * 92}H646" stroke="#a87545" stroke-width="3"/>` : ''}`).join('')}`;
    D.$$('[data-w]', svg).forEach(g => { const go = () => { cur = +g.dataset.w; draw(); hint(); }; g.onclick = go; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); D.$(`[data-w="${cur}"]`, svg).focus(); } }; });
    D.$('#lb-towns', el).innerHTML = towns.map(([n]) => `<button type="button" data-t="${n}" ${Object.values(done).includes(n) ? 'disabled' : ''}>${n}</button>`).join('');
    D.$$('[data-t]', el).forEach(b => b.onclick = () => guess(b.dataset.t));
    const all = Object.keys(done).length === 4;
    D.$('#lb-more', el).innerHTML = all ? `<div class="reveal"><div><svg viewBox="0 0 260 170" role="img" aria-label="A tripod cauldron"><path d="M50 40h160q0 78-80 78T50 40z" fill="#a8672f"/><path d="M42 30h176v14H42z" fill="#d08a3a"/><path d="M74 96 54 164h12l24-52zM186 96l20 68h-12l-24-52zM124 116h12v50h-12z" fill="#7a4420"/><path d="M62 32a18 18 0 0 1 36 0M162 32a18 18 0 0 1 36 0" fill="none" stroke="#7a4420" stroke-width="7"/></svg></div>
      <div><p class="val sign" style="font-family:var(--signs)">${S.ti}${S.ri}${S.po}</p><h4>Now read a new tablet</h4><p>Beside this word the scribe drew a pot on three legs. You already know the middle sign, <b>ri</b>. Fill in the rest and it says <b>ti-ri-po</b>, tripod. That is Greek. A tablet dug up at Pylos, with this very word and picture, convinced the doubters in 1953.</p></div></div>` : '';
  };
  const hint = () => { const w = words[cur].join(' '); say(`Word ${cur + 1} has ${words[cur].length} signs`, done[cur] ? hints[w] : 'Which town could it be? Look for signs that repeat in other words.'); };
  const guess = n => {
    const w = words[cur], t = towns.find(x => x[0] === n)[1].split(' ');
    if (done[cur]) { say('That word is already read', 'Select another one on the tablet.'); return; }
    if (t.length !== w.length) { say('The lengths do not match', `${n} needs ${t.length} signs, one for each syllable. This word has ${w.length}.`); return; }
    if (t.join() !== w.join()) {
      const ends = w[w.length - 1] === 'so', other = words.filter((x, i) => i !== cur && x[x.length - 1] === w[w.length - 1]).length;
      say('Something clashes', ends ? (t[2] === 'so' ? `The ending fits, but the other signs do not repeat where they should. Knossos is the name most often found in the palace. Try the shortest word with a common ending, or try another town.` : `This word ends with the same sign as ${other} others. ${n} ends in a different sound from Knossos, Amnisos and Tylissos.`) : `This is the only word with its own ending. ${n} should end like the others, in “so”.`);
      return;
    }
    done[cur] = n; draw();
    const left = words.findIndex((_, i) => !done[i]);
    if (left < 0) say('Four towns, eleven sounds', 'Each name confirms the others, because the shared signs agree. That agreement is what a decipherment is made of.');
    else { say(`Yes, ${n}`, `${hints[w.join(' ')]} The sounds are now filled in wherever those signs appear.`); cur = left; draw(); }
  };
  D.$('#lb-reset', el).onclick = () => { done = {}; cur = 0; draw(); hint(); };
  D.$('#lb-show', el).onclick = () => { done = {0: 'Amnisos', 1: 'Knossos', 2: 'Tylissos', 3: 'Phaistos'}; draw(); say('Four towns, eleven sounds', 'Three endings match, and one stands apart. That is enough to begin.'); };
  draw(); say('Which town is the first word?', 'It has four signs, so it needs four syllables. Select a town below.');
};

/* ---------- Troy: dig down ---------- */
D.scenes.troy = el => {
  const L = [
    ['Troy IX', '20 BC to about AD 500', 'A Roman town with a theatre and a council house. Tourists came for Homer even then.', 'far too late', '#cdb58c'],
    ['Troy VIII', 'About 330 to 85 BC', 'A Greek city that lived on its legend. Its builders cut away the top of the hill for a temple of Athena.', 'too late', '#b99c6b'],
    ['Troy VIIb', 'About 1200 to 950 BC', 'People stayed on after the disaster, with new kinds of pottery from the north.', 'too late', '#a5814f'],
    ['Troy VIIa', 'About 1300 to 1200 BC', 'Crowded houses, big storage jars sunk in the floors, signs of fire and violence. Many think of it as the city behind the legend.', 'a strong candidate', '#8c4a2a'],
    ['Troy VI', 'About 1700 to 1300 BC', 'The richest Bronze Age city, with towers and sloping walls like Homer’s. An earthquake seems to have brought it down.', 'a strong candidate', '#c79a5b'],
    ['Troy III to V', 'About 2250 to 1700 BC', 'Three modest towns, one after another.', 'too early', '#9a7a4c'],
    ['Troy II', 'About 2350 to 2250 BC', 'A burned citadel full of gold. Schliemann called it Priam’s. It was about a thousand years too old.', 'much too early', '#6e2f1c'],
    ['Troy I', 'About 2950 to 2350 BC', 'A fishing and trading village behind a stone wall, on bare rock.', 'much too early', '#7d6b57'],
  ];
  el.innerHTML = `<div class="split"><div class="pic">${svgOf('tr-svg', 700, 520, 'A cut through the hill of Troy')}</div><div><label class="rng" for="tr-d">How deep to dig <small id="tr-m"></small><input type="range" id="tr-d" min="0" max="100" value="44"></label>
    <div class="read" aria-live="polite" style="margin-top:20px"><h4 id="tr-n"></h4><p id="tr-w" class="fine" style="margin-top:0"></p><p id="tr-p"></p><p class="say" id="tr-h"></p></div></div></div><p class="fine">A simplified section. The real layers slope, overlap and have been cut into by later builders and by Schliemann’s trench.</p>`;
  const svg = D.$('#tr-svg', el), r = D.rand(11), H = 520, top = 96, h = 47;
  const edge = i => `M20 ${top + i * h + 8}` + each(7, k => `q55 ${(r() - .5) * 26} 110 ${k === 6 ? 0 : (r() - .5) * 8}`);
  const lines = L.map((_, i) => edge(i));
  const deco = [
    y => each(6, i => `<path d="M${90 + i * 26} ${y + 38}v-26h9v26z" fill="#fff3da"/>`) + `<path d="M84 ${y + 12}h160v-6H84z" fill="#fff3da"/><path d="M470 ${y + 38}a60 34 0 0 1 120 0z" fill="#e9d9b6"/>`,
    y => `<path d="M280 ${y + 36}h120v-7H280zM290 ${y + 29}v-14h7v14zM312 ${y + 29}v-14h7v14zM334 ${y + 29}v-14h7v14zM356 ${y + 29}v-14h7v14zM378 ${y + 29}v-14h7v14zM276 ${y + 15}h128l-64-13z" fill="#fff3da"/>`,
    y => `<path d="M480 ${y + 34}q-14-16 0-24h16q14 8 0 24z" fill="#5a4632"/><path d="M160 ${y + 36}h90v-9h-90z" fill="#d8c096"/>`,
    y => each(7, i => `<path d="M${110 + i * 74} ${y + 38}q-16-14-6-28h20q10 14-6 28z" fill="#d98b52"/>`) + each(14, i => `<path d="M${90 + i * 40} ${y + 12}q4-12 8 0-4 6-8 0z" fill="#f4a53a"/>`),
    y => `<path d="M60 ${y + 42}l10-38h90l8 38z" fill="#f0dcb0"/>${each(4, i => `<path d="M${64 + i * 26} ${y + 24}h24" stroke="#a67f45" stroke-width="3"/>`)}<path d="M520 ${y + 42}l8-38h70l10 38z" fill="#f0dcb0"/><path d="M300 ${y + 36}h110v-22H300z" fill="#dcbf87"/>`,
    y => each(8, i => `<path d="M${100 + i * 66} ${y + 38}v-14h34v14z" fill="#c2a472"/>`),
    y => each(22, i => `<path d="M${50 + i * 28} ${y + 14}q6-16 12 0-6 8-12 0z" fill="#e8622c"/>`) + `<g fill="#ffd158"><path d="M300 ${y + 38}h40l-6-18h-28z"/><circle cx="360" cy="${y + 32}" r="7"/><circle cx="378" cy="${y + 34}" r="5"/><path d="M270 ${y + 38}q8-20 20 0z"/></g>`,
    y => `<path d="M120 ${y + 38}h380v-12H120z" fill="#a89883"/>${each(9, i => `<path d="M${122 + i * 42} ${y + 38}v-12h38v12z" fill="${i % 2 ? '#b8a893' : '#978874'}"/>`)}`,
  ];
  const art = L.map((l, i) => `<g data-l="${i}"><path d="${lines[i]}V${H}H20z" fill="${l[4]}"/>${deco[i](top + i * h)}</g>`).join('');
  svg.innerHTML = `<rect width="700" height="${H}" fill="#cfe6ee"/><path d="M0 104Q200 60 700 96V${H}H0z" fill="#a9b97a"/>${art}<path d="M20 ${top + 8 * h + 8}q160 20 330 0t330 0V${H}H20z" fill="#57504a"/><path id="tr-soil" fill="#8a9a5c"/><path id="tr-soil2" fill="#6b5a3c"/><path d="M0 60h20v${H}H0zM680 60h20v${H}H680z" fill="#6b5a3c"/><g id="tr-dig"><path d="M0-6l46-46 7 7-46 46z" fill="#7a4b26"/><path d="M-12 12Q-22-6 0-12L10 0Q6 16-12 12z" fill="#5b6470"/></g><g id="tr-tag"><rect x="-8" y="-20" width="150" height="30" rx="4" fill="#0e2a45"/><text x="4" y="2" font-size="20" font-weight="700" style="fill:#fff"></text></g>`;
  const d = D.$('#tr-d', el), layers = D.$$('[data-l]', svg);
  const show = () => {
    const v = +d.value / 100, y = 66 + v * (top + 8 * h - 74), i = D.clamp(Math.floor((y - top + 8) / h), -1, 7);
    const Y = y; { const y = i < 0 ? Y : Math.max(Y, top + i * h + 8 + h * .92); D.$('#tr-soil', svg).setAttribute('d', `M20 ${y}Q180 ${y - 26} 350 ${y - 8}T680 ${y}V${y + 14}Q500 ${y} 350 ${y + 8}T20 ${y + 14}z`);
    D.$('#tr-soil2', svg).setAttribute('d', `M20 ${y + 12}Q200 ${y - 4} 350 ${y + 6}T680 ${y + 12}V${H}H20z`); }
    D.$('#tr-dig', svg).setAttribute('transform', `translate(${470 + Math.sin(v * 60) * 12} ${y - 6})`);
    layers.forEach((g, k) => g.setAttribute('opacity', k === i ? 1 : .55));
    D.$('#tr-m', el).textContent = `about ${Math.round(v * 15)} metres`;
    const t = D.$('#tr-tag', svg); t.setAttribute('transform', `translate(${i < 0 ? -400 : 540} ${top + i * h + 28})`); D.$('text', t).textContent = i < 0 ? '' : L[i][0];
    const c = L[i] || ['The hill at Hisarlik', 'Before the digging', 'Sheep graze over it. Most scholars in 1870 thought that Troy was only a story.', ''];
    ['n', 'w', 'p'].forEach((k, j) => D.$('#tr-' + k, el).textContent = c[j]); D.$('#tr-h', el).textContent = c[3] ? `For Homer’s war: ${c[3]}.` : '';
  };
  d.addEventListener('input', show); show();
};

/* ---------- Homer: the beat ---------- */
D.scenes.verse = el => {
  const line = ['Down', 'to the', 'edge', 'of the', 'sea', 'went the', 'men', 'with the', 'ships', 'and the', 'hor', 'ses'];
  el.innerHTML = `<div data-own-sound><div class="pic beat">${svgOf('ve-svg', 1100, 250, 'Six beats, each a long mark followed by short ones')}</div>
    <div class="row" style="margin-top:18px"><button type="button" class="main" id="ve-play">Hear the line</button><button type="button" id="ve-tap">Tap here on the long beats</button><p class="say" id="ve-say" style="margin:0 0 0 10px" aria-live="polite"></p></div>
    <p class="fine">The English line is ours, written to fit Homer’s metre. Ancient Greek verse was measured by the length of syllables, not by stress, and it was sung or chanted to a lyre. The word shapes repeat so well that half a line can be reused whenever a hero sets out.</p></div>`;
  const svg = D.$('#ve-svg', el), say = D.$('#ve-say', el), B = 560, X = i => 70 + i * 174;
  svg.innerHTML = `<rect width="1100" height="250" fill="#5e1a12"/><path d="M0 206q46-18 92 0${'t92 0'.repeat(12)}V250H0z" fill="#8f2f1f"/>${each(6, i => `<g data-b="${i}" transform="translate(${X(i)} 74)"><rect x="-34" y="-9" width="68" height="18" rx="9" fill="#f4d9b2"/><path d="M52-6q14 18 28 0M94-6q14 18 28 0" fill="none" stroke="#f4d9b2" stroke-width="7" stroke-linecap="round" ${i === 5 ? 'opacity="0"' : ''}/>${i === 5 ? '<rect x="52" y="-9" width="50" height="18" rx="9" fill="#f4d9b2"/>' : ''}<text y="62" font-size="29" font-weight="700" text-anchor="middle" style="fill:#fff;font-family:var(--display)">${line[i * 2]}${i === 5 ? '-' : ''}</text><text x="${i === 5 ? 74 : 86}" y="62" font-size="25" text-anchor="middle" style="fill:#f1c9b8;font-family:var(--display)">${line[i * 2 + 1]}</text></g>`)}<g id="ve-boat" transform="translate(70 206) scale(.34)">${D.trireme('#2a1210', '#ffd9ae')}</g>`;
  const marks = D.$$('[data-b]', svg), boat = D.$('#ve-boat', svg);
  let t0 = 0, playing = false, hits = [], timers = [];
  const stop = () => { playing = false; timers.forEach(clearTimeout); timers = []; D.$('#ve-play', el).textContent = 'Hear the line'; };
  const start = () => {
    stop(); playing = true; hits = []; t0 = performance.now() + 500; D.$('#ve-play', el).textContent = 'Stop'; say.textContent = '';
    for (let i = 0; i < 6; i++) {
      timers.push(setTimeout(() => D.pluck?.(1, .95), 500 + i * B * 2), setTimeout(() => D.pluck?.(i === 5 ? .75 : 1.3348, .5), 500 + i * B * 2 + B));
      if (i < 5) timers.push(setTimeout(() => D.pluck?.(1.3348, .45), 500 + i * B * 2 + B * 1.5));
    }
    timers.push(setTimeout(() => { stop(); if (hits.length) { const err = hits.map(h => Math.min(...Array.from({length: 6}, (_, i) => Math.abs(h - i * B * 2)))), avg = err.reduce((a, b) => a + b, 0) / err.length; say.textContent = hits.length > 8 ? 'Lighter. Only the six long beats.' : avg < 110 ? `${hits.length} beats, close to perfect. You could sail with the singers.` : avg < 220 ? `${hits.length} beats, nearly there. Once more?` : 'The oars are tangled. Listen once, then tap.'; } else say.textContent = 'Six long beats. Now tap along.'; }, 500 + 12 * B));
  };
  D.$('#ve-play', el).onclick = () => playing ? stop() : start();
  D.$('#ve-tap', el).addEventListener('pointerdown', () => { if (!playing) { start(); return; } hits.push(performance.now() - t0); });
  D.$('#ve-tap', el).addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); playing ? hits.push(performance.now() - t0) : start(); } });
  D.loop(svg, now => {
    const p = playing ? (now - t0) / (B * 2) : -1;
    marks.forEach((m, i) => { const on = p >= i && p < i + 1, k = on ? 1 - (p - i) : 0; m.children[0].setAttribute('fill', on ? D.mix('#f4d9b2', '#f4b52e', Math.min(1, k * 1.6)) : '#f4d9b2'); m.setAttribute('transform', `translate(${X(i)} ${74 - k * k * 12})`); });
    const q = playing ? D.clamp(p, 0, 6) / 6 : 0; boat.setAttribute('transform', `translate(${70 + q * 950} ${214 + (D.calm ? 0 : Math.sin(now / 500) * 3)}) scale(.32)`);
  });
};

/* ---------- Sparta: the phalanx ---------- */
D.scenes.phalanx = el => {
  const C = 12, R = 4, gone = new Set();
  el.innerHTML = `<div class="split"><div class="pic">${svgOf('ph-svg', 760, 470, 'Two lines of shield bearers seen from above')}</div><div><div class="read" aria-live="polite"><h4 id="ph-n"></h4><p id="ph-p"></p></div>
    <div class="row"><button type="button" class="main" id="ph-go">Let the lines meet</button><button type="button" id="ph-one">One man runs</button><button type="button" id="ph-reset">Form up again</button></div>
    <p class="fine">You can also select any man in the front rank. This is a simple rule on a grid: each man is safe while the neighbour on his right stands. Real battles were messier, and historians still argue about how close the ranks stood.</p></div></div>`;
  const svg = D.$('#ph-svg', el), say = (a, b) => { D.$('#ph-n', el).textContent = a; D.$('#ph-p', el).textContent = b; };
  const man = (x, y, c, s, dir, hit) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><path d="M${dir * 14} ${dir * -4}v${dir * -44}" stroke="${hit ? '#0000' : '#5b3418'}" stroke-width="3.5"/><circle r="11" fill="#e8b98a"/><circle r="8" fill="${s}"/><circle cx="${dir * -13}" cy="${dir * -11}" r="20" fill="${c}" stroke="#f0c46a" stroke-width="3"/></g>`;
  let adv = 0, stop = () => {}, fought = false, lost = [];
  const X = c => 92 + c * 52, draw = () => {
    let s = `<rect width="760" height="470" fill="#cdb47c"/>${each(40, i => `<path d="M${(i * 131) % 760} ${(i * 89) % 470}l5-9 4 9" fill="none" stroke="#a48c52" stroke-width="2"/>`)}`;
    // Persian or rival line from the top, Spartans below.
    for (let r = R - 1; r >= 0; r--) for (let c = 0; c < C; c++) s += man(X(c) + (r % 2) * 4, 122 - r * 34 + adv * 66 + (lost.includes(c) && fought ? 66 + r * 6 : 0), '#3a5a7c', '#24384f', -1);
    for (let r = R - 1; r >= 0; r--) for (let c = 0; c < C; c++) {
      if (r === 0 && gone.has(c)) { s += `<g opacity=".8">${man(X(c) - 20 + (c % 3) * 16, 330 + 140 * Math.min(1, .75), '#8d2a2a', '#5a1515', 1, 1)}</g>`; continue; }
      const down = fought && lost.includes(c); s += `<g ${r === 0 ? `class="node" data-c="${c}" tabindex="0" role="button" aria-label="Man ${c + 1} in the front rank"` : ''} ${down ? 'opacity=".35"' : ''}>${man(X(c) + (r % 2) * 4, 318 + r * 34 - adv * 34 + (down ? 26 : 0), '#b01c26', '#7d0d15', 1, down)}</g>`;
    }
    const open = [...gone].map(c => c - 1).filter(c => c >= 0 && !gone.has(c));
    if (!fought) open.forEach(c => { s += `<circle cx="${X(c) + 14}" cy="${318 - adv * 34}" r="26" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="6 5"/>`; });
    svg.innerHTML = s;
    D.$$('[data-c]', svg).forEach(g => { const go = () => { if (fought) return; gone.add(+g.dataset.c); draw(); tell(); }; g.onclick = go; g.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } }; });
  };
  const tell = () => { const n = gone.size, open = [...gone].filter(c => c > 0 && !gone.has(c - 1)).length; say(n ? `${n} gone, ${open} more left open` : 'Shield to shield', n ? 'The man beside each gap has lost cover on his right side. He now has to choose between standing and running too.' : 'Each man covers the one on his left. Nobody is protected by his own courage alone.'); };
  D.$('#ph-go', el).onclick = () => {
    if (fought) return; stop();
    // A gap spreads to the unprotected neighbour, and wider gaps spread further.
    const bad = new Set(gone); const reach = gone.size >= 3 ? 4 : gone.size; for (let k = 0; k < reach; k++) [...bad].forEach(c => { if (c > 0) bad.add(c - 1); if (gone.size >= 4 && c < C - 1) bad.add(c + 1); });
    lost = [...bad]; stop = D.tween(1300, k => { adv = k; draw(); }, () => { fought = true; draw(); const n = lost.length; say(n === 0 ? 'The line holds' : n < C * .6 ? 'The line breaks open' : 'A rout', n === 0 ? 'Both sides push. Few fall while the ranks stay closed. A Spartan’s duty was to keep his place, and mothers were said to tell sons to come back with the shield or on it.' : `${gone.size === 1 ? 'One man ran' : gone.size + ' men ran'} and ${n} files gave way. Most of the dead in Greek battles fell after the line broke. That is why Sparta punished a dropped shield more than a lost fight.`); });
  };
  D.$('#ph-one', el).onclick = () => { if (fought) return; const free = Array.from({length: C - 2}, (_, i) => i + 1).filter(c => !gone.has(c)); if (free.length) gone.add(free[(gone.size * 5 + 4) % free.length]); draw(); tell(); };
  D.$('#ph-reset', el).onclick = () => { stop(); gone.clear(); lost = []; adv = 0; fought = false; draw(); tell(); };
  draw(); tell();
};

/* ---------- Athens: the allotment machine ---------- */
D.scenes.lot = el => {
  const T = 10, N = 8, names = 'ΑΒΓΔΕΖΗΘΙΚ';
  el.innerHTML = `<div class="split"><div class="pic">${svgOf('lo-svg', 720, 560, 'A stone slab with slots for name tokens and a tube of dice')}</div><div><p class="say" id="lo-say" aria-live="polite"></p><p id="lo-p"></p>
    <div class="row"><button type="button" class="main" id="lo-drop">Drop one die</button><button type="button" id="lo-all">Drop them all</button><button type="button" id="lo-again">New day</button></div>
    <label class="rng" for="lo-n" style="margin-top:18px">Jurors needed <small id="lo-k"></small><input type="range" id="lo-n" min="10" max="70" step="10" value="40"></label>
    <div class="race" style="margin-top:20px"><div><b>Days you served</b><b id="lo-c"></b><span class="lane"><i id="lo-bar" style="background:#f4b52e"></i></span></div></div>
    <div class="row"><button type="button" id="lo-year">Live 200 court days</button></div></div></div>
    <p class="fine">Ten tribes have one column each. A white die takes the whole row, one man from every tribe. A black die sends the row home. Yours is the gold token. The machine here is smaller than the real ones.</p>`;
  const svg = D.$('#lo-svg', el), $ = k => D.$('#lo-' + k, el);
  let need, dice, at, me, days = 0, served = 0, stop = () => {}, fall = 0;
  const day = () => { need = +$('n').value / 10; dice = Array.from({length: N}, (_, i) => i < need); for (let i = N - 1; i; i--) { const j = Math.random() * (i + 1) | 0; [dice[i], dice[j]] = [dice[j], dice[i]]; } at = 0; fall = 0; me = Math.random() * N | 0; };
  const draw = () => {
    svg.innerHTML = `<rect width="720" height="560" fill="#8a9a44"/><rect y="470" width="720" height="90" fill="#6a7830"/><path d="M96 500V66l30-28h500l22 28v434z" fill="#eee6d4"/><path d="M626 38l22 28v434h-26V60z" fill="#c9bd9f"/><path d="M70 500h604v28H70z" fill="#d8ccb0"/>
      <rect x="122" y="64" width="40" height="420" rx="20" fill="#8c7d5e"/><rect x="128" y="70" width="28" height="408" rx="14" fill="#5b4f38"/>${dice.slice(at).map((w, i) => `<circle cx="142" cy="${462 - i * 27 - (at && i === 0 ? 0 : 0)}" r="12" fill="${w ? '#fff' : '#1a1a1a'}" stroke="#0004"/>`).reverse().join('')}
      ${[...names].map((c, i) => `<text x="${206 + i * 42}" y="88" font-size="22" text-anchor="middle" style="font-family:var(--signs);font-weight:700;fill:#5b4f38">${c}</text>`).join('')}
      ${Array.from({length: N}, (_, r) => { const s = r < at ? dice[r] : null, y = 106 + r * 46; return `<g>${s !== null ? `<rect x="180" y="${y - 6}" width="426" height="42" rx="6" fill="${s ? '#9cc26a' : '#8c7d5e'}" fill-opacity="${s ? .85 : .5}"/>` : ''}${each(T, t => `<rect x="${188 + t * 42}" y="${y}" width="36" height="28" rx="3" fill="#7d6f52"/><rect x="${189 + t * 42}" y="${y + 6}" width="34" height="17" rx="2" fill="${r === me && t === 3 ? '#f4b52e' : s === false ? '#a08a62' : '#c98a4b'}"/><path d="M${194 + t * 42} ${y + 12}h${14 + (r * 7 + t * 5) % 11}M${194 + t * 42} ${y + 17}h${8 + (r * 3 + t * 11) % 14}" stroke="#5a3514" stroke-width="2"/>`)}${s !== null ? `<circle cx="624" cy="${y + 14}" r="12" fill="${s ? '#fff' : '#1a1a1a'}" stroke="#0004"/>` : ''}</g>`; }).join('')}
      <path d="M124 486h36l14 22h-50z" fill="#b08a4a"/>`;
    $('k').textContent = `${need * 10} from ${N * T}`; $('c').textContent = days ? `${served} of ${days}` : 'none yet'; $('bar').style.width = days ? served / days * 100 + '%' : 0;
  };
  const tell = () => {
    const mine = at > me ? dice[me] : null, end = at === N;
    $('say').textContent = !at ? 'The tokens are in. Nobody knows who will serve.' : mine === null ? `Row ${at} is ${dice[at - 1] ? 'chosen' : 'sent home'}. Yours is row ${me + 1}.` : mine ? 'You are on the jury today.' : 'Not today. You go home.';
    $('p').textContent = end ? 'Every tribe has sent the same number of men. The court is a small copy of the city, and a rich man had no way to arrange it.' : 'The dice were poured in at random and come out one at a time, in public.';
    $('drop').disabled = $('all').disabled = end;
  };
  const step = () => { if (at >= N) return; at++; if (at === N) { days++; if (dice[me]) served++; } draw(); tell(); };
  $('drop').onclick = step; let timer;
  $('all').onclick = () => { clearInterval(timer); if (D.calm) { while (at < N) step(); return; } timer = setInterval(() => { step(); if (at >= N) clearInterval(timer); }, 260); };
  const fresh = () => { clearInterval(timer); day(); draw(); tell(); };
  $('again').onclick = fresh; $('n').addEventListener('input', () => { days = served = 0; fresh(); });
  $('year').onclick = () => { clearInterval(timer); for (let i = 0; i < 200; i++) { day(); days++; if (dice[me]) served++; } at = N; draw(); tell(); $('say').textContent = `You served on ${served} of ${days} days, about ${Math.round(served / days * 100)} in 100. The fair share is ${Math.round(need / N * 100)}.`; $('p').textContent = 'Over time chance is very even. That is why Athenians trusted it with power.'; };
  fresh();
};

/* ---------- Ionia: Thales and the pyramid ---------- */
D.scenes.shadow = el => {
  el.innerHTML = `<div class="split"><div class="pic">${svgOf('sh-svg', 820, 460, 'A pyramid and a stick, each with its shadow')}</div><div><label class="rng" for="sh-a">Height of the sun <small id="sh-ao"></small><input type="range" id="sh-a" min="22" max="68" value="33"></label>
    <table class="sums"><tr><th>Stick</th><td>2 m tall</td><td id="sh-s"></td></tr><tr><th>Pyramid</th><td id="sh-h"></td><td id="sh-l"></td></tr></table><p class="say" id="sh-say" aria-live="polite"></p><p id="sh-p"></p><div class="row"><button type="button" class="main" id="sh-45">Wait for the right moment</button></div></div></div>
    <p class="fine">The Great Pyramid first stood about 147 metres high. Its shadow is measured from the centre of the base, so half the base, about 115 metres, has to be added to the part you can walk. The stick is drawn much larger than scale.</p>`;
  const svg = D.$('#sh-svg', el), a = D.$('#sh-a', el), H = 146.6, half = 115, px = 1.12, gy = 380, cx = 190;
  const show = () => {
    const d = +a.value, t = Math.tan(d * Math.PI / 180), L = H / t, l = 2 / t, near = Math.abs(d - 45) < .6, tip = cx + L * px, sx = 700, sh = 74, sunx = cx - 150 * Math.cos(d * Math.PI / 180) * 1.1, suny = gy - 330 * Math.sin(d * Math.PI / 180), warm = D.clamp((d - 22) / 30, 0, 1);
    svg.innerHTML = `<defs><linearGradient id="sh-g" x2="0" y2="1"><stop stop-color="${D.mix('#f3b98a', '#7cc0ea', warm)}"/><stop offset="1" stop-color="${D.mix('#ffe0b0', '#e9f4ee', warm)}"/></linearGradient></defs><rect width="820" height="460" fill="url(#sh-g)"/><circle cx="${Math.max(44, sunx)}" cy="${Math.max(46, suny)}" r="28" fill="#fff3c0"/><path d="M0 ${gy}H820V460H0z" fill="#e2bd78"/>
      <path d="M${cx + half * px} ${gy}L${tip} ${gy + 26}L${cx} ${gy + 34}L${cx - half * px} ${gy}z" fill="#7d5c2c" fill-opacity="${L * px > half * px ? .75 : .25}"/><path d="M${cx - half * px} ${gy}L${cx} ${gy - H * px}L${cx + half * px} ${gy}z" fill="#fbdc94"/><path d="M${cx} ${gy - H * px}L${cx + half * px} ${gy}H${cx + 34}z" fill="#c98f45"/>
      <path d="M${cx} ${gy - H * px}V${gy + 30}" stroke="#7a2414" stroke-width="3" stroke-dasharray="7 6"/><path d="M${cx} ${gy - H * px}L${tip} ${gy + 28}" stroke="#fff" stroke-width="2.5" stroke-opacity=".8"/>
      <path d="M${cx} ${gy + 48}H${tip}" stroke="#2d3f9e" stroke-width="5"/><path d="M${cx} ${gy + 40}v16M${tip} ${gy + 40}v16" stroke="#2d3f9e" stroke-width="4"/><text x="${(cx + tip) / 2}" y="${gy + 72}" font-size="19" font-weight="700" text-anchor="middle" style="fill:#1b2350">shadow ${Math.round(L)} m</text>
      <path d="M${sx} ${gy}L${sx + sh / t} ${gy + 12}l0 5L${sx - 5} ${gy + 4}z" fill="#7d5c2c" fill-opacity=".8"/><path d="M${sx - 5} ${gy + 3}v-${sh}h9v${sh}z" fill="#7a4b26"/><path d="M${sx} ${gy - sh}L${sx + sh / t} ${gy + 14}" stroke="#fff" stroke-width="2.5" stroke-opacity=".8"/><g transform="translate(${sx - 36} ${gy + 4})"><circle cy="-66" r="10" fill="#8a4b2a"/><path d="M-12 0q-4-52 12-54t12 54z" fill="#2d3f9e"/><path d="M6-46l22 8" stroke="#8a4b2a" stroke-width="5" stroke-linecap="round"/></g>`;
    D.$('#sh-ao', el).textContent = `${d}°`; D.$('#sh-s', el).textContent = `shadow ${l.toFixed(1)} m`; D.$('#sh-l', el).textContent = `shadow ${Math.round(L)} m`; D.$('#sh-h', el).textContent = near ? '147 m tall' : '? m tall';
    D.$('#sh-say', el).textContent = near ? 'Now each shadow equals its own height' : `${Math.round(L)} × 2 ÷ ${l.toFixed(1)} = about ${Math.round(L / l * 2 / 5) * 5} m`;
    D.$('#sh-p', el).textContent = near ? 'When the stick’s shadow is as long as the stick, the pyramid’s shadow is as long as the pyramid is tall. Walk it and you have measured the sky.' : 'Both shadows shrink and grow in the same proportion. One ratio you can reach gives you one that you cannot.';
  };
  a.addEventListener('input', show); let stop = () => {};
  D.$('#sh-45', el).onclick = () => { stop(); const f = +a.value; stop = D.tween(1600, k => { a.value = Math.round(f + (45 - f) * k); show(); }); };
  show();
};

/* ---------- Ionia: what is everything made of? ---------- */
D.scenes.stuff = el => {
  const T = [
    ['thales', 'Thales', 'Water', 'Water turns solid, liquid and vapour in front of us, and every seed is moist. So start with water.', 'He was wrong about the substance. He was right that one simple thing might lie under many.'],
    ['anax', 'Anaximander', 'The boundless', 'Anything definite, such as water, would have swallowed up its opposite. So the source must have no qualities at all.', 'He explained what we see by something that nobody can see. Physics has done so ever since.'],
    ['anaxim', 'Anaximenes', 'Air', 'Squeeze air and it turns to wind, cloud, water, earth. Thin it and it becomes fire.', 'A change in quantity makes a change in kind. It is the first mechanism in the history of science.'],
    ['hera', 'Heraclitus', 'Fire', 'Everything flows. A flame looks like a thing, but it is an event that keeps its shape.', 'So are you. Most atoms in your body are replaced over the years, and you remain.'],
    ['demo', 'Democritus', 'Atoms and the void', 'Cut a thing again and again and you must reach something that cannot be cut. The rest is empty space.', 'It took until the early 1900s to show that atoms are real, and then we learned how to split them.'],
    ['now', 'Today', 'Quantum fields', 'In our best theory particles are ripples in fields that fill all of space. Those we know make up about five percent of the universe.', 'The other ninety-five percent is called dark matter and dark energy. We are still in Miletus, asking.'],
  ];
  el.innerHTML = `<div class="split"><div class="pic"><canvas id="st-c" width="1400" height="860" role="img" aria-label="Moving particles that follow the chosen idea"></canvas></div><div><div class="read" aria-live="polite"><h4 id="st-n"></h4><p id="st-a"></p><p class="fine" id="st-b" style="font-size:18px"></p></div><div class="toolbar" role="group" aria-label="Thinkers">${T.map(t => `<button type="button" data-v="${t[0]}">${t[1]}</button>`).join('')}</div></div></div>
    <p class="fine">The pictures are our illustrations of each idea. Move over the picture to disturb it. Democritus came from Thrace a century later than the others, and carries their question to its boldest answer.</p>`;
  const c = D.$('#st-c', el), g = c.getContext('2d'), W = 1400, H = 860, r = D.rand(5), N = 420;
  const P = Array.from({length: N}, () => ({x: r() * W, y: r() * H, u: 0, v: 0, s: r(), a: r() * 6.28})); let mode = 'thales', mx = -999, my = -999, last = 0;
  c.addEventListener('pointermove', e => { const b = c.getBoundingClientRect(); mx = (e.clientX - b.left) / b.width * W; my = (e.clientY - b.top) / b.height * H; });
  c.addEventListener('pointerleave', () => mx = my = -999);
  const bg = {thales: '#0e4f8a', anax: '#1a1836', anaxim: '#8fb4d2', hera: '#2a0f12', demo: '#f2e8d5', now: '#0a0b22'};
  const frame = t => {
    const k = Math.min(2.4, (t - last) / 16 || 1); last = t; const s = t / 1000;
    g.globalCompositeOperation = 'source-over'; g.globalAlpha = mode === 'demo' ? 1 : .26; g.fillStyle = bg[mode]; g.fillRect(0, 0, W, H); g.globalAlpha = 1;
    if (mode === 'hera' || mode === 'now' || mode === 'anax') g.globalCompositeOperation = 'lighter';
    if (mode === 'now') { g.lineWidth = 2; for (let i = 0; i < 16; i++) { g.strokeStyle = `hsla(${200 + i * 9},80%,60%,.10)`; g.beginPath(); for (let x = 0; x <= W; x += 28) { const y = 60 + i * 50 + Math.sin(x / 110 + s * 1.4 + i) * 16 + Math.sin(x / 47 - s * 2 + i * 2) * 8; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); } }
    P.forEach((p, i) => {
      let ax = 0, ay = 0, R = 4, col = '#fff';
      if (mode === 'thales') { ax = Math.cos(p.y / 90 + s) * .05 + .03; ay = Math.sin(p.x / 130 + s * .8) * .06; R = 5 + p.s * 9; col = `rgba(${150 + p.s * 90},${210 + p.s * 40},255,.5)`; }
      else if (mode === 'anax') { const dx = p.x - W / 2, dy = p.y - H / 2, d = Math.hypot(dx, dy) + 1; ax = -dy / d * .10 - dx / d * .03 * (1 + Math.sin(s * .5 + p.s * 6)); ay = dx / d * .10 - dy / d * .03 * (1 + Math.sin(s * .5 + p.s * 6)); R = 2 + p.s * 26 * Math.max(0, Math.sin(s * .4 + p.a)); col = `hsla(${250 + p.s * 90},55%,60%,.16)`; }
      else if (mode === 'anaxim') { const w = (Math.sin(p.x / 220 + s * .5) + 1) / 2; ax = .06 + w * .05; ay = Math.sin(p.x / 170 + s) * .05 + (p.y > H * .72 ? -.05 : .01); R = 5 + (1 - w) * 20; col = `rgba(255,255,255,${.12 + w * .5})`; }
      else if (mode === 'hera') { const dx = W / 2 - p.x; ay = -.16 - p.s * .1; ax = dx * .0009 + Math.sin(p.y / 60 + s * 3 + p.a) * .12; if (p.y < H * .12 + p.s * H * .4 || Math.abs(dx) > 420) { p.x = W / 2 + (p.s - .5) * 460; p.y = H - 20 + p.s * 40; p.v = -1; p.u = 0; } const q = 1 - p.y / H; R = 20 * (1 - q) + 5; col = `hsla(${44 - q * 34},100%,${62 - q * 16}%,.22)`; }
      else if (mode === 'demo') { R = 7 + (i % 5) * 3.4; if (i > 230) return; p.u += (Math.sin(p.a + s * .7) * .01); }
      else { ax = Math.sin(p.y / 60 + s * 2 + p.a) * .07; ay = Math.cos(p.x / 60 + s * 2 + p.a) * .07; R = 3 + 5 * Math.abs(Math.sin(s * 2 + p.a)); col = `hsla(${185 + p.s * 130},90%,68%,.6)`; }
      const dx = p.x - mx, dy = p.y - my, d = Math.hypot(dx, dy); if (d < 150) { ax += dx / (d + 1) * .5; ay += dy / (d + 1) * .5; }
      p.u = (p.u + ax * k) * (mode === 'demo' ? 1 : .975); p.v = (p.v + ay * k) * (mode === 'demo' ? 1 : .975);
      if (mode === 'demo') { const v = Math.hypot(p.u, p.v); if (v < .8) { p.u += (p.s - .5) * .3; p.v += Math.cos(p.a) * .2; } if (v > 2.4) { p.u *= .95; p.v *= .95; } }
      p.x = (p.x + p.u * k + W) % W; p.y = (p.y + p.v * k + H) % H;
      if (mode === 'demo') { const n = i % 5; g.save(); g.translate(p.x, p.y); g.rotate(p.a + s * .3 * (p.s - .5)); g.fillStyle = ['#2d3f9e', '#b5412c', '#d99a2c', '#2f7d68', '#6a4a8e'][n]; g.beginPath(); if (!n) g.arc(0, 0, R + 6, 0, 7); else for (let q = 0; q < n + 2; q++) { const a = q / (n + 2) * 6.283; g.lineTo(Math.cos(a) * (R + 7), Math.sin(a) * (R + 7)); } g.closePath(); g.fill(); if (n === 1) { g.lineWidth = 5; g.strokeStyle = '#b5412c'; g.beginPath(); g.arc(R + 12, 0, 8, 3.6, 8.4); g.stroke(); } g.restore(); }
      else { g.fillStyle = col; g.beginPath(); g.arc(p.x, p.y, R, 0, 7); g.fill(); }
    });
  };
  D.choose(el, '.toolbar button', v => { mode = v; const t = T.find(x => x[0] === v); D.$('#st-n', el).textContent = t[2]; D.$('#st-a', el).textContent = t[3]; D.$('#st-b', el).textContent = t[4]; g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.fillStyle = bg[v]; g.fillRect(0, 0, W, H); if (D.calm) for (let i = 0; i < 40; i++) frame(i * 16); }, 'thales');
  if (!D.calm) D.loop(c, frame);
};
