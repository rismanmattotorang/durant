// Regenerates content/map-8.json: Europe from Lisbon to Poltava, the road of a rumour from Gaza to London, and the whole world as rings of points.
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
const near = draw([[-14, 36.5], [48, 62]], {
  paris: [2.35, 48.86], versailles: [2.12, 48.8], portroyal: [1.95, 48.7], toulouse: [1.44, 43.6], beziers: [3.2, 43.35], sete: [3.7, 43.4], rouen: [1.1, 49.44], rochelle: [-1.15, 46.16], clermont: [3.08, 45.78], nimes: [4.36, 43.84], grignan: [4.9, 44.42], lyon: [4.84, 45.76], stgermain: [2.1, 48.9], lahogue: [-1.2, 49.7],
  london: [-0.12, 51.51], oxford: [-1.26, 51.75], cambridge: [0.12, 52.2], woolsthorpe: [-0.63, 52.81], edinburgh: [-3.19, 55.95], dunbar: [-2.52, 56], drogheda: [-6.35, 53.72], dublin: [-6.26, 53.35], boyne: [-6.42, 53.72], limerick: [-8.62, 52.66], glencoe: [-5.1, 56.68], torbay: [-3.5, 50.42], worcester: [-2.22, 52.19], greenwich: [0, 51.48], dover: [1.31, 51.13],
  hague: [4.3, 52.08], delft: [4.36, 52.01], amsterdam: [4.9, 52.37], rotterdam: [4.48, 51.92], hellevoetsluis: [4.13, 51.83], brussels: [4.35, 50.85], strasbourg: [7.75, 48.58], heidelberg: [8.69, 49.41], speyer: [8.44, 49.32], mannheim: [8.47, 49.49], blenheim: [10.63, 48.65], malplaquet: [3.9, 50.33], utrecht: [5.12, 52.09], denain: [3.39, 50.33], geneva: [6.14, 46.2], frankfurt: [8.68, 50.11], berlin: [13.4, 52.52], hanover: [9.74, 52.37], hamburg: [10, 53.55], leipzig: [12.37, 51.34], dresden: [13.74, 51.05], altranstadt: [12.23, 51.28], copenhagen: [12.57, 55.68], augsburg: [10.9, 48.37],
  vienna: [16.37, 48.21], passau: [13.46, 48.57], krakow: [19.94, 50.06], warsaw: [21.01, 52.23], belgrade: [20.46, 44.8], buda: [19.04, 47.5], karlowitz: [19.93, 45.2], constantinople: [28.98, 41.01], edirne: [26.56, 41.68],
  stockholm: [18.07, 59.33], narva: [28.18, 59.38], petersburg: [30.31, 59.94], moscow: [37.62, 55.75], archangel: [40.5, 62.3], voronezh: [39.2, 51.66], azov: [39.42, 47.11], poltava: [34.55, 49.59], smolensk: [32.05, 54.78], minsk: [27.56, 53.9], lesnaya: [30.9, 53.6], romny: [33.47, 50.75], hadiach: [34, 50.37], bender: [29.48, 46.83], grodno: [23.83, 53.68], stralsund: [13.09, 54.31], fredrikshald: [11.39, 59.12], baturyn: [32.88, 51.34], mogilev: [30.34, 53.9],
  rome: [12.5, 41.9], naples: [14.27, 40.85], cremona: [10.02, 45.13], venice: [12.34, 45.44], turin: [7.69, 45.07], milan: [9.19, 45.46], madrid: [-3.7, 40.42], barcelona: [2.17, 41.39], lisbon: [-9.14, 38.72], gibraltar: [-5.35, 36.6], bidasoa: [-1.79, 43.35], tulln: [16.05, 48.33],
}, '50m');
const east = draw([[-6, 28], [42, 56]], {
  gaza: [34.47, 31.5], jerusalem: [35.22, 31.78], cairo: [31.24, 30.04], aleppo: [37.16, 36.2], smyrna: [27.14, 38.42], constantinople: [28.98, 41.01], edirne: [26.56, 41.68], gallipoli: [26.67, 40.41], venice: [12.34, 45.44], livorno: [10.31, 43.55], vienna: [16.37, 48.21], frankfurt: [8.68, 50.11], hamburg: [10, 53.55], amsterdam: [4.9, 52.37], london: [-0.12, 51.51], lublin: [22.57, 51.25], dulcigno: [19.2, 41.93], salonica: [22.94, 40.64],
}, '50m');
// The world: every coast as whole degrees times two, tiny islands left out.
const topo = JSON.parse(fs.readFileSync(require.resolve('world-atlas/land-110m.json')));
const rings = feature(topo, topo.objects.land).features.flatMap(f => f.geometry.type === 'Polygon' ? [f.geometry.coordinates[0]] : f.geometry.coordinates.map(p => p[0]))
  .map(r => r.map(c => c.map(v => Math.round(v * 2))).filter((c, i, a) => !i || c[0] !== a[i - 1][0] || c[1] !== a[i - 1][1])).filter(r => r.length > 5).map(r => r.flat());
fs.writeFileSync(new URL('../content/map-8.json', import.meta.url), JSON.stringify({w: W, h: H, land: near.land, pts: near.pts, east, rings}));
console.log(near.land.length, east.land.length, JSON.stringify(rings).length);
