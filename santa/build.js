// Genera index.html con el mapa y las ciudades incluidos.
// Uso: npm i world-atlas@2 topojson-client@3 all-the-cities@3 && node build.js
const fs = require('fs');
const topojson = require('topojson-client');
const world = require('world-atlas/land-110m.json');
const r = v => Math.round(v * 100) / 100;
// Evita rayas al cruzar la línea de fecha: longitudes continuas y copias desplazadas 360°.
function unwrap(ring) {
  let off = 0;
  const out = ring.map(([x, y], i) => {
    if (i) { const d = x - ring[i - 1][0]; if (d > 180) off -= 360; else if (d < -180) off += 360; }
    return [r(x + off), r(y)];
  });
  const first = out[0][0], last = out[out.length - 1][0];
  if (Math.abs(last - first) > 180) out.push([last, -90], [first, -90]); // rodea el Polo Sur
  return out;
}
const land = topojson.feature(world, world.objects.land).features
  .flatMap(f => f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates)
  .flatMap(p => p.map(unwrap));
const cities = require('all-the-cities')
  .filter(c => c.population >= 20000 && c.featureCode !== 'PPLX')
  .map(c => [r(c.loc.coordinates[0]), r(c.loc.coordinates[1]), c.population]);
const tpl = fs.readFileSync(__dirname + '/template.html', 'utf8');
fs.writeFileSync(__dirname + '/index.html', tpl.replace('/*DATA*/null', () => JSON.stringify({ land, cities })));
console.log(cities.length, 'ciudades');
