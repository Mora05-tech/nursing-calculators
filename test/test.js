const assert = require('assert');
const c = require('../src/nursing-calc.js');
const near = (a, b, e = 0.01) => assert(Math.abs(a - b) <= e, a + ' vs ' + b);
// BMI: 70 kg, 170 cm = 24.22 (healthy); CDC thresholds
near(c.bmi(70, 170).value, 24.22); assert.equal(c.bmi(70, 170).category, 'healthy');
assert.equal(c.bmi(50, 180).category, 'underweight');
assert.equal(c.bmi(80, 170).category, 'overweight');
assert.equal(c.bmi(100, 170).category, 'obesity');
// Drip: StatPearls example 250 mL over 30 min, 10 gtt/mL = ~83
near(c.dripRate(250, 10, 30), 83.33); near(c.dripRate(100, 10, 10), 100);
// Pump: 1000 mL over 4 h = 250 mL/h (BD tip sheet)
near(c.pumpRate(1000, 4), 250);
near(c.weightBasedDose(15, 20), 300);
near(c.volumeToGive(250, 500, 2), 1);
near(c.map(120, 80), 93.33);
near(c.bsaMosteller(180, 80), 2.0); near(c.bsaMosteller(170, 70), 1.818, 0.001);
assert.deepEqual(c.gcs(4, 5, 6), { total: 15, notation: 'E4V5M6' });
assert.equal(c.gcs(1, 1, 1).total, 3);
assert.throws(() => c.gcs(5, 1, 1));
near(c.kgToLb(1), 2.2046, 0.0001); near(c.lbToKg(154), 69.85, 0.01);
near(c.celsiusToFahrenheit(37), 98.6); near(c.fahrenheitToCelsius(212), 100);
near(c.convertMass(0.5, 'g', 'mg'), 500); near(c.convertMass(250, 'mcg', 'mg'), 0.25);
assert.throws(() => c.bmi(0, 170)); assert.throws(() => c.map(80, 120));
console.log('all tests passed');
