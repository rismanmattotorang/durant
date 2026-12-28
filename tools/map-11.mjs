// Regenerates content/map-11.json: Europe from Lisbon to Moscow, down to the Nile, and the whole world as rings of points.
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
const near = draw([[-12, 29.4], [42, 61]], {
  paris: [2.35, 48.86], versailles: [2.12, 48.8], varennes: [5.03, 49.23], lille: [3.06, 50.63], dunkirk: [2.38, 51.03], lyon: [4.84, 45.76], nantes: [-1.55, 47.22], toulon: [5.93, 43.12], boulogne: [1.61, 50.73], antibes: [7.13, 43.58], strasbourg: [7.75, 48.57], coppet: [6.19, 46.32], geneva: [6.14, 46.2], joux: [6.37, 46.87], ajaccio: [8.74, 41.92], elba: [10.33, 42.81],
  london: [-0.12, 51.51], manchester: [-2.24, 53.48], nottingham: [-1.15, 52.95], lanark: [-3.78, 55.66], berkeley: [-2.46, 51.69], chawton: [-0.99, 51.13], grasmere: [-3.02, 54.46], newcastle: [-1.61, 54.98], portsmouth: [-1.1, 50.8], dublin: [-6.26, 53.35], waterloo: [4.41, 50.68], brussels: [4.35, 50.85],
  madrid: [-3.7, 40.42], cadiz: [-6.29, 36.53], trafalgar: [-6.03, 36.18], torres: [-9.26, 39.09], lisbon: [-9.14, 38.72], bailen: [-3.78, 38.1], vitoria: [-2.67, 42.85], zaragoza: [-0.89, 41.65], barcelona: [2.17, 41.39],
  milan: [9.19, 45.46], pavia: [9.16, 45.19], lodi: [9.5, 45.31], marengo: [8.68, 44.9], rome: [12.5, 41.9], livorno: [10.31, 43.55], venice: [12.34, 45.44], naples: [14.27, 40.85],
  bonn: [7.1, 50.73], vienna: [16.37, 48.21], austerlitz: [16.76, 49.13], jena: [11.59, 50.93], leipzig: [12.37, 51.34], kassel: [9.5, 51.31], berlin: [13.4, 52.52], brunswick: [10.52, 52.27], tilsit: [21.89, 55.08], copenhagen: [12.57, 55.68], warsaw: [21.01, 52.23],
  niemen: [23.9, 54.9], vilnius: [25.28, 54.69], smolensk: [32.05, 54.78], borodino: [35.82, 55.52], moscow: [37.62, 55.75], berezina: [28.35, 54.32], petersburg: [30.31, 59.94],
  missolonghi: [21.43, 38.37], constantinople: [28.98, 41.01], rosetta: [30.42, 31.4], cairo: [31.24, 30.04], aboukir: [30.07, 31.32], jaffa: [34.75, 32.05], malta: [14.51, 35.9],
  trieste: [13.77, 45.65], amsterdam: [4.9, 52.37], hamburg: [9.99, 53.55], heligoland: [7.89, 54.18], gothenburg: [11.97, 57.71], danzig: [18.65, 54.35], riga: [24.1, 56.95],
}, '50m');
// The world: every coast as whole degrees times two, tiny islands left out.
const topo = JSON.parse(fs.readFileSync(require.resolve('world-atlas/land-110m.json')));
const rings = feature(topo, topo.objects.land).features.flatMap(f => f.geometry.type === 'Polygon' ? [f.geometry.coordinates[0]] : f.geometry.coordinates.map(p => p[0]))
  .map(r => r.map(c => c.map(v => Math.round(v * 2))).filter((c, i, a) => !i || c[0] !== a[i - 1][0] || c[1] !== a[i - 1][1])).filter(r => r.length > 5).map(r => r.flat());
fs.writeFileSync(new URL('../content/map-11.json', import.meta.url), JSON.stringify({w: W, h: H, land: near.land, pts: near.pts, rings}));
console.log(near.land.length, JSON.stringify(rings).length);
