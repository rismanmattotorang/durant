// Regenerates content/map-15.json: one sheet with three windows (Europe and the Near East, the world, and Asia from the Indies to Japan).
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
  pane([4, 4, 480, 632], geoMercator(), [[-10.5, 30.5], [40.5, 61]], '50m', {
    london: [-0.12, 51.51], coventry: [-1.51, 52.41], paris: [2.35, 48.86], brussels: [4.35, 50.85], veldhoven: [5.4, 51.42], hague: [4.3, 52.08], hannover: [9.73, 52.37], mainz: [8.27, 50], florence: [11.25, 43.77], alicante: [-0.48, 38.35], stockholm: [18.07, 59.33],
    szeged: [20.15, 46.25], bucha: [30.21, 50.55], mariupol: [37.55, 47.1], kyiv: [30.52, 50.45], beeri: [34.49, 31.42], gaza: [34.44, 31.5], moscow: [37.62, 55.75], antalya: [30.71, 36.9],
  }),
  pane([504, 4, 692, 368], geoNaturalEarth1(), [[-168, 0], [178, 0], [0, 74], [0, -50]], '110m', {
    stanford: [-122.17, 37.43], seattle: [-122.33, 47.61], starbase: [-97.16, 25.99], toronto: [-79.38, 43.65], princeton: [-74.65, 40.35], newyork: [-74, 40.71], minneapolis: [-93.27, 44.98], philadelphia: [-75.17, 39.95], cape: [-80.6, 28.5], sandiego: [-117.3, 32.6], pueblo: [-104.6, 38.25], livingston: [-90.77, 30.56], hanford: [-119.4, 46.46], maunaloa: [-155.6, 19.5],
    kourou: [-52.65, 5.17], atacama: [-67.75, -23.03], belem: [-48.5, -1.45], sanjuan: [-66.1, 18.47], nairobi: [36.82, -1.29], johannesburg: [28.05, -26.2], w_london: [0, 51.5], w_paris: [2.35, 48.9], w_mainz: [8.27, 50], w_kyiv: [30.5, 50.45], w_moscow: [37.6, 55.75], w_gaza: [34.4, 31.5], delhi: [77.2, 28.6], kaitaia: [173.26, -35.11], canberra: [149.13, -35.28], w_jakarta: [106.8, -6.2], w_hongkong: [114.2, 22.3], w_seoul: [127, 37.6], w_hsinchu: [121, 24.8],
  }),
  pane([504, 392, 692, 244], geoMercator(), [[66, 4], [178, 4], [120, 41], [120, -11.5]], '50m', {
    seoul: [126.98, 37.57], tokyo: [139.69, 35.69], beijing: [116.4, 39.9], hangzhou: [120.16, 30.25], wuhan: [114.3, 30.59], shenzhen: [114.06, 22.54], hongkong: [114.17, 22.3], hsinchu: [120.97, 24.8], wenchang: [110.95, 19.61], manila: [120.98, 14.6], jakarta: [106.85, -6.21], bandung: [107.61, -6.91], surabaya: [112.75, -7.25], singapore: [103.82, 1.35], rakhine: [92.5, 20.8], mataram: [116.1, -8.58],
  }),
];
// The islands of Indonesia, larger, for the languages in the chapter "south".
const isles = pane([4, 4, 752, 330], geoMercator(), [[94.5, -10.5], [141.5, 7]], '50m', {
  indonesian: [106.8, -6.2], javanese: [110.4, -7.5], sundanese: [107.6, -6.95], madurese: [113.4, -7.02], minangkabau: [100.4, -0.6], banjarese: [114.9, -3.1], bugis: [120, -4.2], balinese: [115.2, -8.4], batak: [98.9, 2.4], acehnese: [95.9, 5.2],
});
// The world once more: every coast as whole degrees times two, tiny islands left out.
const rings = topo('110m').features.flatMap(f => f.geometry.type === 'Polygon' ? [f.geometry.coordinates[0]] : f.geometry.coordinates.map(p => p[0]))
  .map(r => r.map(c => c.map(v => Math.round(v * 2))).filter((c, i, a) => !i || c[0] !== a[i - 1][0] || c[1] !== a[i - 1][1])).filter(r => r.length > 5).map(r => r.flat());
fs.writeFileSync(new URL('../content/map-15.json', import.meta.url), JSON.stringify({w: W, h: H, land: panes.map(p => p.land).join(''), pts: Object.assign({}, ...panes.map(p => p.pts)), rings, isles}));
console.log(panes.map(p => p.land.length).join(' '), JSON.stringify(rings).length);
for (const [k, [x, y]] of Object.entries(Object.assign({}, ...panes.map(p => p.pts)))) if (x < 4 || x > 1196 || y < 4 || y > 636) console.log('outside', k, x, y);
