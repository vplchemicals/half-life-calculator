# Functions

All functions are exported from `core.js`.

## `estimate(moleculeName, doseTime, bedTime, hoursOfSleep, withFood)`

The main entry point.

| Argument | Type | Example |
|---|---|---|
| `moleculeName` | string | `'modafinil'` or `'armodafinil'` |
| `doseTime` | string, 24-hour `HH:MM` | `'08:00'` |
| `bedTime` | string, 24-hour `HH:MM` | `'22:30'` |
| `hoursOfSleep` | number | `8` |
| `withFood` | boolean | `false` |

Returns an object with `hoursToBedtime`, `levelAtBedtime`, `levelOnWaking` and `verdict`.

## `buildCurve(molecule, withFood)`

Returns the curve for one entry of `MOLECULES` as a function of hours after the dose, already divided by its peak. Use it to draw a chart.

```js
const { buildCurve, MOLECULES } = require('./core.js');
const curve = buildCurve(MOLECULES.armodafinil, false);
```

## `hoursBetween(doseTime, bedTime)`

Hours from the dose to bedtime. It handles a bedtime after midnight.

```js
hoursBetween('14:00', '00:30'); // 10.5
```

## `band(gapHours)`

Maps the gap between dose and bedtime to one of the three result bands.

## `MOLECULES`

The table of half-lives and times to peak. Add an entry here to model another medicine with a single half-life, or with several parts as modafinil has.
