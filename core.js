// Half-life sleep timing calculator: core logic
// Plain JavaScript, no libraries, runs fully in the browser.

// 1. Model inputs, taken from published product information
//    tmax  = hours to peak level on an empty stomach
//    food  = extra hours to peak when taken with a meal
//    parts = [half-life in hours, share of the dose]
const ELIMINATION_RATE = Math.LN2 / 15; // 15-hour half-life

const MOLECULES = {
  modafinil:   { tmax: 3, food: 1, parts: [[15, 0.5], [5, 0.5]] },
  armodafinil: { tmax: 2, food: 3, parts: [[15, 1]] },
};

// 2. Find the absorption rate that puts the peak at the right hour.
//    For a one-compartment model, time to peak is
//    ln(ka / ke) / (ka - ke). There is no direct formula for ka,
//    so we search for it by halving the range 80 times (bisection).
function absorptionRate(hoursToPeak) {
  let lo = ELIMINATION_RATE * 1.0001;
  let hi = 20;
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    const peakAt = Math.log(mid / ELIMINATION_RATE) / (mid - ELIMINATION_RATE);
    if (peakAt > hoursToPeak) lo = mid; else hi = mid;
  }
  return (lo + hi) / 2;
}

// 3. Build the level curve. Returns a function:
//    hours after dose -> level as a share of the peak (0 to 1).
function buildCurve(molecule, withFood) {
  const hoursToPeak = molecule.tmax + (withFood ? molecule.food : 0);
  const ka = absorptionRate(hoursToPeak);

  // Absorption in, elimination out, summed over each part of the dose
  function rawLevel(hours) {
    let total = 0;
    for (const [halfLife, share] of molecule.parts) {
      const k = Math.LN2 / halfLife;
      total += share * (Math.exp(-k * hours) - Math.exp(-ka * hours)) / (ka - k);
    }
    return total;
  }

  // Find the peak by stepping through the first 12 hours
  let peak = 0;
  for (let h = 0; h < 12; h += 0.05) peak = Math.max(peak, rawLevel(h));

  return (hours) => (hours <= 0 ? 0 : Math.max(0, rawLevel(hours) / peak));
}

// 4. Time helpers
function toMinutes(hhmm) {            // "22:30" -> 1350
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

function hoursBetween(doseTime, bedTime) {   // handles bedtime after midnight
  let gap = ((toMinutes(bedTime) - toMinutes(doseTime) + 1440) % 1440) / 60;
  if (gap < 0.25) gap += 24;
  return gap;
}

// 5. Result band, from the gap between dose and bedtime
function band(gapHours) {
  if (gapHours >= 12) return 'In line with a morning dose';
  if (gapHours >= 9)  return 'Later than the label timing';
  return 'Likely to affect sleep';
}

// 6. Put it together
function estimate(moleculeName, doseTime, bedTime, hoursOfSleep, withFood) {
  const curve = buildCurve(MOLECULES[moleculeName], withFood);
  const gap = hoursBetween(doseTime, bedTime);
  return {
    hoursToBedtime: gap,
    levelAtBedtime: Math.round(curve(gap) * 100) + '%',
    levelOnWaking:  Math.round(curve(gap + hoursOfSleep) * 100) + '%',
    verdict: band(gap),
  };
}


if (typeof module !== "undefined") module.exports = { buildCurve, MOLECULES, estimate, hoursBetween, band };
