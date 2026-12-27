'use strict';
// The opening illustration: one river, ten landmarks, dawn to starlight.
{
  const svg = document.getElementById('river');
  const GAP = 900, H = 900, rnd = D.rand(42);
  const stops = [
    ['About 9500 BC', 'Pillars at Göbekli Tepe', '#ffd9a0', '#f7a072'], ['About 2100 BC', 'The ziggurat of Ur', '#ffe3ae', '#f9b978'],
    ['About 2560 BC', 'The pyramids at Giza', '#cfeaf0', '#fbe3b0'], ['About 575 BC', 'Babylon’s Ishtar Gate', '#b9e2ef', '#f3f0d2'],
    ['About 515 BC', 'Persepolis', '#a9dcec', '#e9f6ea'], ['First century BC', 'The great stupa at Sanchi', '#bfe6e0', '#fdeec0'],
    ['AD 1420', 'The Temple of Heaven, Beijing', '#f5d3b8', '#fbb489'], ['Early 1800s', 'Mount Fuji, from a woodblock age', '#f3b7bd', '#f98f7b'],
    ['1935', 'The skyline as Durant published', '#2f2a6b', '#d9607a'], ['Today', 'Listening for company', '#0b0a2a', '#2c2f7a'],
  ];
  const f = (n, g) => Array.from({length: n}, (_, i) => g(i)).join('');
  const palm = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5 0Q6-70-2-132l9 0Q16-66 9 0z" fill="#7a4b26"/>${[-160, -128, -90, -52, -20].map((a, i) => `<path transform="translate(2-132) rotate(${a + 90})" d="M0 0Q${i < 2 ? -26 : 26}-34 0-80Q${i < 2 ? -6 : 8}-34 0 0" fill="${i % 2 ? '#2f7d4a' : '#3f9a58'}"/>`).join('')}<circle cx="3" cy="-128" r="8" fill="#b4481f"/></g>`;
  const pyr = (x, y, w, h, c = ['#fbd98d', '#d08a3c']) => `<path d="M${x - w / 2} ${y}L${x} ${y - h}L${x + w / 2} ${y}z" fill="${c[0]}"/><path d="M${x} ${y - h}L${x + w / 2} ${y}H${x + w * .14}z" fill="${c[1]}"/>`;
  const box = (x, y, w, h, a, b) => `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="${a}"/><rect x="${x + w * .68}" y="${y - h}" width="${w * .32}" height="${h}" fill="${b}"/>`;
  const G = 700; // ground line for buildings

  const art = [
    // Göbekli Tepe
    () => `<path d="M-430 ${G + 20}Q-180 ${G - 118} 60 ${G - 92}T460 ${G + 20}z" fill="#c98a4b"/><path d="M60 ${G - 92}T460 ${G + 20}H120Q200 ${G - 60} 60 ${G - 92}z" fill="#a96a35"/>` +
      `<ellipse cx="10" cy="${G - 36}" rx="290" ry="50" fill="#8d5730"/><ellipse cx="10" cy="${G - 30}" rx="262" ry="38" fill="#b87a45"/>` +
      [[-235, 150, .8], [235, 150, .8], [-150, 176, .92], [160, 176, .92], [-52, 240, 1.15], [66, 240, 1.15]].map(([x, h, s]) => `<g transform="translate(${x} ${G - 20})"><path d="M${-17 * s} 0V${-h + 44 * s}H${-46 * s}V${-h}H${46 * s}v${44 * s}H${17 * s}V0z" fill="#f3d9ae"/><path d="M${4 * s} 0V${-h + 44 * s}H${22 * s}V${-h}H${46 * s}v${44 * s}H${17 * s}V0z" fill="#c9995f"/><path d="M${-10 * s} ${-h + 84 * s}q${8 * s}-${14 * s} ${14 * s} 0t${8 * s} ${10 * s}" fill="none" stroke="#a96a35" stroke-width="3"/></g>`).join(''),
    // Ziggurat
    () => palm(-330, G + 6, 1.1) + palm(350, G + 8, 1.25) + palm(300, G, .85) +
      [[560, 92, 0], [410, 74, 92], [250, 62, 166]].map(([w, h, up], i) => `<path d="M${-w / 2} ${G - up}l14-${h}h${w - 28}l14 ${h}z" fill="#e09a55"/><path d="M${w * .2} ${G - up}v-${h}H${w / 2 - 14}l14 ${h}z" fill="#b06a34"/>${f(Math.floor(w / 34), k => `<path d="M${-w / 2 + 24 + k * 34} ${G - up}v-${h - 10}h7v${h - 10}z" fill="#8c4c22" fill-opacity=".35"/>`)}<rect x="${-w / 2 + 14}" y="${G - up - h}" width="${w - 28}" height="7" fill="#ffd08a"/>`).join('') +
      `<rect x="-44" y="${G - 282}" width="88" height="54" fill="#1746a2"/><rect x="14" y="${G - 282}" width="30" height="54" fill="#0e2f72"/><path d="M-12 ${G - 228}v-32a12 12 0 0 1 24 0v32z" fill="#f4b52e"/>` +
      `<path d="M-30 ${G}L-19 ${G - 166}h38L30 ${G}z" fill="#ffd9a0"/>${f(13, i => `<path d="M${-29 + i * .8} ${G - 6 - i * 12.6}H${29 - i * .8}" stroke="#b06a34" stroke-width="3"/>`)}`,
    // Giza
    () => pyr(-250, G - 8, 300, 170) + pyr(20, G, 520, 330) + pyr(330, G + 4, 250, 140) + `<path d="M20 ${G - 330}l-34 44q18 10 34-4 14 14 36 6z" fill="#fff3cf"/>` +
      `<path d="M-420 ${G + 18}v-34q0-26 30-26h120v60z" fill="#d79a50"/><path d="M-420 ${G + 18}v-14h196v14z" fill="#a96f35"/><path d="M-306 ${G - 40}q-4-62 34-62t36 40l8 40h-24l4 26h-58z" fill="#d79a50"/><path d="M-278 ${G - 88}q26-8 28 18v22q-10 12-24 6z" fill="#f2c583"/><path d="M-306 ${G - 40}q-4-62 34-62l-6 14-4 54-4 20h-20z" fill="#a96f35"/>` + palm(-120, G + 18, .7) + palm(230, G + 18, .8),
    // Ishtar Gate
    () => { const cren = (x, y, w) => f(Math.round(w / 26), i => `<path d="M${x + i * 26} ${y}v-18h5v-12h8v12h5v18z"/>`);
      const beast = (x, y, d = 1) => `<g transform="translate(${x} ${y}) scale(${d * .92} .92)" fill="#f6c453"><path d="M-20-8q2-9 14-9h14q3-9 13-7l3 8-6 5q2 8 0 21h-5l-2-12h-18l-3 12h-5v-14l-5-6q-10-2-8-14 5 9 8 8z"/></g>`;
      return `<g fill="#1a4db0">${cren(-420, G - 150, 260)}${cren(160, G - 150, 260)}</g>` + box(-420, G, 270, 150, '#1f57c0', '#1a4aa8') + box(150, G, 270, 150, '#1f57c0', '#153d8e') +
        `<rect x="-420" y="${G - 40}" width="840" height="12" fill="#f4b52e"/><rect x="-90" y="${G - 260}" width="180" height="260" fill="#1746a2"/><g fill="#1746a2">${cren(-90, G - 260, 180)}</g>` +
        [-190, 86].map(x => box(x, G, 104, 320, '#2a66d6', '#143c8c') + `<g fill="#2a66d6">${cren(x, G - 320, 104)}</g><rect x="${x}" y="${G - 300}" width="104" height="9" fill="#f4b52e"/><rect x="${x}" y="${G - 286}" width="104" height="5" fill="#fff"/><rect x="${x}" y="${G - 28}" width="104" height="8" fill="#f4b52e"/>` + f(4, i => beast(x + 52, G - 236 + i * 58, i % 2 ? -1 : 1))).join('') +
        `<path d="M-56 ${G}V${G - 150}a56 56 0 0 1 112 0V${G}z" fill="#f4b52e"/><path d="M-46 ${G}V${G - 150}a46 46 0 0 1 92 0V${G}z" fill="#0b1f4d"/>` +
        f(7, i => `<circle cx="${-66 + i * 22}" cy="${G - 232}" r="7" fill="#fff"/><circle cx="${-66 + i * 22}" cy="${G - 232}" r="3" fill="#f4b52e"/>`) + f(3, i => beast(-380 + i * 72, G - 88) + beast(230 + i * 72, G - 88, -1)); },
    // Persepolis
    () => `<path d="M-440 ${G + 10}v-62h880v62z" fill="#d8bd8f"/><path d="M-440 ${G - 52}h880v10h-880z" fill="#f4dfb6"/><path d="M-440 ${G + 10}L-300 ${G - 52}h70L-370 ${G + 10}z" fill="#b8965f"/>` +
      f(8, i => { const x = -210 + i * 74, t = [330, 330, 0, 330, 330, 180, 330, 330][i]; if (!t) return `<rect x="${x - 12}" y="${G - 100}" width="24" height="50" fill="#e9cf9f"/>`; const y = G - 52;
        return `<path d="M${x - 13} ${y}V${y - t + 40}h26V${y}z" fill="#f6e4c0"/><path d="M${x + 4} ${y}V${y - t + 40}h9V${y}z" fill="#c39c62"/>${f(3, k => `<path d="M${x - 8 + k * 5} ${y}V${y - t + 42}" stroke="#c39c62" stroke-opacity=".5"/>`)}<path d="M${x - 20} ${y}v-14h40v14z" fill="#dcbf8b"/>` + (t > 200 ? `<path d="M${x - 15} ${y - t + 40}q-6-14 4-20h22q10 6 4 20z" fill="#e5c994"/><path d="M${x - 34} ${y - t + 6}q0-16 12-16l6 8h32l6-8q12 0 12 16l-10 0-6 14h-36l-6-14z" fill="#0e7f86"/>` : ''); }) +
      `<path d="M-250 ${G - 342}h190v-20h-190zM20 ${G - 342}h140v-20H20z" fill="#e9cf9f"/>`,
    // Sanchi
    () => palm(-380, G + 6, 1) + palm(380, G + 4, 1.1) + `<path d="M-250 ${G}v-54h500v54z" fill="#e8c48e"/><path d="M90 ${G}v-54h160v54z" fill="#bd8a50"/><path d="M-205 ${G - 54}a205 196 0 0 1 410 0z" fill="#f7dfb4"/><path d="M60 ${G - 242}a205 196 0 0 1 145 188h-90q20-90-55-188z" fill="#cf9f62"/>` +
      `<path d="M-44 ${G - 242}v-34h88v34z" fill="#e8c48e"/><path d="M16 ${G - 242}v-34h28v34z" fill="#bd8a50"/><path d="M-3 ${G - 276}v-78h6v78z" fill="#8c5a2b"/>${[[40, 0], [30, 24], [20, 48]].map(([w, u]) => `<path d="M${-w} ${G - 290 - u}q${w}-16 ${2 * w} 0z" fill="#b4481f"/>`).join('')}` +
      `<g fill="#c98f52">${f(21, i => `<rect x="${-300 + i * 30}" y="${G - 34}" width="9" height="40"/>`)}<rect x="-306" y="${G - 30}" width="618" height="6"/><rect x="-306" y="${G - 14}" width="618" height="6"/></g>` +
      `<g transform="translate(-20 ${G + 12})"><path d="M-62 0v-196h18V0zM44 0v-196h18V0z" fill="#c8643a"/><path d="M52 0v-196h10V0z" fill="#8a3b1f"/>${[196, 164, 132].map(y => `<path d="M-92-${y}q92 14 184 0v-13q-92 14-184 0z" fill="#c8643a"/><circle cx="-92" cy="${-y - 6}" r="9" fill="#a64c28"/><circle cx="92" cy="${-y - 6}" r="9" fill="#8a3b1f"/>`).join('')}<circle cy="-222" r="15" fill="none" stroke="#a64c28" stroke-width="6"/></g>`,
    // Temple of Heaven
    () => [[620, 30, 0], [510, 30, 30], [400, 30, 60]].map(([w, h, u]) => `<path d="M${-w / 2} ${G - u}v-${h}h${w}v${h}z" fill="#fdf6ea"/><path d="M${w * .16} ${G - u}v-${h}H${w / 2}v${h}z" fill="#d9c4ad"/>${f(Math.floor(w / 22), k => `<rect x="${-w / 2 + 6 + k * 22}" y="${G - u - h - 11}" width="5" height="12" fill="#fdf6ea"/>`)}<rect x="${-w / 2}" y="${G - u - h - 13}" width="${w}" height="4" fill="#fdf6ea"/>`).join('') +
      `<path d="M-34 ${G}l8-90h52l8 90z" fill="#efdcc4"/>` +
      [[236, 96, 90, 330], [190, 46, 212, 268], [140, 42, 290, 206]].map(([w, h, u, r]) => `<rect x="${-w / 2}" y="${G - u - h}" width="${w}" height="${h}" fill="#c8321f"/><rect x="${w * .16}" y="${G - u - h}" width="${w * .34}" height="${h}" fill="#8e1f14"/>${f(6, k => `<rect x="${-w / 2 + 8 + k * (w - 22) / 5}" y="${G - u - h}" width="6" height="${h}" fill="#f0a848" fill-opacity=".7"/>`)}<rect x="${-w / 2}" y="${G - u - h}" width="${w}" height="12" fill="#1f7a6d"/><path d="M${-r / 2} ${G - u - h + 4}Q${-w * .42} ${G - u - h - 14} ${-w * .3} ${G - u - h - 42}H${w * .3}Q${w * .42} ${G - u - h - 14} ${r / 2} ${G - u - h + 4}Q0 ${G - u - h + 20} ${-r / 2} ${G - u - h + 4}z" fill="#2358b8"/><path d="M${w * .1} ${G - u - h - 42}h${w * .2}Q${w * .42} ${G - u - h - 14} ${r / 2} ${G - u - h + 4}q-${r * .15} 8-${r * .3} 11z" fill="#15397f"/>`).join('') +
      `<path d="M-42 ${G - 374}Q-10 ${G - 392} -8 ${G - 418}h16Q10 ${G - 392} 42 ${G - 374}z" fill="#2358b8"/><circle cy="${G - 426}" r="14" fill="#f4b52e"/>`,
    // Fuji, torii, pagoda
    () => `<path d="M-470 ${G}Q-190 ${G - 90}-70 ${G - 330}q34 18 70 4t74 4Q200 ${G - 90} 480 ${G}z" fill="#3a5a9b"/><path d="M4 ${G - 326}q36-14 70 4Q200 ${G - 90} 480 ${G}H190Q90 ${G - 180} 4 ${G - 326}z" fill="#2a4177"/><path d="M-70 ${G - 330}q34 18 70 4t74 4q20 46 46 84l-30-10-18 34-34-40-28 46-34-42-36 30-10-28-20 8q24-40 20-90z" fill="#fff"/>` +
      `<g transform="translate(270 ${G + 10})">${[0, 1, 2, 3].map(i => { const w = 120 - i * 18, y = -i * 66; return `<rect x="${-w * .32}" y="${y - 58}" width="${w * .64}" height="58" fill="#c8321f"/><rect x="${w * .08}" y="${y - 58}" width="${w * .24}" height="58" fill="#8e1f14"/><path d="M${-w * .72} ${y - 44}Q${-w * .4} ${y - 54} ${-w * .3} ${y - 76}H${w * .3}Q${w * .4} ${y - 54} ${w * .72} ${y - 44}z" fill="#2b2340"/>`; }).join('')}<path d="M-3-274v-60h6v60z" fill="#f4b52e"/></g>` +
      `<g transform="translate(-230 ${G + 66})" fill="#d8341f"><path d="M-74 0l8-170h18l2 170zM56 0l2-170h18l8 170z"/><path d="M66-170h10L84 0H72z" fill="#96200f"/><path d="M-118-196q118 22 246 0l-8 28q-110 14-230 0z"/><path d="M-118-196q118 22 246 0l4-12q-126 22-254 0z" fill="#2b2340"/><path d="M-92-134H102v15H-92z"/><path d="M-4-170h18v36H-4z"/></g>` +
      `<path d="M-460 ${G + 10}q60-90 40-190 40 90 10 190z" fill="#4a2b33"/>${f(26, () => `<circle cx="${-440 + (rnd() - .5) * 190}" cy="${G - 200 + (rnd() - .5) * 110}" r="${14 + rnd() * 20}" fill="${rnd() > .4 ? '#ffd3dc' : '#f796ac'}"/>`)}`,
    // 1935 skyline
    () => [[-430, 150, 90], [-350, 230, 84], [-262, 170, 70], [-196, 290, 92], [330, 250, 90], [250, 180, 84], [404, 150, 60]].map(([x, h, w], i) => box(x, G, w, h, ['#5b4a92', '#6b559f', '#4d3f82'][i % 3], '#372c66')).join('') +
      `<path d="M-90 ${G}v-250h14v-60h14v-40h14v-34h12l10-60 10 60h12v34h14v40h14v60h14v250z" fill="#8d73bd"/><path d="M-10 ${G}v-250-134l-14-60 10 60h12v34h14v40h14v60h14v250z" fill="#57438f"/>` +
      `<path d="M90 ${G}v-220h12v-70h14v-46h16v-30q12-34 24-80 12 46 24 80v30h16v46h14v70h12v220z" fill="#9c7cc4"/><path d="M156 ${G}v-446q12 46 24 80v30h16v46h14v70h12v220z" fill="#5d468f"/>`,
    // Radio telescope
    () => `<path d="M-460 ${G}Q-200 ${G - 90} 40 ${G - 40}T470 ${G}z" fill="#2a2a63"/>` + box(-420, G + 6, 210, 74, '#3a3f86', '#262a60') +
      `<g transform="translate(110 ${G - 10})"><path d="M-70 0L-18-150h36L70 0z" fill="#9aa8e0"/><path d="M8-150h10L70 0H36z" fill="#5f6db0"/><path d="M-96 0h192v18h-192z" fill="#4a5599"/><g transform="translate(0-178) rotate(-30)"><path d="M-196-20Q-120 78 0 78T196-20z" fill="#e6ecff"/><path d="M50 72Q150 50 196-20h-70Q110 40 50 72z" fill="#98a5da"/><ellipse cy="-20" rx="196" ry="36" fill="#7784c4"/><ellipse cx="-14" cy="-14" rx="150" ry="22" fill="#a9b5ea"/><path d="M-130-14 0-160 130-14M0-160V0" fill="none" stroke="#fff" stroke-width="6"/><rect x="-14" y="-184" width="28" height="34" rx="4" fill="#f4b52e"/></g></g>`,
  ];

  // Lights drawn above the night shading.
  const lights = `<g transform="translate(${8 * GAP} 0)">` + f(170, () => { const c = [[-420, 70, 140], [-342, 66, 220], [-190, 80, 280], [-76, 150, 240], [104, 104, 210], [338, 70, 240], [256, 66, 170]][Math.floor(rnd() * 7)]; return `<rect x="${c[0] + Math.floor(rnd() * c[1] / 13) * 13}" y="${G - 14 - Math.floor(rnd() * c[2] / 18) * 18}" width="6" height="9" fill="#ffdf8a"/>`; }) + '</g>' +
    `<g transform="translate(${9 * GAP} 0)">${f(30, i => `<rect x="${-404 + (i % 10) * 18}" y="${G - 52 + Math.floor(i / 10) * 18}" width="8" height="5" fill="${i % 4 ? '#6fd0c8' : '#f4b52e'}"/>`)}</g>`;

  const L = -1200, R = 9 * GAP + 1200, full = R - L;
  let far = `M${L} 900V640`, near = `M${L} 900V690`;
  for (let x = L; x <= R; x += 150) { far += `Q${x + 75} ${540 + rnd() * 90} ${x + 150} ${600 + rnd() * 36}`; near += `Q${x + 75} ${668 + rnd() * 22} ${x + 150} ${686 + rnd() * 10}`; }
  svg.innerHTML = `<defs>
    <linearGradient id="sky" x2="0" y2="1"><stop offset="0"/><stop offset=".78"/></linearGradient>
    <linearGradient id="land">${['#d99a57', '#cfa35a', '#e6bf73', '#a9b25a', '#cdb06c', '#7fae5b', '#8bb26a', '#6da276', '#4c5a86', '#2b2f66'].map((c, i) => `<stop offset="${(i * GAP - L) / full}" stop-color="${c}"/>`).join('')}</linearGradient>
    <linearGradient id="wat" x2="0" y2="1"><stop offset="0"/><stop offset="1"/></linearGradient></defs>
    <rect id="r-sky" width="100%" height="900" fill="url(#sky)"/>
    <g id="r-stars">${f(230, () => `<circle cx="${rnd() * 2400}" cy="${rnd() * 600}" r="${.7 + rnd() ** 3 * 2.6}" fill="#fff" fill-opacity="${.35 + rnd() * .65}"/>`)}</g>
    <circle id="r-sun" r="64"/>
    <g id="r-far"><path d="${far}V900z" id="r-hill"/></g>
    <g id="r-world"><path d="${near}V900z" fill="url(#land)"/>${art.map((a, i) => `<g transform="translate(${i * GAP} 0)">${a()}</g>`).join('')}
      <rect id="r-night" x="${L}" y="0" width="${full}" height="900" fill="#0b0a2a" opacity="0" style="display:none"/></g>
    <rect id="r-water" y="742" width="100%" height="160" fill="url(#wat)"/>
    <g id="r-waves" fill="none" stroke="#fff" stroke-linecap="round">${f(70, i => `<path d="M${(i * 137) % 3000} ${756 + (i * 53) % 130}q24-7 48 0" stroke-width="${2 + (i % 3)}" stroke-opacity=".38"/>`)}</g>
    <g id="r-glow">${lights}</g>
    <g id="r-boat"><path d="M-6-128h7V0h-7z" fill="#5b3418"/><path id="r-sail" d="M4-124Q74-92 60-22H4z" fill="#fff6e2"/><path d="M34-104Q74-84 60-22H42Q56-70 34-104z" fill="#e2c69c"/><path d="M-104-22Q-86 14-40 16H50Q96 14 112-30 84-6 40-6H-40Q-84-6-104-22z" fill="#a9622c"/><path d="M-60 6Q-50 16-40 16H50Q96 14 112-30 100 4 40 4z" fill="#75401a"/><circle cx="-36" cy="-34" r="10" fill="#7a3c1d"/><path d="M-50-2q0-24 14-24t14 24z" fill="#fff"/><path d="M-26-20l-42 44" stroke="#5b3418" stroke-width="4"/></g>`;

  const $ = id => document.getElementById(id);
  const [s1, s2] = svg.querySelectorAll('#sky stop'), [w1, w2] = svg.querySelectorAll('#wat stop');
  const el = Object.fromEntries(['stars', 'sun', 'far', 'hill', 'world', 'waves', 'glow', 'boat', 'night'].map(k => [k, $('r-' + k)]));
  const range = $('river-t'), out = $('river-out'), play = $('river-play'), hero = svg.parentElement;
  let W = 1600, t = 0, goal = 0, going = !D.calm, last = 0, shown = -1;
  const size = () => { W = 900 * svg.clientWidth / Math.max(1, svg.clientHeight); svg.setAttribute('viewBox', `0 0 ${W} 900`); draw(performance.now()); };

  function draw(now) {
    const p = t * 9, i = Math.min(8, Math.floor(p)), k = p - i;
    const top = D.mix(stops[i][2], stops[i + 1][2], k), low = D.mix(stops[i][3], stops[i + 1][3], k);
    s1.setAttribute('stop-color', top); s2.setAttribute('stop-color', low);
    w1.setAttribute('stop-color', D.mix(low, '#1b6f93', .55)); w2.setAttribute('stop-color', D.mix(top, '#0e3f70', .72));
    const night = D.clamp((p - 7.3) / 1.2, 0, 1), cx = W < 900 ? .5 : .62, cam = p * GAP - W * cx;
    el.world.setAttribute('transform', `translate(${-cam} 0)`);
    el.glow.setAttribute('transform', `translate(${-cam} 0)`); el.glow.setAttribute('opacity', night);
    el.far.setAttribute('transform', `translate(${-cam * .35} 0)`); el.hill.setAttribute('fill', D.mix(low, '#54478a', .32));
    el.waves.setAttribute('transform', `translate(${-(cam * 1.12 % 137) - 200 - (D.calm ? 0 : now / 90 % 137)} 0)`);
    el.stars.setAttribute('opacity', night);
    el.stars.setAttribute('transform', `translate(${-t * 160} 0)`);
    el.sun.setAttribute('cx', W * (.86 - .1 * Math.sin(t * 3))); el.sun.setAttribute('cy', 470 - Math.sin(D.clamp(t / .86, 0, 1) * Math.PI) * 320 + (t > .86 ? (t - .86) * 2600 : 0));
    el.sun.setAttribute('fill', D.mix('#fff4c9', '#ff6a4d', D.clamp((p - 5) / 2.5, 0, 1)));
    const bob = D.calm ? 0 : Math.sin(now / 900);
    el.boat.setAttribute('transform', `translate(${W * (W < 900 ? .3 : .3)} ${812 + bob * 4}) rotate(${bob * 1.4}) scale(${W < 900 ? .85 : 1})`);
    hero.style.setProperty('--hero-ink', p > 7.45 ? '#ffffff' : '#25123a');
    const n = Math.round(p);
    if (n !== shown) { shown = n; out.textContent = `${stops[n][0]}. ${stops[n][1]}`; range.setAttribute('aria-valuetext', out.textContent); }
  }
  const setPlay = v => { going = v; play.textContent = v ? 'Pause' : 'Play'; play.setAttribute('aria-label', v ? 'Pause the journey' : 'Play the journey'); };
  setPlay(going);
  play.addEventListener('click', () => { if (goal >= 1) { goal = t = 0; } setPlay(!going); });
  range.addEventListener('input', () => { setPlay(false); goal = range.value / 1000; if (D.calm) { t = goal; draw(0); } });
  D.loop(svg, now => {
    const dt = Math.min(60, now - last); last = now;
    if (going) {
      // Linger at each landmark, glide between them.
      const k = goal * 9 % 1, near = Math.min(k, 1 - k);
      goal = Math.min(1, goal + dt / 62000 * (.35 + near * 3.4));
      range.value = goal * 1000;
      if (goal >= 1) setPlay(false);
    }
    t += (goal - t) * (1 - Math.exp(-dt / 220));
    draw(now);
  });
  new ResizeObserver(size).observe(svg);
  // Used to film the README clip.
  window.riverAt = (v, ms) => { going = false; goal = t = v; draw(ms); };
}
