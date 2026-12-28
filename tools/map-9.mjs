// Regenerates content/map-9.json: Europe from Lisbon to Moscow, and the whole world as rings of points.
// Needs: npm i world-atlas@2 topojson-client@3 d3-geo@3
import fs from 'node:fs';
import {createRequire} from 'node:module';
const require = createRequire(process.cwd() + '/');
const {geoMercator, geoPath} = await import(require.resolve('d3-geo'));
const {feature} = await import(require.resolve('topojson-client'));
const W = 1200, H = 640;
const draw = (corners, places, scale) => {
  const topo = JSON.parse(fs.readFileSync(require.resolve(`world-atlas/land-${scale}.json`)));
  const p = geoMercator().fitExtent([[0, 0], [W, H]], {type: 'MultiPoint', coordinates: corners}).clipExtent([[-20, -20], [W + 20, H + 20]]);
  return {land: geoPath(p).digits(1)(feature(topo, topo.objects.land)), pts: Object.fromEntries(Object.entries(places).map(([k, c]) => [k, p(c).map(v => +v.toFixed(1))]))};
};
const near = draw([[-15, 36.5], [40, 63]], {
  paris: [2.35, 48.86], versailles: [2.12, 48.8], cirey: [4.95, 48.4], toulouse: [1.44, 43.6], bordeaux: [-0.58, 44.84], lyon: [4.84, 45.76], ferney: [6.11, 46.26], geneva: [6.14, 46.2], langres: [5.33, 47.87], montbard: [4.34, 47.62], dieppe: [1.08, 49.92], nantes: [-1.55, 47.22], marly: [2.1, 48.87], etrepigny: [4.76, 49.67], fontenoy: [3.47, 50.57], sevres: [2.21, 48.82],
  london: [-0.12, 51.51], twickenham: [-0.33, 51.45], bristol: [-2.59, 51.45], liverpool: [-2.98, 53.41], dudley: [-2.08, 52.51], edinburgh: [-3.19, 55.95], culloden: [-4.09, 57.48], derby: [-1.48, 52.92], dublin: [-6.26, 53.35], houghton: [0.66, 52.83], oxford: [-1.26, 51.75], arisaig: [-5.84, 56.9], portsmouth: [-1.09, 50.8],
  hague: [4.3, 52.08], leiden: [4.49, 52.16], amsterdam: [4.9, 52.37], brussels: [4.35, 50.85], frankfurt: [8.68, 50.11], berlin: [13.4, 52.52], potsdam: [13.06, 52.4], hanover: [9.74, 52.37], hamburg: [10, 53.55], lubeck: [10.69, 53.87], leipzig: [12.37, 51.34], halle: [11.97, 51.48], arnstadt: [10.95, 50.83], eisenach: [10.32, 50.98], dresden: [13.74, 51.05], mollwitz: [17.35, 50.85], breslau: [17.03, 51.11], konigsberg: [20.51, 54.71], bayreuth: [11.58, 49.95],
  vienna: [16.37, 48.21], pressburg: [17.11, 48.14], prague: [14.42, 50.09], constantinople: [28.98, 41.01], basel: [7.59, 47.56],
  stockholm: [18.07, 59.33], uppsala: [17.64, 59.86], petersburg: [30.31, 59.94], moscow: [37.62, 55.75], lapland: [23.7, 62.8], rashult: [14.2, 56.62],
  rome: [12.5, 41.9], naples: [14.27, 40.85], herculaneum: [14.35, 40.81], venice: [12.34, 45.44], bologna: [11.34, 44.49], florence: [11.25, 43.77], madrid: [-3.7, 40.42], lisbon: [-9.14, 38.72], cadiz: [-6.29, 36.53],
}, '50m');
// The world: every coast as whole degrees times two, tiny islands left out.
const topo = JSON.parse(fs.readFileSync(require.resolve('world-atlas/land-110m.json')));
const rings = feature(topo, topo.objects.land).features.flatMap(f => f.geometry.type === 'Polygon' ? [f.geometry.coordinates[0]] : f.geometry.coordinates.map(p => p[0]))
  .map(r => r.map(c => c.map(v => Math.round(v * 2))).filter((c, i, a) => !i || c[0] !== a[i - 1][0] || c[1] !== a[i - 1][1])).filter(r => r.length > 5).map(r => r.flat());
fs.writeFileSync(new URL('../content/map-9.json', import.meta.url), JSON.stringify({w: W, h: H, land: near.land, pts: near.pts, rings}));
console.log(near.land.length, JSON.stringify(rings).length);
