// Films the README feature cards from the live scenes, and photographs the chapter tiles and films the library.
// Needs Playwright, ffmpeg and a server for docs/ (default http://localhost:8123).
//   node tools/readme/film.mjs [name ...]
import fs from 'node:fs';
import os from 'node:os';
import {createRequire} from 'node:module';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const {chromium} = createRequire(import.meta.url)('playwright');
const OUT = fileURLToPath(new URL('../../docs/media/readme/', import.meta.url)), SITE = process.env.SITE || 'http://localhost:8123/', FPS = 12;

// Every card moves a real scene graphic onto a coloured field, then drives its real controls.
const cards = {
  map: {w: 1640, h: 878, bg: '#0e2a66', ink: '#fff', title: 'Six thousand years on one map', sel: '#map', css: '#map{width:1640px!important;height:638px;border-radius:0}#card .g{inset:240px 0 0}#map text{font-size:22px}', n: 84,
    at: async (p, t) => { await set(p, '#map-y', -3500 + Math.min(1, t * 1.1) * 4800); await say(p, await p.textContent('#map-out')); }},
  engine: {bg: '#b4481f', ink: '#fff', title: 'Run a civilization', sel: '#city', n: 72,
    at: async (p, t, i) => { if (i === 0) { await click(p, '#e-sets [data-v=village]'); await say(p, 'It starts as a village'); } if (i === 16) { await click(p, '#e-sets [data-v=ur]'); await say(p, 'Everything holds. It grows.'); } if (i === 42) { await click(p, '#e-sets [data-v=salt]'); await say(p, 'Then the soil turns to salt'); } }},
  clay: {bg: '#7d4e24', ink: '#fff', title: 'Write on wet clay', sel: '#c-view', n: 60,
    at: async (p, t, i) => { if (i === 0) await click(p, '#c-pick [data-v=head]'); if (i === 30) await click(p, '#c-pick [data-v=barley]'); const u = (i % 30) / 29; await set(p, '#c-t', Math.max(0, Math.min(100, (u - .18) * 160))); await say(p, (i < 30 ? 'Head' : 'Barley') + (u < .5 ? ', as a picture' : ', in cuneiform')); }},
  law: {bg: '#1746a2', ink: '#fff', title: 'Tip Hammurabi’s scales', sel: '#l-svg', n: 60,
    at: async (p, t, i) => { const k = {0: ['noble', 'An eye, from a noble: an eye'], 20: ['common', 'From a commoner: some silver'], 40: ['slave', 'From a slave: half the price']}[i]; if (k) { await click(p, `#l-who [data-v=${k[0]}]`); await say(p, k[1]); } }},
  print: {bg: '#f3a5b1', ink: '#3a0f1d', title: 'Print it, block by block', sel: '#scene-print .stage', n: 78, lead: true, css: '#card .split{display:block}#card .stage>.fine,#card .split>div:last-child{display:none}#card .g>.stage,#card .split,#card .pic,#card .pic svg{height:100%;width:100%;border-radius:0}',
    at: async (p, t, i) => { if (i === 0) { await click(p, '#o-new'); await say(p, 'One carved block per colour'); } if (i === 5) await click(p, '#o-all'); }},
  numbers: {bg: '#3a3090', ink: '#fff', title: 'One number, four worlds', sel: '#m-out', n: 48, fps: 8,
    css: '#m-out{--ink:#fff;--soft:#cfcaff;--line:#ffffff30;color:#fff;padding:0 48px}#m-out>div{grid-template-columns:170px 1fr;padding:11px 0;background:none;margin:0}#m-out>div:first-child,#m-out p,#m-out strong{display:none}#m-out b{font-size:32px}#m-out .val{font-size:58px;height:84px;display:flex;align-items:center;white-space:nowrap}#m-out .rom{font-size:46px}#m-out .bin{font-size:38px}#m-out .val svg{height:70px!important}#m-out .win{color:#f4b52e}',
    at: async (p, t, i) => { const v = [7, 60, 404, 1935, 2026, 3600][Math.floor(i / 8)]; await set(p, '#m-in', v); await say(p, v.toLocaleString('en')); }},
  streams: {w: 1640, h: 878, bg: '#241650', ink: '#fff', title: 'Science and spirit, one river', sel: '#v-svg', css: '#v-svg{height:660px!important;margin-top:20px}', n: 72,
    at: async (p, t, i) => { const k = i < 60 ? Math.floor(i / 5) : 12; if (i % 5 === 0) await set(p, '#v-t', k); if (i === 60) await click(p, '#v-f [data-v=talk]'); await say(p, k < 12 ? await p.textContent('#v-d') + '. ' + await p.textContent('#v-h') : 'And after today?'); }},
  bridge: {bg: '#1b2938', ink: '#fff', title: 'Cross to superintelligence', sel: '#b-svg', n: 72, fps: 12,
    at: async (p, t, i) => { const u = Math.max(0, Math.min(1, (i - 12) / 40)), a = [35, 12, 30, 60]; for (const [j, k] of ['share', 'check', 'pace', 'skill'].entries()) await set(p, '#b-' + k, Math.round(a[j] + (84 - a[j]) * u)); await say(p, await p.textContent('#b-t')); }},
  signal: {bg: '#170f35', ink: '#fff', title: 'Decode the signal', sel: '#g-c', lead: true, css: '#card .g{display:flex;justify-content:center}#g-c{height:100%!important;width:auto!important}', n: 66,
    at: async (p, t, i) => { const w = Math.max(23, Math.round(58 - i * .85)); await set(p, '#g-w', w); await say(p, w === 23 ? '23 bits wide. There it is.' : `${w} bits wide. Noise.`); }},
  // Book 2.
  'g-map': {book: 2, w: 1640, h: 878, bg: '#0f5c56', ink: '#fff', title: 'Three thousand years, one sea', sel: '#map', css: '#map{width:1640px!important;height:638px;border-radius:0}#card .g{inset:240px 0 0}#map text{font-size:22px}', n: 84,
    at: async (p, t) => { await set(p, '#map-y', -2600 + Math.min(1, t * 1.1) * 2560); await say(p, await p.textContent('#map-out')); }},
  'g-salamis': {book: 2, bg: '#123c63', ink: '#fff', title: 'Choose the water', sel: '#sa-c', css: '#sa-c{width:100%!important;height:100%!important;object-fit:cover}', n: 78,
    at: async (p, t, i) => { if (i === 0) { await set(p, '#sa-w', 22); await say(p, 'A narrow strait, half the ships'); } if (i === 5) await click(p, '#sa-go'); if (i > 40 && !(i % 3)) await say(p, await p.textContent('#sa-s')); }},
  'g-trial': {book: 2, bg: '#3a1420', ink: '#fff', title: 'Vote on Socrates', sel: '#tl-c', css: '#tl-c{width:100%!important;height:100%!important;object-fit:cover}', n: 66,
    at: async (p, t, i) => { const k = {0: ['first', 'Guilty, by about sixty'], 24: ['thirty', 'Thirty pebbles would free him'], 44: ['second', 'He asks for free dinners. Death.']}[i]; if (k) { await click(p, `#scene-trial [data-v=${k[0]}]`); await say(p, k[1]); } await p.clock.runFor(60); }},
  'g-earth': {book: 2, bg: '#0f4a48', ink: '#fff', title: 'Measure the Earth', sel: '#ea-svg', css: '#card .g{background:#114a66}', n: 60,
    at: async (p, t, i) => { const a = i < 14 ? 13 : i < 38 ? 13 - (i - 14) / 24 * 5.8 : 7.2; await set(p, '#ea-a', a.toFixed(1)); await say(p, `A shadow of ${a.toFixed(1)}°: ${(Math.round(360 / +a.toFixed(1) * 5) * 1000).toLocaleString('en')} stadia`); }},
  'g-kiln': {book: 2, bg: '#7a2f16', ink: '#fff', title: 'Fire a painted vase', sel: '#ki-svg', css: '#card .g{background:#4d2c1c}', n: 78,
    at: async (p, t, i) => { const half = i % 39, u = Math.min(1, half / 30); if (half === 0) { await click(p, `#scene-kiln [data-v=${i ? 'poseidon' : 'athena'}]`); await click(p, `#scene-kiln [data-v=${i ? 'red' : 'black'}]`); } await set(p, '#ki-t', Math.round(u * 100)); await say(p, await p.textContent('#ki-h')); }},
  'g-gears': {book: 2, bg: '#0a3a35', ink: '#fff', title: 'Turn the bronze sky', sel: '#ge-c', w: 1640, h: 960, css: '#card .g{background:#0a3a35;display:flex;justify-content:center}#ge-c{height:100%!important;width:auto!important;border-radius:0}', n: 60,
    at: async (p, t, i) => { await set(p, '#ge-t', (.3 + t * .55).toFixed(3)); await say(p, 'One handle moves the sun and moon'); }},
  'g-cave': {book: 2, w: 1640, h: 878, bg: '#2b1a5c', ink: '#fff', title: 'Leave Plato’s cave', sel: '#cv-svg', css: '#card .g{inset:200px 0 0}#card .g>svg{object-fit:cover;width:1640px;height:766px}', n: 75,
    at: async (p, t, i) => { const k = Math.min(4, Math.floor(i / 15)); if (i % 15 === 0) { await set(p, '#cv-s', k); await say(p, ['In chains, shadows are the world', 'Turn, and the fire hurts', 'Dragged up the rough slope', 'Daylight, and in the end the sun', 'He goes back. They laugh.'][k]); } }},
  // Book 3.
  'r-vesuvius': {book: 3, w: 1640, h: 1118, q: 86, bg: '#5e1a16', ink: '#fff', title: 'The last day of Pompeii', sel: '#ve', css: '#card .g{inset:200px 0 0}#ve{width:1640px!important;height:918px!important;border-radius:0}', n: 84,
    at: async (p, t, i) => { const h = i < 48 ? .8 + i / 48 * 10.7 : i < 62 ? 11.5 + (i - 48) / 14 * 2 : Math.min(20, 18.3 + (i - 62) / 22 * 1.7); await set(p, '#ve-t', Math.round(h * 10)); await say(p, await p.textContent('#ve-o')); }},
  'r-cannae': {book: 3, q: 58, fps: 10, bg: '#143a5a', ink: '#fff', title: 'The trap at Cannae', sel: '#cn', css: '#cn{width:100%!important;height:100%!important;object-fit:cover}', n: 72,
    at: async (p, t, i) => { await set(p, '#cn-t', Math.round(Math.min(1, t * 1.12) * 100)); await say(p, await p.textContent('#cn-s')); }},
  'r-cipher': {book: 3, bg: '#7a1420', ink: '#fff', title: 'Write like Caesar', sel: '#ci', css: '#card .g{background:#5e1019}', n: 60,
    at: async (p, t, i) => { const k = i < 8 ? 0 : i < 24 ? 3 : i < 42 ? 13 : 21; if ([0, 8, 24, 42].includes(i)) await set(p, '#ci-k', k); await say(p, 'ROME becomes ' + [...'ROME'].map(c => String.fromCharCode((c.charCodeAt(0) - 65 + k) % 26 + 65)).join('')); }},
  'r-arch': {book: 3, bg: '#2f6d8a', ink: '#fff', title: 'Build an arch', sel: '#ar', css: '#card .g{overflow:hidden}#ar{height:610px!important;margin-top:-56px}', n: 66,
    at: async (p, t, i) => { if (i > 3 && i <= 36 && !(i % 3)) await click(p, '#ar-add'); if (i === 40) await click(p, '#ar-fr'); if (i > 46) await set(p, '#ar-l', Math.min(10, i - 46)); await say(p, i < 36 ? 'Wedges on a wooden frame' : i < 40 ? 'The keystone goes in' : i < 47 ? 'Take the frame away. It stands.' : 'Weight presses it tighter'); }},
  'r-above': {book: 3, bg: '#0f3a44', ink: '#fff', title: 'See it from above', sel: '#ab2', css: '#card .g{background:#070a1c}', n: 84,
    at: async (p, t, i) => { const k = Math.min(7, i / 78 * 7), f = Math.floor(k), q = k - f, e = q < .5 ? 2 * q * q : 1 - 2 * (1 - q) ** 2; await set(p, '#ab2-t', Math.round((f + e) * 100)); await say(p, await p.textContent('#ab2-s')); }},
  'r-moon': {book: 3, w: 1640, h: 960, bg: '#1a1147', ink: '#fff', title: 'The first trip to the Moon, AD 165', sel: '#mn', css: '#card .g{inset:200px 0 0}#card .g>svg{object-fit:cover;width:1640px;height:760px}', n: 84,
    at: async (p, t, i) => { await set(p, '#mn-t', Math.round(Math.min(1, t * 1.1) * 500)); await say(p, await p.textContent('#mn-s')); }},
  // Book 4.
  'f-keepers': {book: 4, w: 1640, h: 1080, q: 84, bg: '#6b1220', ink: '#fff', title: 'One city, many keepers', sel: '#kp', css: '#card .g{inset:212px 0 0}#kp{width:1640px!important;height:868px!important;border-radius:0}', n: 84,
    at: async (p, t, i) => { const y = [540, 614, 638, 691, 1009, 1099, 1187, 1229, 1517][Math.min(8, Math.floor(i / 9))]; if (i % 9 === 0 && i < 81) { await set(p, '#kp-r', y); await say(p, await p.textContent('#kp-s')); } }},
  'f-dome': {book: 4, bg: '#4a2d8a', ink: '#fff', title: 'A dome on a square', lead: true, sel: '#dm', css: '#card .g{background:linear-gradient(#cfe1f2,#f7e6cb)}', n: 78,
    at: async (p, t, i) => { const k = Math.min(4, Math.floor(i / 10)); if (i % 10 === 0 && i < 50) { await click(p, `#dm-c [data-v="${k}"]`); await say(p, ['Four piers', 'Four arches', 'Curved triangles fill the corners', 'Forty windows', 'And the dome floats'][k]); } await set(p, '#dm-t', Math.round(40 + t * 78)); }},
  'f-glass': {book: 4, bg: '#1b2a66', ink: '#fff', title: 'Light a rose window', sel: '#gl', css: '#card .g{background:#14182e}', n: 72,
    at: async (p, t, i) => { await set(p, '#gl-t', (8.2 + t * 7.6).toFixed(1)); await say(p, t < .3 ? 'Morning, from the east' : t < .7 ? 'Noon, short and bright' : 'Late, and the colours climb'); }},
  'f-pattern': {book: 4, q: 45, fps: 8, bg: '#0e5a66', ink: '#fff', title: 'Weave a star pattern', sel: '#pt', css: '#pt{width:100%!important;height:100%!important;object-fit:cover}', n: 48,
    at: async (p, t, i) => { const k = {0: ['g12', 'turquoise', 'Twelve sides'], 16: ['g8', 'night', 'Octagons and squares'], 32: ['g46', 'pome', 'Four, six and twelve']}[i]; if (k) { await click(p, `#pt-g [data-v=${k[0]}]`); await click(p, `#pt-c [data-v=${k[1]}]`); await say(p, k[2]); } await set(p, '#pt-a', Math.round(54 + 20 * Math.sin((i % 16) / 15 * Math.PI))); }},
  'f-cosmos': {book: 4, bg: '#1b2050', ink: '#fff', title: 'Travel with Dante', sel: '#dc', css: '#card .g{background:#0b0d2c}', n: 84,
    at: async (p, t, i) => { const k = {0: 0, 10: 2, 20: 5, 30: 6, 40: 8, 50: 9, 62: 11, 72: 13}[i]; if (k !== undefined) { for (let n = 0; n < 15 && (await p.textContent('#dc-w')).split(' ')[0] !== String(k + 1); n++) await click(p, '#dc-n'); await say(p, await p.textContent('#dc-s')); } }},
  'f-voyages': {book: 4, w: 1640, h: 1230, q: 84, bg: '#1d4a60', ink: '#fff', title: 'Sail with the Vikings', sel: '#vy', css: '#card .g{inset:212px 0 0}#vy{width:1640px!important;height:1018px!important;border-radius:0}', n: 96,
    at: async (p, t, i) => { if (i === 0) { await click(p, '#vy-c [data-v=west]'); await say(p, 'West to America, about the year 1000'); } if (i === 48) { await click(p, '#vy-c [data-v=greek]'); await say(p, 'East to Constantinople, by river'); } await p.clock.runFor(95); }},
  // Book 5.
  'n-bonfire': {book: 5, w: 1640, h: 1250, q: 80, bg: '#7a1f18', ink: '#fff', title: 'What would you burn?', sel: '#bo', css: '#card .g{inset:200px 0 0}#bo{width:1640px!important;height:1050px!important;border-radius:0}', n: 92,
    at: async (p, t, i) => { if (i === 0) { await p.evaluate(() => document.querySelector('#bo').setAttribute('preserveAspectRatio', 'xMidYMin slice')); await say(p, 'Carnival, 1497. Hand over your vanities.'); } if (i > 1 && i < 22 && !(i % 2)) await click(p, `#bo-c [data-i="${i / 2 - 1}"]`); if ([24, 48, 56, 68, 76].includes(i)) { await click(p, '#bo-go'); await say(p, await p.textContent('#bo-s')); } }},
  'n-moon': {book: 5, w: 1640, h: 1200, q: 80, bg: '#6a1f5c', ink: '#fff', title: 'Where lost things go', sel: '#mo', css: '#card .g{inset:200px 0 0}#mo{width:1640px!important;height:1000px!important;border-radius:0}', n: 96,
    at: async (p, t, i) => { if (i === 0) await p.evaluate(() => document.querySelector('#mo').setAttribute('preserveAspectRatio', 'xMidYMax slice')); if (i === 3) await click(p, '#mo-go'); if (i > 3 && i < 58) await p.clock.runFor(16); const h = {62: 3, 70: 1, 78: 6, 86: 7}[i]; if (h !== undefined) await p.evaluate(h => document.querySelector(`#mo [data-h="${h}"]`).dispatchEvent(new MouseEvent('click', {bubbles: true})), h); await say(p, i < 3 ? 'Orlando has lost his mind' : i < 58 ? 'A chariot goes to fetch it' : i < 62 ? 'Everything lost on Earth is here' : await p.textContent('#mo-s')); }},
  'n-cupola': {book: 5, bg: '#a63c1e', ink: '#fff', title: 'A dome without a frame', sel: '#cu', lead: true, css: '#card .g{background:#8fc3e0}#cu{width:100%!important;height:100%!important;object-fit:cover;object-position:50% 4%}', n: 80,
    at: async (p, t, i) => { if (i === 0) { await click(p, '#cu-c [data-v=herring]'); await click(p, '#cu-a'); await say(p, 'Upright bricks lock each ring'); } if (i > 64) await say(p, 'Closed. No wood below it.'); await p.clock.runFor(110); }},
  'n-glazes': {book: 5, q: 93, fps: 8, bg: '#7a1d1a', ink: '#fff', title: 'Thirty skins of light', sel: '#gl', lead: true, css: '#gl{width:100%!important;height:100%!important;object-fit:cover}', n: 44,
    at: async (p, t, i) => { const n = Math.round(Math.min(1, i / 32) * 30); await set(p, '#gl-n', n); await say(p, n ? `${n} thin layer${n > 1 ? 's' : ''} of colour` : 'Light and shadow, no colour yet'); }},
  'n-stone': {book: 5, q: 90, bg: '#2e3440', ink: '#fff', title: 'The figure in the block', sel: '#st', lead: true, css: '#card .g{background:#d8dad8;display:flex;justify-content:center;align-items:flex-start}#st{height:112%!important;width:auto!important;border-radius:0}', n: 78,
    at: async (p, t, i) => { const m = i >= 40, u = m ? (i - 40) / 34 : i / 36; if (i === 0 || i === 40) await click(p, `#st-c [data-v=${m ? 'marble' : 'water'}]`); await set(p, '#st-r', (Math.min(1, u) * (m ? 78 : 60)).toFixed(1)); await say(p, m ? 'Marble, cut from the front' : 'Like a body in a sinking bath'); }},
  'n-perseus': {book: 5, bg: '#4a2a1c', ink: '#fff', title: 'Cast the Perseus', sel: '#pe', lead: true, css: '#card .g{background:#2e1c18}', n: 86,
    at: async (p, t, i) => { const w = ['A figure of clay', 'A skin of wax', 'Pipes of wax', 'A coat of clay', 'The wax melts out', 'Down into the pit']; if (i < 36 && i % 6 === 0) { await click(p, `#pe-c [data-j="${i / 6}"]`); await say(p, w[i / 6]); } if (i === 38) { await click(p, '#pe-c button'); for (let h = 0; h < 4; h++) { await p.clock.runFor(1300); await click(p, `#pe-c button:nth-child(${h === 2 ? 2 : 1})`); await p.clock.runFor(1300); await click(p, '#pe-c button'); } await say(p, 'And the bronze runs in'); } if (i > 38 && i < 70) await p.clock.runFor(50); if (i === 72) { await click(p, '#pe-c button'); await say(p, 'Break the mould. He is whole.'); } }},
  // Book 6.
  'm-viral': {book: 6, w: 1640, h: 1250, q: 82, bg: '#7a1c14', ink: '#fff', title: 'An argument goes round Europe', sel: '#vi', css: '#card .g{inset:200px 0 0}#vi{width:1640px!important;height:1050px!important;border-radius:0}', n: 90,
    at: async (p, t, i) => { if (i === 0) await p.evaluate(() => document.querySelector('#vi').setAttribute('preserveAspectRatio', 'xMidYMin slice')); if (i === 4) await click(p, '#vi-go'); await say(p, i < 4 ? 'Eight pages, in German' : i < 70 ? 'Every printer copies it, because it sells' : 'No postal service carried it'); }},
  'm-epicycle': {book: 6, w: 1640, h: 1060, q: 84, bg: '#1d2a5c', ink: '#fff', title: 'Why does Mars turn back?', sel: '#ep', css: '#card .g{inset:200px 0 0;background:#0a1230}#ep{width:1640px!important;height:auto!important;border-radius:0}', n: 96,
    at: async (p, t, i) => { if (i === 0) for (const k of ['#ep-l', '#ep-o']) await p.evaluate(k => { const b = document.querySelector(k); if (b.getAttribute('aria-pressed') === 'false') b.click(); }, k); const e = await p.evaluate(() => +document.querySelector('#ep-t').max); await set(p, '#ep-t', Math.round(e * Math.min(1, .02 + t * 1.04))); await say(p, 'Two pictures of the heavens, and one sky'); }},
  'm-mirror': {book: 6, q: 90, bg: '#6b4a1e', ink: '#fff', title: 'The room in the mirror', sel: '#mi', lead: true, css: '#card .g{background:#8a7a5e}#mi{width:100%!important;height:100%!important;object-fit:cover}', n: 70,
    at: async (p, t, i) => { if (i === 0) await set(p, '#mi-b', 10); if (i < 26) { await set(p, '#mi-b', Math.round(10 + i * 2.6)); await say(p, 'Bend the glass, and the room comes in'); } else { await set(p, '#mi-x', Math.round(48 * Math.sin((i - 26) / 43 * 6.283))); await say(p, 'Two more people stand in the door'); } }},
  'm-skull': {book: 6, q: 88, bg: '#1f5a44', ink: '#fff', title: 'What lies on the floor?', sel: '#sk', css: '#card .g{background:#c4baa6}#sk{width:100%!important;height:100%!important;object-fit:cover}', n: 72,
    at: async (p, t, i) => { const u = i < 12 ? 0 : i < 46 ? (i - 12) / 34 : i < 60 ? 1 : 1 - (i - 60) / 11, e = u * u * (3 - 2 * u); await set(p, '#sk-e', (e * 100).toFixed(1)); await say(p, e < .5 ? 'From in front, a smear' : 'From the edge, a skull'); }},
  'm-siege': {book: 6, q: 84, bg: '#8a2f1f', ink: '#fff', title: 'Fifty-three days', sel: '#si', css: '#si{width:100%!important;height:100%!important}', n: 96,
    at: async (p, t, i) => { const a = {2: 'guns', 22: 'ships', 42: 'guns', 60: 'guns', 78: 'storm'}[i]; if (i === 0) { await p.evaluate(() => document.querySelector('#si').setAttribute('preserveAspectRatio', 'xMidYMin slice')); await say(p, 'Constantinople, April 1453'); } if (a) { if (i === 78) await p.evaluate(() => 0); await click(p, `#si-c [data-act=${a}]`); await say(p, {guns: 'Orban’s guns against the old wall', ships: 'Ships are hauled over a hill', storm: 'The last attack, before dawn'}[a]); } await p.clock.runFor(45); }},
  'm-mosaic': {book: 6, q: 90, fps: 8, bg: '#2f3a5a', ink: '#fff', title: 'Europe changes its mind', sel: '#mz', lead: true, css: '#card .g{background:#2a5d7c}#mz{width:100%!important;height:100%!important}', n: 60,
    at: async (p, t, i) => { const y = Math.round(1517 + Math.min(1, t * 1.08) * 47); await set(p, '#mz-y', y); await say(p, 'Red is Catholic, blue Lutheran'); }},
  // Book 7.
  'a-giants': {book: 7, w: 1640, h: 1250, q: 74, bg: '#8a3a1c', ink: '#fff', title: 'Mills, or giants?', sel: '#gi', css: '#card .g{inset:200px 0 0}#gi{width:1640px!important;height:1050px!important;border-radius:0}', n: 84,
    at: async (p, t, i) => { if (i === 0) await p.evaluate(() => document.querySelector('#gi').setAttribute('preserveAspectRatio', 'xMidYMax slice')); const u = i < 14 ? 0 : i < 48 ? (i - 14) / 34 : i < 70 ? 1 : 1 - (i - 70) / 13, e = u * u * (3 - 2 * u); await set(p, '#gi-k', Math.round(e * 100)); await say(p, e < .5 ? 'Through Sancho’s eyes' : 'Through Don Quixote’s'); }},
  'a-strokes': {book: 7, q: 88, bg: '#4a1c26', ink: '#fff', title: 'It is only paint', lead: true, sel: '#sk', css: '#card .g{background:#6a2a30}#sk{width:100%!important;height:100%!important;object-fit:cover}', n: 66,
    at: async (p, t, i) => { if (i === 0) { await p.evaluate(() => document.querySelector('#sk').dispatchEvent(new Event('x'))); await p.clock.runFor(400); } const u = Math.max(0, Math.min(1, (i - 8) / 50)), e = u * u * (3 - 2 * u); await set(p, '#sk-d', Math.round(e * 100)); await say(p, e < .2 ? 'Smears of grey and pink' : e < .6 ? 'Walk backwards' : 'There she is'); }},
  'a-watch': {book: 7, q: 86, bg: '#2f3f3c', ink: '#fff', title: 'The lost edges', lead: true, sel: '#wa', css: '#card .g{background:#3f5450}#wa{width:100%!important;height:100%!important}', n: 66,
    at: async (p, t, i) => { const a = Math.max(0, Math.min(1, (i - 4) / 26)), b = Math.max(0, Math.min(1, (i - 32) / 28)); await set(p, '#wa-v', Math.round(a * 100)); await set(p, '#wa-k', Math.round(b * 100)); await say(p, i < 32 ? 'Clean the varnish. It was day.' : 'Put back what was cut in 1715'); }},
  'a-vasa': {book: 7, q: 84, bg: '#143a66', ink: '#fff', title: 'Will she stand up?', sel: '#vs', css: '#card .g{background:#bfdde4}#vs{width:100%!important;height:100%!important}', n: 96,
    at: async (p, t, i) => { if (i === 0) { await p.evaluate(() => document.querySelector('#vs').setAttribute('preserveAspectRatio', 'xMidYMin slice')); await say(p, 'Stockholm, 10 August 1628'); } if (i === 6) await click(p, '#vs-go'); if (i > 6) await p.clock.runFor(45); if (i === 44) await say(p, 'A gust, and the ports go under'); if (i === 74) await say(p, 'She had sailed 1,300 metres'); }},
  'a-march': {book: 7, q: 82, bg: '#2b2233', ink: '#fff', title: 'The hungry armies', sel: '#mr', css: '#mr{width:100%!important;height:100%!important}', n: 84,
    at: async (p, t, i) => { if (i === 0) await p.evaluate(() => document.querySelector('#mr').setAttribute('preserveAspectRatio', 'xMidYMin slice')); await set(p, '#mr-y', (1618 + Math.min(1, t * 1.06) * 30.9).toFixed(2)); await say(p, t < .5 ? 'Fields darken where they feed' : 'The village under the ring'); }},
  'a-ellipse': {book: 7, w: 1640, h: 1200, q: 86, bg: '#1c2456', ink: '#fff', title: 'Eight minutes of arc', sel: '#el', css: '#card .g{inset:200px 0 0;background:#141a38}#el{width:1640px!important;height:1000px!important;border-radius:0}', n: 90,
    at: async (p, t, i) => { const u = Math.min(1, i / 40), e = u * u * (3 - 2 * u); if (i === 0) { await click(p, '#scene-ellipse [data-v=circle]'); } if (i < 42) { await set(p, '#el-c', (30 + 63.5 * e).toFixed(1)); await set(p, '#el-a', Math.round(60 + 89 * e)); await say(p, e < 1 ? 'Fit a circle to the path of Mars' : 'The best circle still misses, by a hair'); } if (i === 54) { await click(p, '#scene-ellipse [data-v=oval]'); await click(p, '#el-g'); await say(p, 'Kepler tries an ellipse'); } }},
  // Book 8.
  'l-cannon': {book: 8, w: 1640, h: 1250, q: 97, bg: '#23357f', ink: '#fff', title: 'Throw a stone round the world', sel: '#kn', css: '#card .g{inset:200px 0 0;background:#0a1030}#kn{width:1140px!important;height:1050px!important;margin:0 auto}', n: 84,
    at: async (p, t, i) => { if (i === 0) { await set(p, '#kn-v', 3.4); await say(p, '3.4 kilometres a second'); } if (i === 3) await click(p, '#kn-f'); if (i === 20) { await set(p, '#kn-v', 6); await click(p, '#kn-f'); await say(p, '6 kilometres a second'); } if (i === 40) { await set(p, '#kn-v', 7.5); await click(p, '#kn-f'); await say(p, '7.5, and it never lands'); } }},
  'l-ceiling': {book: 8, q: 84, bg: '#8a4a1c', ink: '#fff', title: 'A dome that is not there', lead: true, sel: '#ce', css: '#card .g{background:#e8d8a4}#ce{width:100%!important;height:100%!important;object-fit:cover}', n: 66,
    at: async (p, t, i) => { const u = Math.max(0, Math.min(1, (i - 6) / 44)), e = u * u * (3 - 2 * u); await set(p, '#ce-x', Math.round(90 * (1 - e))); await set(p, '#ce-y', Math.round(-90 * (1 - e))); await say(p, e < .97 ? 'Walk across the floor' : 'Stand here. It is flat canvas.'); }},
  'l-camera': {book: 8, q: 84, bg: '#143f52', ink: '#fff', title: 'Inside a dark room', sel: '#ca', css: '#card .g{background:#1a1420}#ca{width:100%!important;height:100%!important;object-fit:cover;object-position:50% 100%}', n: 60,
    at: async (p, t, i) => { if (i === 0) { await click(p, '#scene-camera [data-v=lens]'); await set(p, '#ca-a', 11); } const u = Math.min(1, i / 44), e = u * u * (3 - 2 * u); await set(p, '#ca-z', Math.round(6 + 56 * e)); await say(p, e < .9 ? 'Move the screen' : 'A street in Delft, upside down'); }},
  'l-winter8': {book: 8, q: 84, bg: '#1d3a5c', ink: '#fff', title: 'The army that melted', sel: '#wt', css: '#wt{width:100%!important;height:100%!important}', n: 72,
    at: async (p, t, i) => { if (i === 0) await p.evaluate(() => document.querySelector('#wt').setAttribute('preserveAspectRatio', 'xMidYMid slice')); const k = Math.min(10, Math.floor(i / 6)); if (i % 6 === 0) await set(p, '#wt-t', k); await p.clock.runFor(120); await say(p, t < .4 ? '40,000 men leave Saxony' : t < .75 ? 'The coldest winter for centuries' : 'Poltava, 1709'); }},
  'l-lens': {book: 8, q: 84, bg: '#1f5a4a', ink: '#fff', title: 'A drop of rain, 1676', lead: true, sel: '#le', css: '#card .g{background:#0f3a3a}#le{width:100%!important;height:100%!important;object-fit:cover}', n: 72,
    at: async (p, t, i) => { const u = Math.min(1, i / 26), e = u * u * (3 - 2 * u); if (i < 28) await set(p, '#le-f', Math.round(10 + 52 * e)); await p.clock.runFor(60); await say(p, e < 1 ? 'Turn the screw' : 'It is full of life'); }},
  'l-halley': {book: 8, w: 1640, h: 1200, q: 97, bg: '#171a3c', ink: '#fff', title: 'The comet that keeps its word', sel: '#hl', css: '#card .g{inset:200px 0 0;background:#0a1030}#hl{width:1188px!important;height:1000px!important;margin:0 auto}', n: 84,
    at: async (p, t, i) => { for (const [f, k, s] of [[2, 0, '1531'], [14, 3, '1531 and 1607'], [26, 7, '1531, 1607 and 1682 are one']]) if (i === f) { await click(p, `#scene-halley [data-hl="${k}"]`); await say(p, s); } if (i === 40) { await click(p, '#scene-halley [data-y="1758"]'); await say(p, 'It will be back in 1758, says Halley'); } if (i > 40) await p.clock.runFor(18); }},
  // Book 9.
  'v-jar': {book: 9, w: 1640, h: 1140, q: 86, bg: '#2b3f7a', ink: '#fff', title: 'Who will jump first?', sel: '#sj', css: '#card .g{inset:200px 0 0;background:#cdd2e2}', n: 72,
    at: async (p, t, i) => { if (i === 0) { await click(p, '#scene-jar [data-sj][data-v=all]'); await say(p, 'Turn the crank, and fill the jar'); } if (i < 40 && i % 8 === 0) await click(p, '#sj-c'); if (i < 40) await p.clock.runFor(90); if (i === 44) await say(p, '180 guards hold hands, in 1746'); if (i === 54) { await click(p, '#sj-z'); await say(p, 'All of them, at the same moment'); } }},
  'v-kite': {book: 9, q: 84, bg: '#4a4f6e', ink: '#fff', title: 'Protect the tower', sel: '#sk', css: '#sk{width:100%!important;height:100%!important}', n: 84,
    at: async (p, t, i) => { if (i === 0) { await p.evaluate(() => document.querySelector('#sk').setAttribute('preserveAspectRatio', 'xMidYMid slice')); await click(p, '#sk-go'); await say(p, 'A church without a rod'); } if (i === 42) { await p.clock.runFor(2000); await click(p, '#scene-kite [data-sk][data-v=tower]'); await click(p, '#sk-g'); await set(p, '#sk-l', 110); await click(p, '#sk-go'); await say(p, 'A rod, and a wire into the ground'); } await p.clock.runFor(150); }},
  'v-duck': {book: 9, q: 84, bg: '#6e2f2f', ink: '#fff', title: 'Is it digesting?', sel: '#ad', css: '#ad{width:100%!important;height:100%!important}', n: 78,
    at: async (p, t, i) => { if (i === 0) { await p.evaluate(() => document.querySelector('#ad').setAttribute('preserveAspectRatio', 'xMidYMid slice')); await say(p, 'It eats, and then it does the rest'); } if (i === 0 || i === 30) await click(p, '#ad-c'); if (i === 58) { await click(p, '#ad-o'); await say(p, 'Two boxes, and no pipe between'); } await p.clock.runFor(40); }},
  'v-quake': {book: 9, q: 84, bg: '#7a3a1a', ink: '#fff', title: 'Rebuild Lisbon to stand', sel: '#lq', css: '#lq{width:100%!important;height:100%!important}', n: 78,
    at: async (p, t, i) => { if (i === 0) { await p.evaluate(() => document.querySelector('#lq').setAttribute('preserveAspectRatio', 'xMidYMid slice')); await set(p, '#lq-m', 8); await say(p, 'The old street'); } if (i === 5) await click(p, '#lq-g'); if (i === 40) { await p.clock.runFor(900); await click(p, '#scene-quake [data-lq][data-v=new]'); await say(p, 'A wooden cage in every wall'); } if (i === 46) await click(p, '#lq-g'); await p.clock.runFor(45); }},
  'v-scroll': {book: 9, q: 84, bg: '#54431c', ink: '#fff', title: 'Read a closed book', lead: true, sel: '#hs', css: '#hs{width:100%!important;height:100%!important}', n: 72,
    at: async (p, t, i) => { if (i === 0) { await p.evaluate(() => document.querySelector('#hs').setAttribute('preserveAspectRatio', 'xMidYMid slice')); await click(p, '#scene-scroll [data-hs][data-v=ray]'); await say(p, 'Go through the layers'); } if (i < 34) await p.evaluate(v => { const e = document.querySelector('#hs-l'); e.value = v; e.dispatchEvent(new Event('input', {bubbles: true})); }, Math.round(i * 1.9)); if (i === 36) { await click(p, '#hs-t'); await say(p, 'A machine learns to see the ink'); } await p.clock.runFor(60); }},
  'v-micromegas': {book: 9, w: 1640, h: 1280, q: 90, bg: '#1c2440', ink: '#fff', title: 'Look at us from Sirius', sel: '#om', css: '#card .g{inset:200px 0 0}', n: 84,
    at: async (p, t, i) => { const u = Math.min(1, i / 22), e = u * u * (3 - 2 * u); if (i < 24) { await set(p, '#om-f', Math.round(8 + 60 * e)); await say(p, 'Turn the diamond'); } if (i === 26) await click(p, '#om-h'); if (i === 30) { await click(p, '#om-moon'); await say(p, 'How far is your Moon? They agree.'); } if (i === 50) { await click(p, '#om-soul'); await say(p, 'What is your soul? They shout.'); } await p.clock.runFor(40); }},
  // Book 10.
  'w-farewell': {book: 10, w: 1640, h: 1200, q: 88, bg: '#20434a', ink: '#fff', title: 'Send the players home', sel: '#fw', css: '#card .g{inset:200px 0 0}', n: 84,
    at: async (p, t, i) => { if (i === 0) await say(p, 'Haydn, 1772. Twelve candles are burning'); if (i > 5 && i <= 71 && i % 6 === 5) await click(p, '#fw-go'); if (i === 35) await say(p, 'Each one plays, blows it out, and goes'); if (i === 72) { await click(p, '#fw-go'); await say(p, 'The prince has understood'); } await p.clock.runFor(60); }},
  'w-turk': {book: 10, q: 84, bg: '#22406f', ink: '#fff', title: 'Look for the player', sel: '#tu', css: '#tu{width:100%!important;height:100%!important}', n: 78,
    at: async (p, t, i) => { if (i === 0) { await p.evaluate(() => document.querySelector('#tu').setAttribute('preserveAspectRatio', 'xMidYMid slice')); await click(p, '#tu-go'); await say(p, 'It moves its own knight, in 1770'); } if (i === 26) { await click(p, '#scene-turk [data-tub="0"]'); await say(p, 'Behind this door: only wheels'); } if (i === 40) { await click(p, '#scene-turk [data-tub="1"]'); await say(p, 'Behind this one: nothing'); } if (i === 54) { await click(p, '#tu-x'); await say(p, 'He sits where you are not looking'); } if (i === 66) await click(p, '#scene-turk [data-tub="0"]'); await p.clock.runFor(70); }},
  'w-boulder': {book: 10, q: 84, bg: '#3a4a63', ink: '#fff', title: 'Move the Thunder Stone', sel: '#bo', css: '#bo{width:100%!important;height:100%!important}', n: 78,
    at: async (p, t, i) => { if (i === 0) { await p.evaluate(() => document.querySelector('#bo').setAttribute('preserveAspectRatio', 'xMinYMid slice')); await set(p, '#bo-m', 400); await say(p, 'On logs? They are crushed'); } if (i === 6) await click(p, '#bo-go'); if (i === 30) { await click(p, '#scene-boulder [data-boh][data-v=balls]'); await click(p, '#scene-boulder [data-bow][data-v=win]'); await say(p, 'Bronze balls, and hard frost'); } if (i === 36) await click(p, '#bo-go'); await p.clock.runFor(55); }},
  'w-leaf': {book: 10, q: 86, bg: '#33553a', ink: '#fff', title: 'All is leaf', lead: true, sel: '#lf', css: '#lf{width:100%!important;height:100%!important}', n: 84,
    at: async (p, t, i) => { if (i === 0) { await p.evaluate(() => document.querySelector('#lf').setAttribute('preserveAspectRatio', 'xMidYMid slice')); await say(p, 'Follow one leaf from seed to fruit'); } const v = Math.min(100, Math.max(0, (i - 3) * 1.32)); await p.evaluate(x => { const e = document.querySelector('#lf-t'); e.step = 'any'; e.value = x; e.dispatchEvent(new Event('input', {bubbles: true})); }, v); await p.clock.runFor(20); }},
  'w-balloon': {book: 10, q: 84, bg: '#3f6d9c', ink: '#fff', title: 'Fly over Paris', sel: '#ba', css: '#ba{width:100%!important;height:100%!important}', n: 84,
    at: async (p, t, i) => { if (i === 0) { await p.evaluate(() => { document.querySelector('#ba').setAttribute('preserveAspectRatio', 'xMinYMid slice'); document.querySelector('#scene-balloon').scrollIntoView(); }); await say(p, 'Straw on the fire, and up'); } if (i < 40 ? i % 5 === 1 : i % 9 === 1) await click(p, '#ba-f'); if (i % 14 === 13) await click(p, '#ba-w'); if (i === 44) await say(p, 'A wet sponge for the sparks'); await p.clock.runFor(170); }},
  'w-glasses': {book: 10, w: 1640, h: 1190, q: 88, bg: '#1a2240', ink: '#fff', title: 'Take off the spectacles', sel: '#gl', css: '#card .g{inset:200px 0 0}', n: 84,
    at: async (p, t, i) => { const off = async (k, s) => { await click(p, `#scene-glasses [data-gll=${k}]`); await say(p, s); }; if (i === 0) await say(p, 'A ball, a pot, a cat, and Professor Kant'); if (i === 26) await off('cause', 'Without cause, things only happen'); if (i === 42) await off('time', 'Without time, everything is at once'); if (i === 56) await off('space', 'Without space, there is no where'); await p.clock.runFor(i < 26 ? 210 : 95); }},
  // Book 11.
  'p-minard': {book: 11, w: 1640, h: 1200, q: 86, bg: '#47566f', ink: '#fff', title: 'To Moscow, and back', sel: '#mi', css: '#card .g{inset:200px 0 0}', n: 90,
    at: async (p, t, i) => { if (i === 0) await say(p, '422,000 men cross the river, in June'); if (i === 22) await say(p, 'It is hot, and there has been no real battle'); if (i === 38) await say(p, 'Moscow, with 100,000'); if (i === 58) await say(p, 'Now the cold is written underneath'); if (i === 80) await say(p, 'Ten thousand come home'); await p.evaluate(x => { const e = document.querySelector('#mi-t'); e.step = 'any'; e.value = x; e.dispatchEvent(new Event('input', {bubbles: true})); }, Math.min(240, i * 2.8)); await p.clock.runFor(20); }},
  'p-signal': {book: 11, q: 84, bg: '#23406b', ink: '#fff', title: 'Send Nelson’s signal', sel: '#sg', css: '#sg{width:100%!important;height:100%!important}', n: 84,
    at: async (p, t, i) => { if (i === 0) await p.evaluate(() => document.querySelector('#sg').setAttribute('preserveAspectRatio', 'xMaxYMid slice')); if (i % 6 === 0 && i < 72) { await click(p, '#sg-go'); await say(p, ['One hoist for a whole word', 'Expects was in the book', '863 is that', 'It is a quarter to twelve', 'Twenty-seven ships are reading', 'Will', 'Do', 'His', 'Duty is not in the book', 'So it must be spelled', 'T', 'And three cheers'][i / 6]); } await p.clock.runFor(30); }},
  'p-telegraph': {book: 11, q: 84, bg: '#7a5a2a', ink: '#fff', title: 'Send a word by tower', sel: '#te', css: '#te{width:100%!important;height:100%!important}', n: 84,
    at: async (p, t, i) => { if (i === 0) { await p.evaluate(() => { document.querySelector('#te').setAttribute('preserveAspectRatio', 'xMidYMid slice'); document.querySelector('#te-i').value = 'PEACE'; }); await click(p, '#te-go'); await say(p, 'Each man copies the next tower'); } if (i === 40) await say(p, 'The rider is still at the first hill'); await p.clock.runFor(10); }},
  'p-tambora': {book: 11, q: 84, bg: '#4a3a4a', ink: '#fff', title: 'Turn a volcano into a story', sel: '#tb', css: '#card h2{font-size:54px!important}#tb{width:100%!important;height:100%!important}', n: 84,
    at: async (p, t, i) => { if (i === 0) { await p.evaluate(() => document.querySelector('#tb').setAttribute('preserveAspectRatio', 'xMidYMid slice')); await click(p, '#tb-go'); await say(p, 'April 1815, east of Java'); } if (i === 36) await say(p, 'The haze goes round the world'); if (i === 66) await say(p, 'A girl by the lake starts to write'); await p.clock.runFor(5); }},
  'p-clouds': {book: 11, q: 80, bg: '#3f6f8f', ink: '#fff', title: 'Name that cloud', sel: '#cl', css: '#cl{width:100%!important;height:100%!important;object-fit:cover}', n: 72, fps: 8,
    at: async (p, t, i) => { const k = [['cirrus', 52, 10, 90], ['cumulus', 60, 78, 25], ['stratus', 62, 18, 12], ['nimbus', 95, 90, 10]][Math.floor(i / 18)]; if (i % 18 === 0) { await set(p, '#cl-w', k[1]); await set(p, '#cl-l', k[2]); await set(p, '#cl-h', k[3]); await say(p, 'What do you call this one?'); } if (i % 18 === 7) { await click(p, `#scene-clouds [data-cln=${k[0]}]`); await say(p, {cirrus: 'A curl of hair', cumulus: 'A heap', stratus: 'A layer', nimbus: 'Rain'}[k[0]]); } await p.clock.runFor(120); }},
  'p-heliotrope': {book: 11, w: 1640, h: 1190, q: 88, bg: '#141a30', ink: '#fff', title: 'Signal to the Moon', sel: '#he', css: '#card .g{inset:200px 0 0}', n: 78,
    at: async (p, t, i) => { if (i === 0) { await set(p, '#he-a', 60); await say(p, 'Gauss, 1822: how many mirrors does it take?'); } if (i > 4 && i < 36) await set(p, '#he-n', Math.min(50, (i - 4) * 1.7)); if (i === 38) { await click(p, '#he-go'); await say(p, 'Uncovered, and they shine past it'); } if (i > 50 && i < 66) await set(p, '#he-a', Math.max(0, 60 - (i - 50) * 5)); if (i === 60) await say(p, 'There. A new star on the edge of the night'); await p.clock.runFor(30); }},
  // Book 12.
  't-boom': {book: 12, w: 1640, h: 1250, q: 64, fps: 10, bg: '#1b4a6b', ink: '#fff', title: 'Send Krakatoa round the world', sel: '#bo2', css: '#card .g{inset:200px 0 0}', n: 70,
    at: async (p, t, i) => { await set(p, '#bo2-t', (Math.min(1, t * 1.04) * 122).toFixed(1)); await say(p, i < 5 ? '27 August 1883, two minutes past ten' : i < 14 ? 'Heard as gunfire, three thousand miles away' : i < 28 ? 'Then only the barometers notice' : 'And it comes back, and goes round again'); }},
  't-trial': {book: 12, q: 84, bg: '#6b2f1a', ink: '#fff', title: 'Run the Rainhill trials', sel: '#tr', css: '#tr{width:100%!important;height:100%!important}', n: 84,
    at: async (p, t, i) => { if (i === 0) await p.evaluate(() => document.querySelector('#tr').setAttribute('preserveAspectRatio', 'xMidYMid slice')); const k = {0: ['novelty', 'Novelty, the favourite of the crowd'], 28: ['cyclo', 'Cycloped, with a horse inside'], 54: ['rocket', 'And Rocket']}[i]; if (k) { await click(p, `#scene-trial [data-v=${k[0]}]`); await say(p, k[1]); await click(p, '#tr-go'); } await p.clock.runFor(30); }},
  't-moth': {book: 12, q: 84, bg: '#2f4a33', ink: '#fff', title: 'Be the bird', sel: '#mo', css: '#mo{width:100%!important;height:100%!important;object-fit:cover}', n: 80, fps: 8,
    at: async (p, t, i) => { if (i === 0) { await click(p, '#scene-moth [data-v=soot]'); await say(p, 'A tree near Manchester, black with soot'); } if (i % 10 === 5 && i < 76) await click(p, '#mo-b'); if (i === 16) await say(p, 'The robin eats what it can see'); if (i === 40) await say(p, 'The rest have children'); if (i === 64) await say(p, 'A few years, and most are dark'); await p.clock.runFor(200); }},
  't-wheel': {book: 12, q: 86, bg: '#4a2a3a', ink: '#fff', title: 'Make the horse run', sel: '#wh', css: '#wh{width:100%!important;height:100%!important}', n: 72,
    at: async (p, t, i) => { if (i === 0) await p.evaluate(() => document.querySelector('#wh').setAttribute('preserveAspectRatio', 'xMidYMid slice')); if (i < 40 && !(i % 4)) await set(p, '#wh-v', Math.round(1 + i / 40 * 11)); await say(p, i < 18 ? 'Twelve pictures, one after another' : i < 42 ? 'Faster' : 'And she runs'); }},
  't-dots': {book: 12, q: 55, fps: 8, bg: '#2f5a7a', ink: '#fff', title: 'Step back from the dots', lead: true, sel: '#ds', css: '#ds{width:100%!important;height:100%!important;object-fit:cover}', n: 30,
    at: async (p, t, i) => { const u = Math.min(1, i / 24), e = u * u * (3 - 2 * u); await set(p, '#ds-d', Math.round(e * 100)); await say(p, e < .35 ? 'Points of pure colour' : e < .8 ? 'Walk back' : 'A Sunday by the river'); }},
  't-rocket': {book: 12, w: 1640, h: 1190, q: 86, bg: '#1a1f45', ink: '#fff', title: 'Leave the Earth, by arithmetic', sel: '#rk', css: '#card .g{inset:200px 0 0}', n: 90,
    at: async (p, t, i) => { if (i === 0) { await click(p, '#scene-rocket [data-v=pow]'); await say(p, 'Black powder, one stage. It falls back.'); await click(p, '#rk-go'); } if (i === 34) { await click(p, '#scene-rocket [data-v=hyd]'); await set(p, '#rk-m', 88); await click(p, '#scene-rocket [data-v="3"]'); await click(p, '#rk-go'); await say(p, 'Hydrogen, oxygen and three stages'); } if (i === 66) await say(p, 'Worked out by a schoolteacher in Kaluga'); await p.clock.runFor(60); }},
};
const set = (p, id, v) => p.evaluate(([id, v]) => { const e = document.querySelector(id); e.value = v; e.dispatchEvent(new Event('input', {bubbles: true})); }, [id, v]);
const click = (p, s) => p.evaluate(s => document.querySelector(s).click(), s);
const say = (p, t) => p.evaluate(t => { document.querySelector('#card p').textContent = t; }, t);

