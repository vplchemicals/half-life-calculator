# Half-Life Calculator

A small JavaScript model that draws how the level of a medicine falls after a single dose and estimates how much is left at bedtime and on waking. It has no dependencies and runs in the browser or in Node.

The numbers in this version are for two prescription-only wakefulness medicines, modafinil and armodafinil. The code is maintained by [VPL Chemicals](https://vplchemicals.net/) and is the same model that runs in the [sleep timing calculator](https://vplchemicals.net/modafinil-armodafinil-sleep-calculator/).

!!! note
    This is an educational tool. It is not medical advice. Dose and timing are decisions for a prescriber or pharmacist.

## Try it

- [Live demo](https://vplchemicals.github.io/half-life-calculator/) in the browser
- [Embeddable widget](https://half-life-calculator-widget.netlify.app/) for your own page

## Install

There is no build step. Copy `core.js` into your project, or clone the repository:

```
git clone https://github.com/vplchemicals/half-life-calculator.git
cd half-life-calculator
node test.js
```

`test.js` checks the model against the published table values and fails if they change.

## Quick example

```js
const { estimate } = require('./core.js');

estimate('modafinil', '08:00', '22:30', 8, false);
// {
//   hoursToBedtime: 14.5,
//   levelAtBedtime: '43%',
//   levelOnWaking: '26%',
//   verdict: 'In line with a morning dose'
// }
```

The arguments are the ingredient name, the dose time, the bedtime, the hours of sleep, and whether the dose was taken with food.

## What the result means

Every level is a share of the peak, from 0 to 100 percent. It is not a blood concentration and it is not a prediction for one person. See [The model](method.md) for how it is calculated and where it stops being reliable.

## More

- [Curve data, 0 to 48 hours (Kaggle)](https://www.kaggle.com/datasets/vplchemicals/half-life-curves-modafinil-and-armodafinil)
- [Curve data on Hugging Face](https://huggingface.co/datasets/vplchemicals/half-life-curves)
- [Citable copy with a DOI (Figshare)](https://doi.org/10.6084/m9.figshare.35439130)
- [Four worked examples, with curves](https://half-life-worked-examples.onrender.com/)
- [Food and time to peak, with charts](https://half-life-food-effect.pages.dev/)
- [Plain-English glossary of the terms used here](https://half-life-glossary.mystrikingly.com/)
- [Plotting the curves in Python (Kaggle notebook)](https://www.kaggle.com/code/vplchemicals/plotting-half-life-curves-modafinil-armodafinil)
- [The demo as a Hugging Face Space](https://huggingface.co/spaces/vplchemicals/half-life-calculator)
- [Usage example (Gist)](https://gist.github.com/vplchemicals/a292656683298d1d0ef13c245e9ae6a0)
- [Build write-up (DEV)](https://dev.to/vplchemicals/building-a-browser-only-half-life-calculator-in-plain-javascript-1hi5)
- [Design notes (Hashnode)](https://vplchemicals.hashnode.dev/designing-a-health-calculator-making-estimates-clear-and-useful)

## Licence

MIT.
