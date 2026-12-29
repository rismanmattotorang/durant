// Draws the README's vector images into docs/media/readme/: header, buttons and thread diagram.
// Needs Playwright, a server for docs/ (default http://localhost:8123), and outline.py's packages.
//   node tools/readme/draw.mjs
import fs from 'node:fs';
import {createRequire} from 'node:module';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const {chromium} = createRequire(import.meta.url)('playwright');
const here = p => fileURLToPath(new URL(p, import.meta.url));
const OUT = here('../../docs/media/readme/'), URL_ = process.env.SITE || 'http://localhost:8123/';
const save = (n, s) => { fs.writeFileSync(OUT + n, s); console.log(n, Math.round(s.length / 1024) + ' KB'); };
const outline = items => JSON.parse(execFileSync('python3', [here('outline.py'), here('../../docs/assets/fonts')], {input: JSON.stringify(items), maxBuffer: 1e8}));
const T = (text, font, size) => ({text, font, size});
const slim = s => s.replace(/-?\d+\.\d{2,}/g, v => String(+(+v).toFixed(1))).replace(/>\s+</g, '><');

const browser = await chromium.launch();
const page = await browser.newPage({viewport: {width: 1280, height: 720}});
await page.goto(URL_ + 'book-1/');
const parts = await page.evaluate(() => {
  const g = id => document.getElementById(id);
  g('r-night').remove();
  const clean = id => { const e = g(id).cloneNode(true); e.removeAttribute('transform'); e.removeAttribute('opacity'); e.removeAttribute('id'); return e.innerHTML; };
  return {land: document.querySelector('#land').outerHTML, stars: clean('r-stars'), hill: g('r-hill').getAttribute('d'), world: clean('r-world'), waves: clean('r-waves'), glow: clean('r-glow'), boat: clean('r-boat')};
});
await browser.close();

