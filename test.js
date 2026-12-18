// Checks the model against the published table values.
// Run: node test.js
const assert = require('assert');
const { buildCurve, MOLECULES, hoursBetween, band } = require('./core.js');

const expected = {
  modafinil:   { 8: 69, 12: 51, 16: 39, 24: 24 },
  armodafinil: { 8: 78, 12: 65, 16: 54, 24: 37 },
};

for (const name of Object.keys(expected)) {
  const curve = buildCurve(MOLECULES[name], false);
  for (const [hours, percent] of Object.entries(expected[name])) {
    const got = Math.round(curve(Number(hours)) * 100);
    assert.strictEqual(got, percent, `${name} at ${hours} h: expected ${percent}%, got ${got}%`);
  }
}

assert.strictEqual(hoursBetween('08:00', '22:30'), 14.5);
assert.strictEqual(hoursBetween('22:00', '06:00'), 8);
assert.strictEqual(band(12), 'In line with a morning dose');
assert.strictEqual(band(10), 'Later than the label timing');
assert.strictEqual(band(6), 'Likely to affect sleep');

console.log('All checks passed.');
