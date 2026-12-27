// Regenerates content/map-4.json: Europe, the Mediterranean and the Near East, and the wider world of the Vikings.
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
const near = draw([[-30, 19], [80, 65.5]], {
  rome: [12.5, 41.9], ravenna: [12.2, 44.42], constantinople: [28.98, 41.01], adrianople: [26.56, 41.68], athens: [23.73, 37.98], alexandria: [29.9, 31.2], carthage: [10.32, 36.85], hippo: [7.75, 36.88], antioch: [36.16, 36.2], jerusalem: [35.23, 31.78], damascus: [36.3, 33.51], jerash: [35.9, 32.28],
  ctesiphon: [44.58, 33.09], baghdad: [44.37, 33.32], basra: [47.8, 30.5], gundeshapur: [48.52, 32.28], nineveh: [43.15, 36.36], nishapur: [58.8, 36.21], isfahan: [51.67, 32.65], bukhara: [64.42, 39.77], samarkand: [66.97, 39.65], talas: [71.38, 42.9],
  mecca: [39.83, 21.42], medina: [39.61, 24.47], cairo: [31.24, 30.04], kairouan: [10.1, 35.68], fez: [-5, 34.03], cordoba: [-4.78, 37.89], toledo: [-4.02, 39.86], granada: [-3.6, 37.18], tours: [0.69, 47.39], roncesvalles: [-1.32, 43.01],
  paris: [2.35, 48.86], chartres: [1.49, 48.45], troyes: [4.08, 48.3], clermont: [3.08, 45.78], albi: [2.15, 43.93], aachen: [6.08, 50.78], cologne: [6.96, 50.94], verdun: [5.38, 49.16], worms: [8.36, 49.63], canossa: [10.46, 44.58], assisi: [12.61, 43.07], florence: [11.25, 43.77], venice: [12.34, 45.44], bologna: [11.34, 44.49], montecassino: [13.81, 41.49], pisa: [10.4, 43.72], palermo: [13.36, 38.12],
  canterbury: [1.08, 51.28], london: [-0.12, 51.51], oxford: [-1.26, 51.75], jarrow: [-1.48, 54.98], lindisfarne: [-1.8, 55.68], iona: [-6.41, 56.33], kells: [-6.88, 53.73], thingvellir: [-21.12, 64.26], birka: [17.55, 59.33], hedeby: [9.57, 54.49], lubeck: [10.69, 53.87], novgorod: [31.27, 58.52], kyiv: [30.52, 50.45], preslav: [26.8, 43.16], thessalonica: [22.94, 40.64], velehrad: [17.39, 49.1], acre: [35.08, 32.93], damietta: [31.81, 31.42], bruges: [3.22, 51.21], danube: [27.3, 44.1], volga: [49.1, 54.9], thrace: [27, 42.5], pannonia: [19, 46.5], denmark: [9.5, 56], elbe: [12, 52], poland: [24, 51], steppe: [48, 48], saxony: [9.2, 53.3], york: [-1.08, 53.96], tunisia: [10, 36], manzikert: [42.54, 39.14],
});
const east = draw([[-66, 19], [66, 68]], {
  vinland: [-55.53, 51.6], greenland: [-45.4, 61.1], thingvellir: [-21.12, 64.26], bergen: [5.32, 60.39], lindisfarne: [-1.8, 55.68], dublin: [-6.26, 53.35], paris: [2.35, 48.86], rouen: [1.1, 49.44], birka: [17.55, 59.33], hedeby: [9.57, 54.49], ladoga: [32.3, 60], novgorod: [31.27, 58.52], kyiv: [30.52, 50.45], constantinople: [28.98, 41.01],
  bulgar: [49.06, 54.98], itil: [47.9, 46.1], baghdad: [44.37, 33.32], gibraltar: [-5.6, 35.95], lisbon: [-9.2, 38.7], pisa: [10.3, 43.7], rayy: [51.44, 35.6], london: [-0.12, 51.51],
});
fs.writeFileSync(new URL('../content/map-4.json', import.meta.url), JSON.stringify({w: W, h: H, land: near.land, pts: near.pts, east}));
console.log(near.land.length, east.land.length);
