// Regenerates content/map-10.json: Europe from Lisbon to Moscow and the Black Sea, and the whole world as rings of points.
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
const near = draw([[-14, 36.5], [44, 62]], {
  paris: [2.35, 48.86], versailles: [2.12, 48.8], ermenonville: [2.69, 49.13], montmorency: [2.32, 48.99], annonay: [4.67, 45.24], varennes: [5.03, 49.23], dijon: [5.04, 47.32], ferney: [6.11, 46.26], geneva: [6.14, 46.2], motiers: [6.61, 46.91], chambery: [5.92, 45.56],
  london: [-0.12, 51.51], bristol: [-2.59, 51.45], bath: [-2.36, 51.38], wootton: [-1.86, 53], lichfield: [-1.83, 52.68], etruria: [-2.2, 53.02], birmingham: [-1.9, 52.48], cromford: [-1.56, 53.11], manchester: [-2.24, 53.48], glasgow: [-4.25, 55.86], edinburgh: [-3.19, 55.95], siccar: [-2.3, 55.93], kilmarnock: [-4.5, 55.61], ayr: [-4.63, 55.46],
  konigsberg: [20.51, 54.71], berlin: [13.4, 52.52], potsdam: [13.06, 52.4], dessau: [12.24, 51.84], weimar: [11.33, 50.98], frankfurt: [8.68, 50.11], jena: [11.59, 50.93], wolfenbuttel: [10.54, 52.16], strasbourg: [7.75, 48.57], zurich: [8.54, 47.37], leuthen: [16.77, 51.15], rossbach: [11.9, 51.26], kunersdorf: [14.65, 52.35], copenhagen: [12.57, 55.68], stettin: [14.55, 53.43], zerbst: [12.08, 51.96],
  vienna: [16.37, 48.21], salzburg: [13.04, 47.8], prague: [14.42, 50.09], eszterhaza: [16.87, 47.62], brussels: [4.35, 50.85], mannheim: [8.47, 49.49],
  warsaw: [21.01, 52.23], krakow: [19.94, 50.06], bar: [27.67, 49.08], vilna: [25.28, 54.69], medzhybizh: [27.41, 49.44], petersburg: [30.31, 59.94], moscow: [37.62, 55.75], kherson: [32.62, 46.64], crimea: [34.1, 44.95], constantinople: [28.98, 41.01],
  venice: [12.34, 45.44], milan: [9.19, 45.46], rome: [12.5, 41.9], naples: [14.27, 40.85], palermo: [13.36, 38.12], florence: [11.25, 43.77],
  madrid: [-3.7, 40.42], lisbon: [-9.14, 38.72], seville: [-5.98, 37.39], oviedo: [-5.85, 43.36],
}, '50m');
// The world: every coast as whole degrees times two, tiny islands left out.
const topo = JSON.parse(fs.readFileSync(require.resolve('world-atlas/land-110m.json')));
const rings = feature(topo, topo.objects.land).features.flatMap(f => f.geometry.type === 'Polygon' ? [f.geometry.coordinates[0]] : f.geometry.coordinates.map(p => p[0]))
  .map(r => r.map(c => c.map(v => Math.round(v * 2))).filter((c, i, a) => !i || c[0] !== a[i - 1][0] || c[1] !== a[i - 1][1])).filter(r => r.length > 5).map(r => r.flat());
fs.writeFileSync(new URL('../content/map-10.json', import.meta.url), JSON.stringify({w: W, h: H, land: near.land, pts: near.pts, rings}));
console.log(near.land.length, JSON.stringify(rings).length);