const browser = await chromium.launch(), want = process.argv.slice(2), pick = n => !want.length || want.includes(n);
async function film(name, c) {
  const w = c.w || 820, h = c.h || 760, page = await browser.newPage({viewport: {width: w, height: h}});
  await page.clock.install();
  await page.goto(`${SITE}book-${c.book || 1}/`);
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(s => { const l = document.querySelector(s).closest('.leaf'); if (l) location.hash = l.id; }, c.sel);
  await page.clock.pauseAt(new Date(await page.evaluate(() => Date.now()) + 5000)); // from here time only moves when a frame asks for it
  await page.clock.runFor(600);
  await page.evaluate(s => document.querySelector(s).scrollIntoView({block: 'center', behavior: 'instant'}), c.sel); // scenes only move while they are on screen
  await page.screenshot();
  await page.evaluate(c => {
    const g = document.querySelector(c.sel), card = document.createElement('div');
    card.id = 'card'; card.innerHTML = '<h2></h2><p></p><div class="g stage"></div>';
    card.querySelector('h2').textContent = c.title; document.body.append(card); card.lastChild.append(g);
    const s = document.createElement('style');
    s.textContent = `html,body{background:none!important;overflow:hidden}body>:not(#card){visibility:hidden}#card{position:fixed;inset:0;z-index:99;border-radius:28px;overflow:hidden;background:${c.bg};color:${c.ink}}#card h2{font-size:${c.w ? 84 : 62}px;font-weight:800;padding:40px 48px 0;white-space:nowrap}#card>p{font:400 ${c.w ? 46 : 38}px/1.2 var(--text);margin:12px 48px 0;color:inherit}#card .g{position:absolute;inset:206px 0 0}#card .g>svg{width:100%;height:100%;max-width:none}${c.css || ''}`;
    document.head.append(s);
    (g.matches('svg') && !c.book ? [g] : c.sel.includes('print') ? [...g.querySelectorAll('.pic svg')] : []).forEach(x => { if (!c.w) x.setAttribute('preserveAspectRatio', 'xMidYMid slice'); if (c.sel.includes('print')) x.setAttribute('viewBox', '2 2 756 476'); });
  }, {...c, at: null});
  const dir = fs.mkdtempSync(os.tmpdir() + '/card-');
  await page.screenshot(); // the first picture can still show the page underneath
  for (let i = 0; i < c.n; i++) { await c.at(page, i / (c.n - 1), i); await page.clock.runFor(1000 / FPS); await page.screenshot({path: `${dir}/${String(i).padStart(3, '0')}.png`, omitBackground: true}); }
  await page.close();
  // Clips that begin empty open on their finished picture instead, so a paused loop still looks right.
  if (c.lead) for (let i = c.n - 1; i >= 0; i--) fs.renameSync(`${dir}/${String(i).padStart(3, '0')}.png`, `${dir}/${String(i + 14).padStart(3, '0')}.png`);
  if (c.lead) for (let i = 0; i < 14; i++) fs.copyFileSync(`${dir}/${String(c.n + 13).padStart(3, '0')}.png`, `${dir}/${String(i).padStart(3, '0')}.png`);
  const fps = c.fps || FPS;
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', String(fps), '-i', dir + '/%03d.png', '-vf', `tpad=stop_mode=clone:stop_duration=${c.lead ? .1 : 1.2}`, '-c:v', 'libwebp_anim', '-pix_fmt', 'yuva420p', '-quality', String(c.q || 78), '-compression_level', '4', '-loop', '0', `${OUT}card-${name}.webp`]);
  fs.rmSync(dir, {recursive: true});
  console.log(name, Math.round(fs.statSync(`${OUT}card-${name}.webp`).size / 1024) + ' KB');
}
// Four at a time, so the browser is not starved.
const todo = Object.entries(cards).filter(([n]) => pick(n));
await Promise.all([0, 1, 2, 3].map(async () => { while (todo.length) await film(...todo.shift()); }));

