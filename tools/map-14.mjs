// Regenerates content/map-14.json: one sheet with four windows (America, Europe, East and Southeast Asia, the world), and the whole world as rings of points.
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
  pane([4, 4, 430, 306], geoMercator(), [[-124.8, 25], [-66.8, 49]], '50m', {
    philadelphia: [-75.16, 39.95], murrayhill: [-74.4, 40.68], princeton: [-74.66, 40.35], hanover: [-72.29, 43.7], cambridgema: [-71.1, 42.37], newark: [-74.17, 40.73], houston: [-95.37, 29.76], dallas: [-96.8, 32.78], sunnyvale: [-122.04, 37.37], stanford: [-122.17, 37.43], berkeley: [-122.27, 37.87], losangeles: [-118.24, 34.05], utah: [-111.89, 40.76], bronx: [-73.9, 40.85], washington: [-77.04, 38.9], atlanta: [-84.39, 33.75], albuquerque: [-106.65, 35.08], canaveral: [-80.6, 28.4], pasadena: [-118.17, 34.2], shiprock: [-108.7, 36.79], baltimore: [-76.61, 39.29], colorado: [-104.8, 38.83], illinois: [-88.24, 40.11], newyork: [-74, 40.71], redmond: [-122.12, 47.67], santacruz: [-122.03, 36.97],
  }),
  pane([452, 4, 370, 306], geoMercator(), [[-9, 37.5], [38.5, 60.2]], '50m', {
    bletchley: [-0.74, 51.99], manchester: [-2.24, 53.48], cambridge: [0.12, 52.2], london: [-0.12, 51.51], warsaw: [21.01, 52.23], birmingham: [-1.9, 52.48], cheltenham: [-2.08, 51.9], paris: [2.35, 48.86], geneva: [6.05, 46.23], dusseldorf: [6.78, 51.23], leipzig: [12.37, 51.34], berlin: [13.4, 52.52], gdansk: [18.65, 54.35], prague: [14.42, 50.09], budapest: [19.04, 47.5], tallinn: [24.75, 59.44], vilnius: [25.28, 54.69], moscow: [37.62, 55.75], chernobyl: [30.1, 51.39], srebrenica: [19.3, 44.1], helsinki: [24.94, 60.17], bucharest: [26.1, 44.43], eindhoven: [5.48, 51.44], oslo: [10.75, 59.91], rotterdam: [4.48, 51.92],
  }),
  pane([840, 4, 356, 632], geoMercator(), [[95, -10.5], [142, 43]], '50m', {
    tokyo: [139.7, 35.7], osaka: [135.5, 34.7], beijing: [116.4, 39.9], xiaogang: [117.75, 32.8], shenzhen: [114.06, 22.55], hongkong: [114.17, 22.3], hsinchu: [120.97, 24.8], taipei: [121.56, 25.03], shanghai: [121.47, 31.23], bangkok: [100.5, 13.75], jakarta: [106.83, -6.17], solo: [110.83, -7.57], yogya: [110.37, -7.8], dili: [125.57, -8.56], singapore: [103.82, 1.35], saigon: [106.7, 10.78], manila: [120.98, 14.6], aceh: [95.32, 5.55], seoul: [126.98, 37.57],
  }),
  pane([4, 330, 818, 306], geoNaturalEarth1(), [[-168, 0], [178, 0], [0, 72], [0, -50]], '110m', {
    w_newyork: [-74, 40.7], w_la: [-118.2, 34], w_atlanta: [-84.4, 33.7], w_london: [0, 51.5], w_geneva: [6, 46.2], w_moscow: [37.6, 55.8], w_berlin: [13.4, 52.5], maunaloa: [-155.6, 19.54], antarctic: [-26.5, -50], ogoja: [8.8, 6.65], merca: [44.77, 1.71], bangladesh: [90.4, 23.7], bombay: [72.8, 19], kinshasa: [15.3, -4.3], capetown: [18.42, -33.92], pretoria: [28.19, -25.75], kigali: [30.06, -1.94], nairobi: [36.82, -1.29], tunis: [9.5, 35], cairo: [31.24, 30.04], montreal: [-73.57, 45.5], lasilla: [-70.7, -29.26], w_tokyo: [139.7, 35.7], w_jakarta: [106.8, -6.2], w_taipei: [121.5, 25], w_shenzhen: [114, 22.5], w_rotterdam: [4.5, 51.9], bermuda: [-64.75, 32.3], w_stanford: [-122.2, 37.4],
  }),
];
// The world once more: every coast as whole degrees times two, tiny islands left out.
const rings = topo('110m').features.flatMap(f => f.geometry.type === 'Polygon' ? [f.geometry.coordinates[0]] : f.geometry.coordinates.map(p => p[0]))
  .map(r => r.map(c => c.map(v => Math.round(v * 2))).filter((c, i, a) => !i || c[0] !== a[i - 1][0] || c[1] !== a[i - 1][1])).filter(r => r.length > 5).map(r => r.flat());
fs.writeFileSync(new URL('../content/map-14.json', import.meta.url), JSON.stringify({w: W, h: H, land: panes.map(p => p.land).join(''), pts: Object.assign({}, ...panes.map(p => p.pts)), rings}));
console.log(panes.map(p => p.land.length).join(' '), JSON.stringify(rings).length);
