// Regenerates content/map-2.json: the Greek seas, and Alexander's road east.
// Needs: npm i world-atlas@2 topojson-client@3 d3-geo@3
import fs from 'node:fs';
import {createRequire} from 'node:module';
const require = createRequire(process.cwd() + '/');
const {geoMercator, geoPath} = await import(require.resolve('d3-geo'));
const {feature} = await import(require.resolve('topojson-client'));
const topo = JSON.parse(fs.readFileSync(require.resolve('world-atlas/land-50m.json')));
const W = 1200, H = 640;
const draw = (corners, places) => {
  const p = geoMercator().fitExtent([[0, 0], [W, H]], {type: 'MultiPoint', coordinates: corners}).clipExtent([[-20, -20], [W + 20, H + 20]]);
  return {ll: places, land: geoPath(p).digits(1)(feature(topo, topo.objects.land)), pts: Object.fromEntries(Object.entries(places).map(([k, c]) => [k, p(c).map(v => +v.toFixed(1))]))};
};
const near = draw([[2.5, 30], [40.5, 45.8]], {
  knossos: [25.16, 35.3], mycenae: [22.76, 37.73], troy: [26.24, 39.96], sparta: [22.43, 37.07], athens: [23.73, 37.98], miletus: [27.28, 37.53],
  croton: [17.12, 39.08], syracuse: [15.29, 37.06], massalia: [5.37, 43.3], olympia: [21.63, 37.64], delphi: [22.5, 38.48], pella: [22.52, 40.76], alexandria: [29.9, 31.2],
  epidaurus: [23.08, 37.6], pergamon: [27.18, 39.13], rome: [12.5, 41.9], sardis: [28.04, 38.49], tyre: [35.2, 33.27], corinth: [22.88, 37.91], byzantium: [28.98, 41.01],
  lesbos: [26.3, 39.2], olbia: [31.9, 46.69], cyrene: [21.86, 32.82], antioch: [36.16, 36.2], neapolis: [14.25, 40.85], rhodes: [28.22, 36.44],
});
const east = draw([[20, 22.5], [77, 43.5]], {
  pella: [22.52, 40.76], granicus: [27.3, 40.3], sardis: [28.04, 38.49], halicarnassus: [27.42, 37.04], gordion: [31.98, 39.65], issus: [36.2, 36.75], tyre: [35.2, 33.27], alexandria: [29.9, 31.2], siwa: [25.5, 29.2], memphis: [31.25, 29.85],
  gaugamela: [43.4, 36.5], babylon: [44.42, 32.54], susa: [48.25, 32.19], persepolis: [52.89, 29.93], ecbatana: [48.52, 34.8], hyrcania: [54.4, 36.8], herat: [62.2, 34.35], kandahar: [65.7, 31.6], bactra: [66.9, 36.76], samarkand: [66.97, 39.65], alexeschate: [69.6, 40.28],
  taxila: [72.8, 33.75], hydaspes: [73.6, 32.8], hyphasis: [75.3, 31.5], patala: [68.3, 25.4], gedrosia: [61.5, 26.2], kerman: [57.1, 29.5],
});
fs.writeFileSync(new URL('../content/map-2.json', import.meta.url), JSON.stringify({w: W, h: H, land: near.land, pts: near.pts, east}));
console.log(near.land.length, near.pts, east.land.length);
