/* Nursing Calculators - formulas for study and double-checking. Not for clinical decisions. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.NursingCalc = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  function num(v, name) {
    if (typeof v !== 'number' || !isFinite(v)) throw new Error(name + ' must be a number');
    return v;
  }
  function pos(v, name) {
    num(v, name);
    if (v <= 0) throw new Error(name + ' must be greater than 0');
    return v;
  }

  // BMI = kg / m^2. Categories: CDC adult categories.
  function bmi(weightKg, heightCm) {
    pos(weightKg, 'weightKg'); pos(heightCm, 'heightCm');
    var m = heightCm / 100;
    var value = weightKg / (m * m);
    var cat = value < 18.5 ? 'underweight' : value < 25 ? 'healthy' : value < 30 ? 'overweight' : 'obesity';
    return { value: value, category: cat };
  }

  // Drip rate (gtt/min) = volume(mL) x drop factor(gtt/mL) / time(min)
  function dripRate(volumeMl, dropFactor, timeMin) {
    pos(volumeMl, 'volumeMl'); pos(dropFactor, 'dropFactor'); pos(timeMin, 'timeMin');
    return volumeMl * dropFactor / timeMin;
  }

  // Pump rate (mL/h) = volume(mL) / time(h)
  function pumpRate(volumeMl, timeHours) {
    pos(volumeMl, 'volumeMl'); pos(timeHours, 'timeHours');
    return volumeMl / timeHours;
  }

  // Weight-based dose: dose(mg) = ordered mg/kg x weight(kg)
  function weightBasedDose(mgPerKg, weightKg) {
    pos(mgPerKg, 'mgPerKg'); pos(weightKg, 'weightKg');
    return mgPerKg * weightKg;
  }

  // Volume to give (mL) = desired dose / dose on hand x volume on hand ("desired over have")
  function volumeToGive(desiredMg, availableMg, availableMl) {
    pos(desiredMg, 'desiredMg'); pos(availableMg, 'availableMg'); pos(availableMl, 'availableMl');
    return desiredMg / availableMg * availableMl;
  }

  // MAP = (SBP + 2 x DBP) / 3
  function map(systolic, diastolic) {
    pos(systolic, 'systolic'); pos(diastolic, 'diastolic');
    if (diastolic > systolic) throw new Error('diastolic cannot exceed systolic');
    return (systolic + 2 * diastolic) / 3;
  }

  // BSA (Mosteller 1987) = sqrt(height(cm) x weight(kg) / 3600), m^2
  function bsaMosteller(heightCm, weightKg) {
    pos(heightCm, 'heightCm'); pos(weightKg, 'weightKg');
    return Math.sqrt(heightCm * weightKg / 3600);
  }

  // Glasgow Coma Scale: E 1-4, V 1-5, M 1-6, total 3-15
  function gcs(eye, verbal, motor) {
    var r = { eye: [1, 4], verbal: [1, 5], motor: [1, 6] };
    var v = { eye: eye, verbal: verbal, motor: motor };
    Object.keys(r).forEach(function (k) {
      if (!Number.isInteger(v[k]) || v[k] < r[k][0] || v[k] > r[k][1])
        throw new Error(k + ' must be an integer from ' + r[k][0] + ' to ' + r[k][1]);
    });
    return { total: eye + verbal + motor, notation: 'E' + eye + 'V' + verbal + 'M' + motor };
  }

  // Unit conversions (exact definitions)
  var LB_PER_KG = 1 / 0.45359237;
  function kgToLb(kg) { return num(kg, 'kg') * LB_PER_KG; }
  function lbToKg(lb) { return num(lb, 'lb') * 0.45359237; }
  function celsiusToFahrenheit(c) { return num(c, 'c') * 9 / 5 + 32; }
  function fahrenheitToCelsius(f) { return (num(f, 'f') - 32) * 5 / 9; }
  var MASS_TO_MG = { g: 1000, mg: 1, mcg: 0.001 };
  function convertMass(value, from, to) {
    num(value, 'value');
    if (!(from in MASS_TO_MG) || !(to in MASS_TO_MG)) throw new Error('unit must be g, mg or mcg');
    return value * MASS_TO_MG[from] / MASS_TO_MG[to];
  }

  return { bmi: bmi, dripRate: dripRate, pumpRate: pumpRate, weightBasedDose: weightBasedDose,
    volumeToGive: volumeToGive, map: map, bsaMosteller: bsaMosteller, gcs: gcs,
    kgToLb: kgToLb, lbToKg: lbToKg, celsiusToFahrenheit: celsiusToFahrenheit,
    fahrenheitToCelsius: fahrenheitToCelsius, convertMass: convertMass };
});
