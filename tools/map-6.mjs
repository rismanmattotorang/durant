// Regenerates content/map-6.json: Europe, the whole world, and the Old World from Tangier to China.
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
  london: [-0.12, 51.51], canterbury: [1.08, 51.28], oxford: [-1.26, 51.75], morebath: [-3.49, 51.0], york: [-1.08, 53.96], edinburgh: [-3.19, 55.95], bristol: [-2.59, 51.45], dublin: [-6.26, 53.35],
  paris: [2.35, 48.86], orleans: [1.91, 47.9], rouen: [1.1, 49.44], reims: [4.03, 49.26], agincourt: [2.14, 50.46], lyon: [4.84, 45.76], ghent: [3.72, 51.05], bruges: [3.22, 51.21], antwerp: [4.4, 51.22], brussels: [4.35, 50.85], rotterdam: [4.48, 51.92], amsterdam: [4.9, 52.37], nancy: [6.18, 48.69],
  geneva: [6.14, 46.2], basel: [7.59, 47.56], zurich: [8.54, 47.37], strasbourg: [7.75, 48.58], mainz: [8.27, 50], cologne: [6.96, 50.94], worms: [8.36, 49.63], marburg: [8.77, 50.81], munster: [7.63, 51.96], memmingen: [10.18, 47.98], frankenhausen: [11.1, 51.36], augsburg: [10.9, 48.37], nuremberg: [11.08, 49.45], constance: [9.18, 47.66], wittenberg: [12.65, 51.87], leipzig: [12.37, 51.34], erfurt: [11.03, 50.98], magdeburg: [11.63, 52.13], hamburg: [10, 53.55], lubeck: [10.69, 53.87],
  prague: [14.42, 50.09], tabor: [14.66, 49.41], vienna: [16.37, 48.21], krakow: [19.94, 50.06], frombork: [19.68, 54.36], konigsberg: [20.5, 54.71], buda: [19.04, 47.5], mohacs: [18.68, 45.99], trent: [11.12, 46.07], venice: [12.34, 45.44], padua: [11.88, 45.41], rome: [12.5, 41.9], naples: [14.27, 40.85],
  copenhagen: [12.57, 55.68], stockholm: [18.07, 59.33], turku: [22.27, 60.45], bergen: [5.32, 60.39], novgorod: [31.28, 58.52], moscow: [37.62, 55.75], kazan: [46.5, 55.79], constantinople: [28.98, 41.01], kosovo: [21.1, 42.7], salonica: [22.94, 40.64],
  toledo: [-4.03, 39.86], granada: [-3.6, 37.18], palos: [-6.89, 37.23], lisbon: [-9.14, 38.72], madrid: [-3.7, 40.42], pamplona: [-1.64, 42.81], ceuta: [-5.32, 35.89],
}, '50m');
const east = draw([[-105, -40], [152, 62]], {
  lisbon: [-9.14, 38.72], seville: [-6, 37.39], palos: [-6.89, 37.23], canaries: [-15.6, 28], bahamas: [-74.5, 24], hispaniola: [-71, 18.8], mexico: [-99.13, 19.43], cuzco: [-71.97, -13.53], panama: [-79.5, 9], brazil: [-39, -16.4], magellan: [-70, -39], guam: [144.8, 13.4], cebu: [123.9, 10.3], moluccas: [127.4, 0.8], timor: [125, -9],
  cape: [18.47, -34.36], mozambique: [40.7, -15], malindi: [40.1, -3.2], calicut: [75.77, 11.25], goa: [73.83, 15.5], malacca: [102.25, 2.19], macau: [113.5, 22.2], kagoshima: [130.56, 31.6], capeverde: [-23.6, 15], elmina: [-1.35, 5.08], lagos: [-8.67, 37.1], bojador: [-14.5, 26.1], kongo: [14.2, -6.3], rome: [12.5, 41.9], london: [-0.12, 51.51], constantinople: [28.98, 41.01], beijing: [116.4, 39.9], africa: [20, 5], europe: [10, 49], asia: [90, 40], namibia: [16.4, -28.6],
}, '110m');
const old = draw([[-19, -11], [126, 56.5]], {
  tangier: [-5.8, 35.77], tunis: [10.18, 36.8], alexandria: [29.9, 31.2], cairo: [31.24, 30.04], jerusalem: [35.22, 31.78], damascus: [36.29, 33.51], mecca: [39.83, 21.42], baghdad: [44.37, 33.31], shiraz: [52.53, 29.6], aden: [45.03, 12.79], mogadishu: [45.34, 2.04], kilwa: [39.5, -8.96], constantinople: [28.98, 41.01], sarai: [47, 48], samarkand: [66.97, 39.65], kabul: [69.17, 34.53], delhi: [77.21, 28.61], calicut: [75.77, 11.25], maldives: [73.5, 4.2], ceylon: [80.6, 7.3], bengal: [91.8, 22.3], sumatra: [97.1, 5.1], quanzhou: [118.6, 24.9], granada: [-3.6, 37.18], fez: [-5, 34.03], timbuktu: [-3, 16.77], walata: [-7.02, 17.3], mali: [-8.4, 11.4],
}, '110m');
fs.writeFileSync(new URL('../content/map-6.json', import.meta.url), JSON.stringify({w: W, h: H, land: near.land, pts: near.pts, east, old}));
console.log(near.land.length, east.land.length, old.land.length);