/* ---------- Header ---------- */
{
  const W = 1280, H = 600, K = H / 900, U = W / K, GAP = 1450, N = 10, LOOP = 56;
  const sky = [['#ffd9a0', '#f7a072'], ['#ffe3ae', '#f9b978'], ['#cfeaf0', '#fbe3b0'], ['#b9e2ef', '#f3f0d2'], ['#a9dcec', '#e9f6ea'], ['#bfe6e0', '#fdeec0'], ['#f5d3b8', '#fbb489'], ['#f3b7bd', '#f98f7b'], ['#2f2a6b', '#d9607a'], ['#0b0a2a', '#2c2f7a']];
  const water = ['#3f7f9d', '#4a86a0', '#3f8fb0', '#3a8fb5', '#3590b8', '#3b8fa8', '#5a7fa0', '#6a6f9c', '#3b3f86', '#16255e'];
  // Space the landmarks further apart than on the site, so none passes behind the title.
  const wide = h => h.replace(/translate\((\d+) 0\)/g, (m, x) => x % 900 ? m : `translate(${x / 900 * GAP} 0)`).replace(/^<path /, `<path transform="scale(${(GAP / 900).toFixed(3)} 1)" `);
  parts.world = wide(parts.world); parts.glow = wide(parts.glow);
  const eras = [['9500 BC', 'Göbekli Tepe'], ['2100 BC', 'The ziggurat of Ur'], ['2560 BC', 'The pyramids of Giza'], ['575 BC', 'Babylon’s Ishtar Gate'], ['515 BC', 'Persepolis'], ['100 BC', 'The stupa at Sanchi'], ['AD 1420', 'The Temple of Heaven'], ['1830', 'Mount Fuji'], ['1935', 'Durant publishes Book 1'], ['Today', 'Listening for company']];
  const [t1, t2, ...lab] = outline([T('The Story', 'display', 118), T('of Civilization', 'display', 118), ...eras.flatMap(e => [T(e[0], 'display', 34), T(e[1], 'text', 27)])]);
  // Each landmark holds, then the camera glides on. The last beat fades back to dawn.
  const seg = 97 / N, hold = .5, pct = v => +v.toFixed(2) + '%';
  const keys = (name, f, prop) => `@keyframes ${name}{${Array.from({length: N}, (_, i) => `${pct(i * seg)},${pct((i + hold) * seg)}{${prop}:${f(i)}}`).join('')}100%{${prop}:${f(N - 1)}}}`;
  const cam = i => -(i * GAP - U * .655);
  const css = [
    keys('w', i => `translateX(${cam(i).toFixed(0)}px)`, 'transform'), keys('f', i => `translateX(${(cam(i) * .3).toFixed(0)}px)`, 'transform'),
    keys('a', i => sky[i][0], 'stop-color'), keys('b', i => sky[i][1], 'stop-color'), keys('c', i => water[i], 'fill'),
    keys('i', i => i > 7 ? '#fff' : '#25123a', 'fill'), keys('n', i => i > 7 ? 1 : 0, 'opacity'),
    keys('h', i => ['#c98a78', '#cf9a86', '#c9b6b0', '#bcb3b8', '#b3bccd', '#bdb9b4', '#c98f8a', '#c0788c', '#5a3f7c', '#2a2a63'][i], 'fill'),
    keys('s', i => `translateY(${[250, 150, 60, 10, 0, 20, 90, 190, 420, 900][i]}px)`, 'transform'), keys('sc', i => ['#fff1bd', '#fff4c9', '#fff8dc', '#fffbe8', '#fffbe8', '#fff4c9', '#ffd9a0', '#ff8f6b', '#ff6a4d', '#ff6a4d'][i], 'fill'),
    '@keyframes v{0%{opacity:1}2%,97%{opacity:0}100%{opacity:1}}', '@keyframes o{50%{transform:translateY(7px) rotate(1.6deg)}}', '@keyframes r{to{transform:translateX(-137px)}}', '@keyframes k{50%{opacity:.25}}',
    ...eras.map((_, i) => `@keyframes e${i}{0%,${pct(Math.max(0, i * seg - 2.2))}{opacity:${i ? 0 : 1}}${pct(i * seg)},${pct((i + hold) * seg)}{opacity:1}${pct((i + hold) * seg + 2.2)},100%{opacity:0}}`),
  ].join('');
  const use = (n, t = LOOP) => `animation:${n} ${t}s cubic-bezier(.5,0,.3,1) infinite`;
  const S = 3; // still shown when motion is reduced
  const label = i => { const a = lab[i * 2], b = lab[i * 2 + 1], w = a.w + b.w + 70; return `<g class="e" style="${i === S ? '' : 'opacity:0;'}animation-name:e${i}"><rect x="${W - w - 36}" y="522" width="${w}" height="56" rx="28" fill="#0e2a66"/><path fill="#f4b52e" transform="translate(${W - w - 8} 561)" d="${a.d}"/><path fill="#fff" transform="translate(${W - w + a.w + 6} 560)" d="${b.d}"/></g>`; };
  save('header.svg', slim(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="The Story of Civilization. A river journey from the pillars of Göbekli Tepe to a radio telescope under the stars.">
<title>The Story of Civilization</title><style>${css}
.w{transform:translateX(${cam(S).toFixed(0)}px);${use('w')}}.f{transform:translateX(${(cam(S) * .3).toFixed(0)}px);${use('f')}}.a{stop-color:${sky[S][0]};${use('a')}}.b{stop-color:${sky[S][1]};${use('b')}}.c{fill:${water[S]};${use('c')}}.i{fill:#25123a;${use('i')}}.n{opacity:0;${use('n')}}.h{fill:#bcb3b8;${use('h')}}.s{${use('s')}}.sc{fill:#fffbe8;${use('sc')}}.v{opacity:0;animation:v ${LOOP}s linear infinite}.e{animation:e0 ${LOOP}s linear infinite}.o{animation:o 5s ease-in-out infinite;transform-origin:0 0}.r{animation:r 14s linear infinite}.k circle:nth-child(5n){animation:k 4s ease-in-out infinite}.k circle:nth-child(7n){animation:k 6s ease-in-out infinite}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style>
<defs>${parts.land}<linearGradient id="sky" x2="0" y2="1"><stop class="a" offset="0"/><stop class="b" offset=".78"/></linearGradient><linearGradient id="deep" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".16"/><stop offset="1" stop-color="#04143c" stop-opacity=".35"/></linearGradient><clipPath id="clip"><rect width="${W}" height="${H}" rx="20"/></clipPath></defs>
<g clip-path="url(#clip)"><g transform="scale(${K.toFixed(4)})"><rect width="${U}" height="900" fill="url(#sky)"/><g class="n k">${parts.stars}</g><g class="s"><circle class="sc" cx="${U * .9}" cy="170" r="66"/></g><g class="f"><path class="h" d="${parts.hill}"/></g><g class="w">${parts.world}</g><rect class="c" y="742" width="${U}" height="160"/><rect y="742" width="${U}" height="160" fill="url(#deep)"/><g class="r" fill="none" stroke="#fff" stroke-linecap="round">${parts.waves}</g><g class="n"><g class="w">${parts.glow}</g></g><g transform="translate(${U * .2} 826)"><g class="o">${parts.boat}</g></g></g>
<g class="i"><path transform="translate(52 126)" d="${t1.d}"/><path transform="translate(52 236)" d="${t2.d}"/></g>
${eras.map((_, i) => label(i)).join('')}<rect class="v" width="${W}" height="${H}" fill="#ffe3b4"/></g></svg>`));
}

/* ---------- Buttons ---------- */
for (const [file, text, bg, ink, icon] of [
  ['btn-open', 'Open the library', '#f4b52e', '#241800', '<path d="M6 36V18a14 14 0 0 1 28 0v18zM14 36V20a6 6 0 0 1 12 0v16" fill="none" stroke="#241800" stroke-width="3.4" stroke-linejoin="round"/>'],
  ['btn-read', 'Read Book 1', '#f4b52e', '#241800', '<path d="M4 6q9-4 16 2 7-6 16-2v24q-9-4-16 2-7-6-16-2zM20 8v24" fill="none" stroke="#241800" stroke-width="3.4" stroke-linejoin="round"/>'],
  ['btn-read-2', 'Read Book 2', '#1f7fb5', '#fff', '<path d="M4 6q9-4 16 2 7-6 16-2v24q-9-4-16 2-7-6-16-2zM20 8v24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linejoin="round"/>'],
  ['btn-read-3', 'Read Book 3', '#9c2436', '#fff', '<path d="M4 6q9-4 16 2 7-6 16-2v24q-9-4-16 2-7-6-16-2zM20 8v24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linejoin="round"/>'],
  ['btn-read-5', 'Read Book 5', '#b8452a', '#fff', '<path d="M4 6q9-4 16 2 7-6 16-2v24q-9-4-16 2-7-6-16-2zM20 8v24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linejoin="round"/>'],
  ['btn-read-6', 'Read Book 6', '#1f6b52', '#fff', '<path d="M4 6q9-4 16 2 7-6 16-2v24q-9-4-16 2-7-6-16-2zM20 8v24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linejoin="round"/>'],
  ['btn-read-7', 'Read Book 7', '#16697a', '#fff', '<path d="M4 6q9-4 16 2 7-6 16-2v24q-9-4-16 2-7-6-16-2zM20 8v24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linejoin="round"/>'],
  ['btn-read-8', 'Read Book 8', '#23357f', '#fff', '<path d="M4 6q9-4 16 2 7-6 16-2v24q-9-4-16 2-7-6-16-2zM20 8v24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linejoin="round"/>'],
  ['btn-read-9', 'Read Book 9', '#a34a74', '#fff', '<path d="M4 6q9-4 16 2 7-6 16-2v24q-9-4-16 2-7-6-16-2zM20 8v24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linejoin="round"/>'],
  ['btn-read-11', 'Read Book 11', '#47566f', '#fff', '<path d="M4 6q9-4 16 2 7-6 16-2v24q-9-4-16 2-7-6-16-2zM20 8v24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linejoin="round"/>'],
  ['btn-read-12', 'Read Book 12', '#8a4b2a', '#fff', '<path d="M4 6q9-4 16 2 7-6 16-2v24q-9-4-16 2-7-6-16-2zM20 8v24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linejoin="round"/>'],
  ['btn-read-10', 'Read Book 10', '#2f6aa3', '#fff', '<path d="M4 6q9-4 16 2 7-6 16-2v24q-9-4-16 2-7-6-16-2zM20 8v24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linejoin="round"/>'],
  ['btn-read-4', 'Read Book 4', '#4b3a9e', '#fff', '<path d="M4 6q9-4 16 2 7-6 16-2v24q-9-4-16 2-7-6-16-2zM20 8v24" fill="none" stroke="#fff" stroke-width="3.4" stroke-linejoin="round"/>'],
  ['btn-tour', 'Watch the tour', '#1746a2', '#fff', '<path d="M9 5l24 15L9 35z" fill="#fff"/>'],
  ['btn-paper', 'Read the paper', '#1746a2', '#fff', '<path d="M8 4h16l9 9v23H8zM24 4v9h9M14 20h13M14 27h13" fill="none" stroke="#fff" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>'],
  ['btn-teach', 'Teach with it', '#1746a2', '#fff', '<path d="M20 6 38 14 20 22 2 14zM9 18v10q11 9 22 0V18" fill="none" stroke="#fff" stroke-width="3.2" stroke-linejoin="round"/>'],
]) {
  const [p] = outline([T(text, 'bold', 31)]), w = Math.round(p.w + 118);
  save(file + '.svg', `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="76" viewBox="0 0 ${w} 76" role="img" aria-label="${text}"><rect width="${w}" height="76" rx="12" fill="${bg}"/><g transform="translate(28 18)">${icon}</g><path fill="${ink}" transform="translate(84 48)" d="${p.d}"/></svg>`);
}

/* ---------- Threads ---------- */
{
  const rows = [
    ['Sumer', 'Writing', 'Language models', 'Messages to space', '#c4763a'], ['Babylonia', 'Written law', 'AI governance', 'Contact protocols', '#3f7be0'], ['India', 'Zero', 'Digital computing', 'Listening for signals', '#8378e0'],
    ['Persia', 'Inspection', 'Independent audits', 'Speaking for Earth', '#1fa3a8'], ['China', 'Six schools', 'Teaching machines values', 'Agreeing among ourselves', '#e0533f'],
  ];
  const heads = ['Book 1', 'What it passed on', 'The AI era', 'If we make contact'];
  const W = 1240, X = [0, 262, 520, 886], BW = [190, 190, 296, 354], Y = i => 84 + i * 86;
  const txt = outline([...heads.map(h => T(h, 'display', 27)), ...rows.flatMap(r => r.slice(0, 4).map((c, k) => T(c, k ? 'text' : 'bold', 26)))]);
  for (const [mode, ink, line, chip] of [['light', '#14213d', '#c9d3e6', '#eef3fb'], ['dark', '#eef3ff', '#33415f', '#18233d']]) {
    const H = Y(4) + 76;
    save(`threads-${mode}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Five threads from Book 1 to the AI era and possible contact"><style>.t{stroke-dasharray:16 10;animation:m 1.6s linear infinite}@keyframes m{to{stroke-dashoffset:-52}}.p{animation:g 10s ease-in-out infinite;offset-rotate:0deg}${rows.map((_, i) => `.p${i}{animation-delay:${i * .9}s}`).join('')}@keyframes g{0%{transform:translateX(0);opacity:0}6%{opacity:1}70%{opacity:1}78%,100%{transform:translateX(${W - 26}px);opacity:0}}@media(prefers-reduced-motion:reduce){.t,.p{animation:none}.p{opacity:0}}</style>
${heads.map((h, k) => `<path fill="${ink}" transform="translate(${X[k] + 2} 40)" d="${txt[k].d}"/>`).join('')}<path d="M0 60H${W}" stroke="${line}" stroke-width="2"/>
${rows.map((r, i) => { const y = Y(i); return `<path class="t" d="M190 ${y + 30}H262M452 ${y + 30}H520" stroke="${r[4]}" stroke-width="6"/><path class="t" d="M816 ${y + 30}H886" stroke="${r[4]}" stroke-width="6" style="stroke-dasharray:4 14;stroke-linecap:round"/><circle class="p p${i}" cx="13" cy="${y + 30}" r="11" fill="${r[4]}"/>${r.slice(0, 4).map((_, k) => { const p = txt[4 + i * 4 + k]; return `<rect x="${X[k] + 1.5}" y="${y + 1.5}" width="${BW[k] - 3}" height="57" rx="9" fill="${k ? chip : r[4]}" ${k === 3 ? `stroke="${r[4]}" stroke-width="3" stroke-dasharray="7 7"` : k ? `stroke="${r[4]}" stroke-width="3"` : ''}/><path fill="${k ? ink : i === 3 || i === 2 || i === 0 ? '#0b1226' : '#fff'}" transform="translate(${X[k] + 20} ${y + 39})" d="${p.d}"/>`; }).join('')}`; }).join('')}</svg>`);
  }
}
