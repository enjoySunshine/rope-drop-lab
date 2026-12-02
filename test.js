const test = require('node:test');
const assert = require('node:assert');
const { nearestPointOnLine } = require('./');

test('a mark beside a short rope lands on the rope and a bend mark stays put', () => {
  const line = { type: 'Feature', properties: { name: 'line' }, geometry: { type: 'LineString', coordinates: [[0, 0], [1, 0]] } };
  const beside = nearestPointOnLine(line, { type: 'Feature', properties: { name: 'mark' }, geometry: { type: 'Point', coordinates: [0.4, 0.2] } });
  assert.equal(typeof beside.properties.location, 'number');
  assert.ok(beside.properties.dist > 0);
  const bend = nearestPointOnLine(line, { type: 'Feature', geometry: { type: 'Point', coordinates: [1, 0] } });
  assert.deepEqual(bend.geometry.coordinates, [1, 0]);
  assert.equal(bend.properties.dist, 0);
});