const short = {1: ['What a civilization needs', 'Sumer writes it down', 'Egypt keeps time by a river', 'Babylon measures and judges', 'An alphabet travels', 'Judea argues with power', 'Persia runs a world', 'India looks inward, and counts', 'China asks how to live together', 'Japan borrows and transforms', 'What we inherited', 'What our tools did to us', 'Two ways of knowing', 'The eight elements, now', 'If someone is listening'], 2: null, 3: null, 4: null, 5: null, 6: null, 7: null, 8: null, 9: null, 10: null, 11: null, 12: null};
for (const book of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]) if (pick('tiles') || pick(`tiles-${book}`)) {
  const page = await browser.newPage({viewport: {width: 1640, height: 800}});
  await page.goto(`${SITE}book-${book}/`);
  await page.evaluate(() => document.fonts.ready);
  const names = short[book] || (await page.evaluate(() => BOOK.chapters.map(c => document.querySelector(`#${c.id} h2`).textContent))).map(t => t.replace(' is conquered, and', ''));
  const ids = await page.evaluate(names => {
    const s = document.createElement('style');
    s.textContent = '*{animation:none!important}html,body{background:none!important}body>:not(#t){display:none!important}#t{position:absolute;inset:0}#t div{position:absolute;inset:0;padding:0;margin:0;width:528px;height:400px;border-radius:26px;overflow:hidden}#t .last{width:1640px;height:420px}#t h2{position:relative;font-size:48px;font-weight:800;padding:30px 34px;line-height:1.02;max-width:460px}#t .last h2{font-size:92px;padding:54px 60px;max-width:900px}#t svg{position:absolute;right:0;bottom:0;width:100%;height:62%;-webkit-mask-image:none;mask-image:none}#t .last svg{width:760px;height:100%}#t .alphabet svg{height:66%}#t svg.whole{height:76%;overflow:visible}#t .last svg.whole{height:100%}';
    document.head.append(s);
    const t = document.createElement('div'); t.id = 't'; document.body.append(t);
    BOOK.chapters.forEach((c, i) => { const d = document.createElement('div'); d.className = c.id + (''); d.style.cssText = `background:${c.field};color:${c.ink};display:none`; d.innerHTML = '<svg></svg><h2></h2>'; d.lastChild.textContent = names[i]; t.append(d); D.motif(d.firstChild, c.id); if (BOOK.n > 1 || /egypt|judea|persia|india|china|japan|contact|spirit/.test(c.id)) { d.firstChild.setAttribute('preserveAspectRatio', 'xMaxYMax meet'); d.firstChild.classList.add('whole'); if (/homer|freedom|ionia|plato/.test(c.id)) d.firstChild.style.cssText = '-webkit-mask-image:linear-gradient(90deg,#0000 32%,#000 62%)'; if (/household|gracchi|augustus|hannibal|stone|silk|crisis|constantine|kings/.test(c.id)) d.firstChild.style.height = c.id === 'gracchi' ? '56%' : '64%'; if (/hannibal|gracchi|roads|stone|silk|jesus/.test(c.id)) d.firstChild.style.webkitMaskImage = 'linear-gradient(90deg,#0000 30%,#000 56%)'; if (BOOK.n === 4 && /persia|caliphs|khayyam|monks|charlemagne|vikings|crusades|church|cathedrals|beyond/.test(c.id)) d.firstChild.style.height = /khayyam|crusades|church|vikings|charlemagne/.test(c.id) ? '55%' : '63%'; if (BOOK.n === 5 && !/lorenzo|hills|manners|machiavelli|titian|milan|venice/.test(c.id)) d.firstChild.style.height = /petrarch|medici|avignon|plague|borgias|beyond|dome|florence/.test(c.id) ? '56%' : '64%'; if (BOOK.n === 6 && /luther|tudors|north|islam|copernicus|joan|burgundy|portugal|gutenberg|calvin|durer|russia|rabelais|trent/.test(c.id)) d.firstChild.style.height = /luther|tudors|north|islam|copernicus/.test(c.id) ? '54%' : '64%'; if (BOOK.n === 9 && !/handel|cirey|lisbon|spark|atheists/.test(c.id)) d.firstChild.style.height = c.id === 'beauty' ? '54%' : '64%'; } });
    if (BOOK.n === 12) document.querySelectorAll('#t svg').forEach(v => v.style.height = /opium|music|mars/.test(v.parentNode.className) ? '55%' : '66%');
    if (BOOK.n === 11) document.querySelectorAll('#t svg').forEach(v => v.style.height = /arts|germany/.test(v.parentNode.className) ? '50%' : '64%');
    if (BOOK.n === 10) document.querySelectorAll('#t svg').forEach(v => v.style.height = v.parentNode.className === 'emile' ? '50%' : '64%');
    return BOOK.chapters.map(c => c.id);
  }, names);
  for (const [i, id] of ids.entries()) {
    await page.evaluate(i => [...document.querySelectorAll('#t>div')].forEach((d, k) => d.style.display = k === i ? 'block' : 'none'), i);
    const f = os.tmpdir() + '/tile.png'; await (await page.$(`#t>.${id}`)).screenshot({path: f, omitBackground: true});
    execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', f, '-c:v', 'libwebp', '-pix_fmt', 'yuva420p', '-quality', '86', `${OUT}${book === 1 ? 'ch' : `ch${book}`}-${String(i + 1).padStart(2, '0')}.webp`]);
  }
  await page.close();
  console.log('tiles', book);
}

