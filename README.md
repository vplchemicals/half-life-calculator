# half-life-calculator

A small JavaScript model that draws how the level of a medicine falls over time and estimates how much is left at bedtime and on waking. No libraries. It runs in the browser or in Node.

Live demo: https://vplchemicals.github.io/half-life-calculator/

Full version with the complete explanation: [sleep timing calculator](https://vplchemicals.net/modafinil-armodafinil-sleep-calculator/)

## Run it

```
node test.js      # checks the model against the published table values
```

Open `index.html` in a browser for the demo.

```js
const { estimate } = require('./core.js');
estimate('modafinil', '08:00', '22:30', 8, false);
// { hoursToBedtime: 14.5, levelAtBedtime: '43%', levelOnWaking: '26%', verdict: 'In line with a morning dose' }
```

## The model

One compartment, first-order absorption and first-order elimination.

- Elimination uses the half-life: `k = ln(2) / half-life`.
- Absorption rate `ka` is not published, so the code searches for the value that puts the peak at the published time to peak. For this model, time to peak is `ln(ka / ke) / (ka - ke)`. The search is a bisection with 80 steps.
- The curve is divided by its own peak, so every result is a share of the peak level (0 to 100%), not a blood concentration.

## Numbers used

| | Modafinil | Armodafinil |
|---|---|---|
| Half-life | two parts, about 5 h and about 15 h, half of the dose each | about 15 h |
| Time to peak, empty stomach | 3 h (label range 2 to 4 h) | 2 h |
| Extra time to peak with food | 1 h | 3 h (label range 2 to 4 h) |

Source: the US FDA prescribing information and the Australian TGA product information for modafinil and armodafinil.

## Check values

Share of peak level remaining, empty stomach. `test.js` fails if the code stops producing these.

| Hours after dose | Modafinil | Armodafinil |
|---|---|---|
| 8 | 69% | 78% |
| 12 | 51% | 65% |
| 16 | 39% | 54% |
| 24 | 24% | 37% |

## Result bands

The band comes only from the gap between dose time and bedtime: 12 hours or more, 9 to 12 hours, under 9 hours.

## Limits

- The inputs are published averages. Half-life differs between people with age, liver function and other medicines.
- The output is not a personal prediction and says nothing about how a person will feel or sleep.
- This is not medical advice. Modafinil and armodafinil are prescription-only medicines. Dose and timing are decisions for a prescriber or pharmacist.

## Related

- Live demo: https://vplchemicals.github.io/half-life-calculator/
- Embeddable widget and developer documentation: https://half-life-calculator-widget.netlify.app/
- Method and sources: https://vplchemicals.notion.site/Sleep-timing-calculator-method-and-sources-43abe998bf87800c811bf58fb7bc4c38
- Step-by-step notebook: https://observablehq.com/@vplchemicals/how-a-half-life-curve-is-calculated-step-by-step
- Runnable pen: https://codepen.io/VPLChemicals/pen/01a28803-4037-7efb-a7e4-21e6d4000270
- Chart of the curves: https://datawrapper.dwcdn.net/woYgG/1/
- Dataset (0 to 48 hours): https://www.kaggle.com/datasets/vplchemicals/half-life-curves-modafinil-and-armodafinil
- Development notes: https://vplchemicals.bearblog.dev/
- Mirror: https://gitlab.com/vplchemicals/half-life-calculator

## Cite

VPL Chemicals. half-life-calculator (v1.0.0). Zenodo. https://doi.org/10.5281/zenodo.25372063

## Licence

MIT. Maintained by VPL Chemicals.
