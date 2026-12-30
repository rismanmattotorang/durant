// Regenerates content/map-13.json: one sheet with three windows (Europe, the world, the east of Asia), and the whole world as rings of points.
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
  pane([4, 4, 580, 632], geoMercator(), [[-10.6, 36], [45.5, 62]], '50m', {
    london: [-0.12, 51.51], oxford: [-1.26, 51.75], paris: [2.35, 48.86], versailles: [2.13, 48.8], somme: [2.7, 50], ypres: [2.89, 50.85], brussels: [4.35, 50.85], karlsruhe: [8.4, 49.01], berlin: [13.4, 52.52], dessau: [12.23, 51.84], weimar: [11.33, 50.98], nuremberg: [11.08, 49.45], munich: [11.58, 48.14],
    guernica: [-2.68, 43.31], zurich: [8.54, 47.37], rome: [12.5, 41.9], vienna: [16.37, 48.21], warsaw: [21.01, 52.23], auschwitz: [19.18, 50.03], kyiv: [30.52, 50.45], copenhagen: [12.57, 55.68], kungalv: [11.97, 57.87], heligoland: [7.88, 54.18],
    petrograd: [30.31, 59.94], moscow: [37.62, 55.75], volga: [44.5, 48.7], kharkiv: [36.23, 49.99], constantinople: [28.97, 41.01], algiers: [3.06, 36.75],
  }),
  pane([604, 4, 592, 318], geoNaturalEarth1(), [[-168, 0], [178, 0], [0, 74], [0, -50]], '110m', {
    w_london: [0, 51.5], w_paris: [2.35, 48.9], w_berlin: [13.4, 52.5], w_moscow: [37.6, 55.8], newyork: [-74, 40.7], washington: [-77.04, 38.9], chicago: [-87.6, 41.9], princeton: [-74.66, 40.35], detroit: [-83, 42.3], peoria: [-89.6, 40.7], neworleans: [-90.07, 29.95], montgomery: [-86.3, 32.4], canaveral: [-80.6, 28.5], losalamos: [-106.3, 35.9], wilson: [-118.06, 34.22], sonora: [-109.9, 27.5], cuba: [-81, 22.8], maine: [-69.6, 43.9],
    sobral: [-40.35, -3.69], principe: [7.4, 1.6], cairo: [31.24, 30.04], accra: [-0.19, 5.6], johannesburg: [28.05, -26.2], congo: [15.3, -4.3], baikonur: [63.3, 45.9], delhi: [77.2, 28.6], dandi: [72.8, 20.9], amritsar: [74.87, 31.63], calcutta: [88.36, 22.57], w_bandung: [107.6, -6.9], w_tokyo: [139.7, 35.7],
  }),
  pane([604, 342, 592, 294], geoMercator(), [[90, -11], [146, 45]], '50m', {
    jakarta: [106.83, -6.17], bandung: [107.61, -6.91], surabaya: [112.75, -7.26], singapore: [103.82, 1.35], hanoi: [105.85, 21.03], manila: [120.98, 14.6], losbanos: [121.24, 14.17], beijing: [116.4, 39.9], mukden: [123.43, 41.8], nanjing: [118.8, 32.06], chongqing: [106.55, 29.56], changsha: [112.94, 28.23], kunming: [102.72, 25.04], seoul: [126.98, 37.57], hiroshima: [132.46, 34.39], nagasaki: [129.88, 32.75], tokyo: [139.7, 35.7],
  }),
];
// The world once more: every coast as whole degrees times two, tiny islands left out.
const rings = topo('110m').features.flatMap(f => f.geometry.type === 'Polygon' ? [f.geometry.coordinates[0]] : f.geometry.coordinates.map(p => p[0]))
  .map(r => r.map(c => c.map(v => Math.round(v * 2))).filter((c, i, a) => !i || c[0] !== a[i - 1][0] || c[1] !== a[i - 1][1])).filter(r => r.length > 5).map(r => r.flat());
fs.writeFileSync(new URL('../content/map-13.json', import.meta.url), JSON.stringify({w: W, h: H, land: panes.map(p => p.land).join(''), pts: Object.assign({}, ...panes.map(p => p.pts)), rings}));
console.log(panes.map(p => p.land.length).join(' '), JSON.stringify(rings).length);
