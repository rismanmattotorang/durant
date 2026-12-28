// Regenerates content/map-7.json: Europe, Persia and the lands between, and the whole world as rings of points for a turning globe.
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
  return {ll: places, land: geoPath(p).digits(1)(feature(topo, topo.objects.land)), pts: Object.fromEntries(Object.entries(places).map(([k, c]) => [k, p(c).map(v => +v.toFixed(1))]))};
};
const near = draw([[-14, 35.2], [48, 63.5]], {
  london: [-0.12, 51.51], stratford: [-1.71, 52.19], oxford: [-1.26, 51.75], york: [-1.08, 53.96], edinburgh: [-3.19, 55.95], fotheringhay: [-0.44, 52.52], naseby: [-0.99, 52.4], marston: [-1.23, 53.97], edgehill: [-1.48, 52.13], bristol: [-2.59, 51.45], hull: [-0.33, 53.74], newcastle: [-1.61, 54.97], plymouth: [-4.14, 50.37], portland: [-2.44, 50.45], wight: [-1.3, 50.45], calais: [1.86, 51.2], gravelines: [2.13, 51.25], dublin: [-6.26, 53.35], lizard: [-5.2, 49.75], ireland: [-10.6, 53.5], shetland: [-1.2, 60.6],
  paris: [2.35, 48.86], nantes: [-1.55, 47.22], larochelle: [-1.15, 46.16], bordeaux: [-0.58, 44.84], blois: [1.33, 47.59], ivry: [1.47, 48.88], pau: [-0.37, 43.3], lyon: [4.84, 45.76], antwerp: [4.4, 51.22], brussels: [4.35, 50.85], leiden: [4.49, 52.16], delft: [4.36, 52.01], haarlem: [4.64, 52.38], amsterdam: [4.9, 52.37],
  geneva: [6.14, 46.2], munster: [7.63, 51.96], osnabruck: [8.05, 52.28], magdeburg: [11.63, 52.13], breitenfeld: [12.34, 51.42], lutzen: [12.14, 51.26], nuremberg: [11.08, 49.45], nordlingen: [10.49, 48.85], wittstock: [12.49, 53.16], stralsund: [13.09, 54.31], peenemunde: [13.77, 54.14], hamburg: [10, 53.55], leipzig: [12.37, 51.34], mainz: [8.27, 50], heidelberg: [8.69, 49.41], munich: [11.58, 48.14], augsburg: [10.9, 48.37], ulm: [9.99, 48.4], freiburg: [7.85, 48], breisach: [7.58, 48.03], rocroi: [4.52, 49.92], bamberg: [10.9, 49.89], berlin: [13.4, 52.52], dresden: [13.74, 51.05],
  prague: [14.42, 50.09], vienna: [16.37, 48.21], graz: [15.44, 47.07], linz: [14.29, 48.31], krakow: [19.94, 50.06], warsaw: [21.01, 52.23], venice: [12.34, 45.44], padua: [11.88, 45.41], mantua: [10.79, 45.16], florence: [11.26, 43.77], rome: [12.5, 41.9], naples: [14.27, 40.85], pisa: [10.4, 43.72], milan: [9.19, 45.46],
  hven: [12.7, 55.91], copenhagen: [12.57, 55.68], stockholm: [18.07, 59.33], novgorod: [31.28, 58.52], moscow: [37.62, 55.75], constantinople: [28.98, 41.01], lepanto: [21.4, 38.25],
  toledo: [-4.03, 39.86], madrid: [-3.7, 40.42], escorial: [-4.15, 40.59], seville: [-6, 37.39], cadiz: [-6.29, 36.53], lisbon: [-9.14, 38.72], corunna: [-8.4, 43.37], santander: [-3.8, 43.46], lamancha: [-3.0, 39.4],
}, '50m');
const east = draw([[18, 19], [80, 52]], {
  constantinople: [28.98, 41.01], isfahan: [51.68, 32.66], tabriz: [46.29, 38.08], qazvin: [50, 36.27], hormuz: [56.46, 27.09], baghdad: [44.37, 33.31], mecca: [39.83, 21.42], jerusalem: [35.22, 31.78], cairo: [31.24, 30.04], cyprus: [33.2, 35.1], aleppo: [37.16, 36.2], herat: [62.2, 34.35], mashhad: [59.6, 36.3], kandahar: [65.7, 31.6], julfa: [45.63, 38.96], tbilisi: [44.8, 41.7], samarkand: [66.97, 39.65], lahore: [74.3, 31.55],
}, '110m');
// The globe: every coast as whole degrees times two, tiny islands left out.
const topo = JSON.parse(fs.readFileSync(require.resolve('world-atlas/land-110m.json')));
const rings = feature(topo, topo.objects.land).features.flatMap(f => f.geometry.type === 'Polygon' ? [f.geometry.coordinates[0]] : f.geometry.coordinates.map(p => p[0]))
  .map(r => r.map(c => c.map(v => Math.round(v * 2))).filter((c, i, a) => !i || c[0] !== a[i - 1][0] || c[1] !== a[i - 1][1])).filter(r => r.length > 5).map(r => r.flat());
fs.writeFileSync(new URL('../content/map-7.json', import.meta.url), JSON.stringify({w: W, h: H, land: near.land, pts: near.pts, east, rings}));
console.log(near.land.length, east.land.length, JSON.stringify(rings).length);
