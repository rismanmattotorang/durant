// Regenerates content/map-12.json: one sheet with three windows (Europe, the world, the Indies), and the whole world as rings of points.
// Needs: npm i world-atlas@2 topojson-client@3 d3-geo@3
import fs from 'node:fs';
import {createRequire} from 'node:module';
const require = createRequire(process.cwd() + '/');
const {geoMercator, geoNaturalEarth1, geoPath} = await import(require.resolve('d3-geo'));
const {feature} = await import(require.resolve('topojson-client'));
const W = 1200, H = 640;
const topo = s => { const t = JSON.parse(fs.readFileSync(require.resolve(`world-atlas/land-${s}.json`))); return feature(t, t.objects.land); };
// One window: a projection fitted into [x, y, w, h] and cut at its edge.
const pane = ([x, y, w, h], proj, corners, scale, places) => {
  const p = proj.fitExtent([[x, y], [x + w, y + h]], {type: 'MultiPoint', coordinates: corners}).clipExtent([[x, y], [x + w, y + h]]);
  const frame = `M${x - 3} ${y - 3}h${w + 6}v${h + 6}h${-w - 6}zM${x} ${y}v${h}h${w}v${-h}z`;
  return {land: geoPath(p).digits(1)(topo(scale)) + frame, pts: Object.fromEntries(Object.entries(places).map(([k, c]) => [k, p(c).map(v => +v.toFixed(1))]))};
};
const panes = [
  pane([4, 4, 580, 632], geoMercator(), [[-10.6, 36], [31.5, 60.5]], '50m', {
    london: [-0.12, 51.51], liverpool: [-2.98, 53.41], manchester: [-2.24, 53.48], leeds: [-1.55, 53.8], darlington: [-1.55, 54.52], down: [0.05, 51.33], glasgow: [-4.25, 55.86], dublin: [-6.26, 53.35], skibbereen: [-9.27, 51.55], valentia: [-10.3, 51.9],
    paris: [2.35, 48.86], lyon: [4.84, 45.76], arles: [4.63, 43.68], lourdes: [-0.05, 43.1], boulogne: [1.61, 50.73], antwerp: [4.4, 51.22], hague: [4.3, 52.08], geneva: [6.14, 46.2], bern: [7.45, 46.95],
    berlin: [13.4, 52.52], wuerzburg: [9.93, 49.79], karlsruhe: [8.4, 49.01], bayreuth: [11.58, 49.94], frankfurt: [8.68, 50.11], munich: [11.58, 48.14], vienna: [16.37, 48.21], budapest: [19.04, 47.5], prague: [14.42, 50.09], sarajevo: [18.41, 43.86], belgrade: [20.46, 44.81],
    milan: [9.19, 45.46], venice: [12.34, 45.44], turin: [7.69, 45.07], rome: [12.5, 41.9], bucharest: [26.1, 44.43], palermo: [13.36, 38.12], marsala: [12.44, 37.8], oslo: [10.75, 59.91], copenhagen: [12.57, 55.68], petersburg: [30.31, 59.94], warsaw: [21.01, 52.23], scutari: [29.02, 41.01],
  }),
  pane([604, 4, 592, 318], geoNaturalEarth1(), [[-168, 0], [178, 0], [0, 74], [0, -50]], '110m', {
    w_liverpool: [-3, 53.4], w_london: [0, 51.5], w_paris: [2.35, 48.9], w_marseille: [5.4, 43.3], w_berlin: [13.4, 52.5], w_amsterdam: [4.9, 52.4], kaluga: [36.26, 54.51], w_hamburg: [10, 53.5],
    newyork: [-74, 40.7], washington: [-77.04, 38.9], rochester: [-77.6, 43.2], pittsburgh: [-80, 40.4], chicago: [-87.6, 41.9], neworleans: [-90.07, 29.95], paloalto: [-122.1, 37.4], flagstaff: [-111.65, 35.2], heartscontent: [-53.4, 47.9], galapagos: [-90.5, -0.5], rio: [-43.2, -22.9],
    boma: [13, -5.8], adwa: [38.9, 14.2], waterberg: [17.2, -20.5], cairo: [31.24, 30.04], bombay: [72.8, 19], calcutta: [88.36, 22.57], rodrigues: [63.4, -19.7], wellington: [174.8, -41.3], adelaide: [138.6, -34.9], canton: [113.26, 23.13], nanjing: [118.8, 32.06], beijing: [116.4, 39.9], tokyo: [139.7, 35.7], w_java: [107, -6.5],
  }),
  pane([604, 342, 592, 294], geoMercator(), [[94, -11], [133, 8]], '50m', {
    batavia: [106.83, -6.17], krakatoa: [105.42, -6.1], jepara: [110.67, -6.59], yogya: [110.37, -7.8], singapore: [103.82, 1.35], sarawak: [110.34, 1.55], ternate: [127.38, 0.79], bali: [115.2, -8.6], trinil: [111.36, -7.37], ambon: [128.18, -3.7],
  }),
];
// The world once more: every coast as whole degrees times two, tiny islands left out.
const rings = topo('110m').features.flatMap(f => f.geometry.type === 'Polygon' ? [f.geometry.coordinates[0]] : f.geometry.coordinates.map(p => p[0]))
  .map(r => r.map(c => c.map(v => Math.round(v * 2))).filter((c, i, a) => !i || c[0] !== a[i - 1][0] || c[1] !== a[i - 1][1])).filter(r => r.length > 5).map(r => r.flat());
fs.writeFileSync(new URL('../content/map-12.json', import.meta.url), JSON.stringify({w: W, h: H, land: panes.map(p => p.land).join(''), pts: Object.assign({}, ...panes.map(p => p.pts)), rings}));
console.log(panes.map(p => p.land.length).join(' '), JSON.stringify(rings).length);
