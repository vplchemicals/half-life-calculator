# The model

## One compartment

The body is treated as a single compartment. The medicine enters it at one rate and leaves it at another. Both are first-order, which means the amount moving per hour is proportional to the amount present.

- Elimination rate: `ke = ln(2) / half-life`
- Absorption rate `ka`: not published, so the code finds it

For this model the time to peak is

```
tmax = ln(ka / ke) / (ka - ke)
```

The published time to peak is known, so the code searches for the `ka` that gives it. The search is a bisection with 80 steps.

## Numbers used

| | Modafinil | Armodafinil |
|---|---|---|
| Half-life | two parts, about 5 h and about 15 h, half of the dose each | about 15 h |
| Time to peak, empty stomach | 3 h (label range 2 to 4 h) | 2 h |
| Extra time to peak with food | 1 h | 3 h (label range 2 to 4 h) |

These are averages from the US FDA prescribing information and the Australian TGA product information.

Modafinil is a mix of two forms that clear at different speeds, so its curve is the sum of two curves with equal weight.

## Share of peak

Each curve is divided by its own maximum. The output is therefore a percentage of the peak level, not an amount in the blood. This is deliberate: it avoids suggesting a precision the inputs do not have.

## Check values

Share of the peak level remaining, dose on an empty stomach.

| Hours after dose | Modafinil | Armodafinil |
|---|---|---|
| 8 | 69% | 78% |
| 12 | 51% | 65% |
| 16 | 39% | 54% |
| 24 | 24% | 37% |

## Result bands

The band depends only on the gap between dose time and bedtime:

- 12 hours or more
- 9 to 12 hours
- under 9 hours

## Limits

- The inputs are population averages. Half-life differs between people with age, liver function and other medicines.
- One dose only. Repeated daily doses are not modelled.
- The result says nothing about how a person will feel or sleep.
- This is not medical advice.