// The hall of fifteen books, opening one after another.
if (pick('library')) {
  const page = await browser.newPage({viewport: {width: 1240, height: 900}, deviceScaleFactor: 1.32});
  await page.goto(SITE);
  await page.evaluate(() => { document.head.insertAdjacentHTML('beforeend', '<style>html,body,.hall{background:none!important}*{animation:none!important;transition:none!important}.arcade{width:1240px;padding:34px 30px 0!important;height:470px!important;overflow:hidden;background:#0a1a47;border-radius:26px;box-sizing:border-box}.closed .built{clip-path:inset(calc(100% - var(--fill,38%)) -400% 0 -400%)!important}</style>'); });
  await page.evaluate(() => document.fonts.ready);
  const dir = fs.mkdtempSync(os.tmpdir() + '/hall-'), hall = await page.$('.arcade');
  let i = 0;
  for (let k = 0; k < 15; k++) for (let j = 0; j < 8; j++) {
    await page.evaluate(([k, u]) => { const e = u < .5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2, next = (k + 1) % 15;
      document.querySelectorAll('.arch').forEach((a, n) => { const w = n === k ? 1 - e : n === next ? e : 0; a.style.flexGrow = 1 + 2.9 * w; a.querySelector('.name').style.opacity = Math.max(0, .85 - 4 * w); a.classList.toggle('on', w > .5); a.style.setProperty('--fill', 38 + 62 * w + '%'); }); }, [k, Math.max(0, (j - 2) / 6)]);
    await hall.screenshot({path: `${dir}/${String(i++).padStart(3, '0')}.png`, omitBackground: true});
  }
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', '11', '-i', dir + '/%03d.png', '-c:v', 'libwebp_anim', '-pix_fmt', 'yuva420p', '-quality', '80', '-compression_level', '4', '-loop', '0', OUT + 'library.webp']);
  fs.rmSync(dir, {recursive: true});
  console.log('library', Math.round(fs.statSync(OUT + 'library.webp').size / 1024) + ' KB');
}
await browser.close();
