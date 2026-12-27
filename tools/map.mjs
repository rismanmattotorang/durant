// Regenerates content/map.json (land outline and city positions, already projected).
// Needs: npm i world-atlas@2 topojson-client@3 d3-geo@3
import fs from 'node:fs';
import {createRequire} from 'node:module';
import {geoMercator, geoPath} from 'd3-geo';
import {feature} from 'topojson-client';
const require = createRequire(process.cwd() + '/');
const topo = JSON.parse(fs.readFileSync(require.resolve('world-atlas/land-50m.json')));
const W = 1200, H = 640;
const box = {type: 'MultiPoint', coordinates: [[-8, 4], [148, 54]]};
const p = geoMercator().fitExtent([[0, 0], [W, H]], box).clipExtent([[-20, -20], [W + 20, H + 20]]);
const land = geoPath(p).digits(1)(feature(topo, topo.objects.land));
const cities = {
  ur: [46.1, 30.96], memphis: [31.25, 29.85], babylon: [44.42, 32.54], nineveh: [43.15, 36.36],
  tyre: [35.2, 33.27], jerusalem: [35.23, 31.78], persepolis: [52.89, 29.93], mohenjo: [68.14, 27.33],
  pataliputra: [85.14, 25.61], changan: [108.94, 34.27], kyoto: [135.77, 35.01], gobekli: [38.92, 37.22],
  athens: [23.73, 37.98], baghdad: [44.36, 33.31], pisa: [10.4, 43.72], samarkand: [66.97, 39.65],
  sardis: [28.04, 38.49], susa: [48.25, 32.19], rome: [12.5, 41.9],
};
const pts = Object.fromEntries(Object.entries(cities).map(([k, c]) => [k, p(c).map(v => +v.toFixed(1))]));
fs.writeFileSync(new URL('../content/map.json', import.meta.url), JSON.stringify({w: W, h: H, land, pts}));
console.log(land.length, pts);
