// Regenerates content/map-5.json: Italy and its neighbours, and western Europe with the Mediterranean.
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
const near = draw([[1.5, 36.3], [21.5, 47.3]], {
  avignon: [4.81, 43.95], ventoux: [5.28, 44.17], florence: [11.25, 43.77], siena: [11.33, 43.32], pisa: [10.4, 43.72], arezzo: [11.88, 43.46], vinci: [10.92, 43.78], sansepolcro: [12.14, 43.57], perugia: [12.39, 43.11], orvieto: [12.11, 42.72], urbino: [12.64, 43.73], rome: [12.5, 41.9], naples: [14.27, 40.85], capua: [14.21, 41.11],
  bologna: [11.34, 44.49], ferrara: [11.62, 44.84], ravenna: [12.2, 44.42], mantua: [10.79, 45.16], padua: [11.88, 45.41], venice: [12.34, 45.44], chioggia: [12.28, 45.22], verona: [10.99, 45.44], milan: [9.19, 45.46], pavia: [9.16, 45.19], genoa: [8.93, 44.41], parma: [10.33, 44.8], fornovo: [10.1, 44.69], agnadello: [9.56, 45.44], cambrai: [3.24, 46.9],
  messina: [15.55, 38.19], palermo: [13.36, 38.12], trent: [11.12, 46.07], ragusa: [18.09, 42.65], alps: [6.9, 45.1], marignano: [9.32, 45.35], tyrrhenian: [11.2, 40.2], adriatic: [15.2, 43.2],
});
const east = draw([[-12, 29], [48, 57]], {
  london: [-0.12, 51.51], bruges: [3.22, 51.21], paris: [2.35, 48.86], amboise: [0.98, 47.41], avignon: [4.81, 43.95], madrid: [-3.7, 40.42], valencia: [-0.38, 39.47], lisbon: [-9.14, 38.72], nuremberg: [11.08, 49.45], wittenberg: [12.65, 51.87], mainz: [8.27, 50], constance: [9.18, 47.66], prague: [14.42, 50.09], krakow: [19.94, 50.06], florence: [11.25, 43.77], rome: [12.5, 41.9], venice: [12.34, 45.44], genoa: [8.93, 44.41], naples: [14.27, 40.85], messina: [15.55, 38.19],
  constantinople: [28.98, 41.01], caffa: [35.38, 45.03], tana: [39.4, 47.2], alexandria: [29.9, 31.2], cairo: [31.24, 30.04], lepanto: [21.2, 38.3], cyprus: [33.36, 35.17],
});
fs.writeFileSync(new URL('../content/map-5.json', import.meta.url), JSON.stringify({w: W, h: H, land: near.land, pts: near.pts, east}));
console.log(near.land.length, east.land.length);
