// Regenerates content/map-3.json: the Roman empire, and the sea road to India and China.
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
const near = draw([[-19, 24], [66, 57]], {
  rome: [12.5, 41.9], veii: [12.4, 42.03], tarquinia: [11.76, 42.25], carthage: [10.32, 36.85], cannae: [16.13, 41.3], newcarthage: [-0.98, 37.6], gades: [-6.29, 36.53], emerita: [-6.34, 38.92], corinth: [22.88, 37.91], athens: [23.73, 37.98],
  alesia: [4.5, 47.54], lugdunum: [4.83, 45.76], massalia: [5.37, 43.3], londinium: [-0.09, 51.51], eboracum: [-1.08, 53.96], colonia: [6.96, 50.94], alexandria: [29.9, 31.2], pompeii: [14.48, 40.75], brundisium: [17.94, 40.63], capua: [14.21, 41.11],
  dyrrachium: [19.45, 41.32], thessalonica: [22.94, 40.64], byzantium: [28.98, 41.01], nicaea: [29.72, 40.43], nicomedia: [29.92, 40.77], ephesus: [27.34, 37.94], antioch: [36.16, 36.2], palmyra: [38.27, 34.55], jerusalem: [35.23, 31.78], caesarea: [34.89, 32.5], damascus: [36.3, 33.51],
  carnuntum: [16.86, 48.12], split: [16.44, 43.51], sirmium: [19.61, 44.97], ctesiphon: [44.58, 33.09], syracuse: [15.29, 37.06], berenice: [35.48, 23.91], messina: [15.55, 38.19], rubicon: [12.4, 44.1], tomis: [28.65, 44.18], zama: [9.45, 36.3], gaul: [2.35, 47.5], milan: [9.19, 45.46], turin: [7.68, 45.07],
});
const east = draw([[25, 0], [120, 44]], {
  alexandria: [29.9, 31.2], berenice: [35.48, 23.91], ocelis: [43.3, 12.7], muziris: [76.2, 10.15], barygaza: [72.99, 21.7], antioch: [36.16, 36.2], palmyra: [38.27, 34.55], ctesiphon: [44.58, 33.09], charax: [47.6, 30.9], merv: [62.19, 37.66],
  kashgar: [75.99, 39.47], luoyang: [112.45, 34.62], rinan: [107.2, 16.8], samarkand: [66.97, 39.65], dunhuang: [94.66, 40.14], adulis: [39.66, 15.25],
});
fs.writeFileSync(new URL('../content/map-3.json', import.meta.url), JSON.stringify({w: W, h: H, land: near.land, pts: near.pts, east}));
console.log(near.land.length, near.pts, east.land.length);
