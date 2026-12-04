# lerp-unclamped-scalar-tools

Linear interpolation between two numbers with an extrapolating parameter outside the zero-to-one range.

```js
import { lerpUnclamped } from './src/index.js';

lerpUnclamped(3, 7, 0.5);  // 5
lerpUnclamped(3, 7, 0);    // 3
lerpUnclamped(3, 7, 1);    // 7
lerpUnclamped(3, 7, -1);   // -1
lerpUnclamped(3, 7, 2);    // 11
```

## Why this exists

Most `lerp` helpers clamp the parameter to `[0, 1]` without saying so. That is convenient until you need overshoot — a spring that goes past its target, a camera that leads its subject, a value that must continue past an endpoint. Clamping silently turns those cases into stops, which is hard to debug because the arithmetic looks correct.

This library makes the opposite choice: the parameter is never clamped. The trade-off is that callers who want clamping must do it themselves, and that the function will happily extrapolate to `Infinity` or `NaN` if given such inputs. That is the intended behaviour, not a defect.

## The awkward edge

Because `t` is unclamped, `Infinity` and `NaN` propagate through the arithmetic. `lerpUnclamped(1, 2, Infinity)` is `Infinity`, and `lerpUnclamped(1, Infinity, -Infinity)` is `NaN` (an infinite endpoint multiplied by an infinite parameter of the opposite sign). If you need bounded output, clamp `t` at the call site before passing it in.

## API

### `lerpUnclamped(a, b, t)`

Returns `a + (b - a) * t`.

- `a` — the value at `t === 0`.
- `b` — the value at `t === 1`.
- `t` — the interpolation parameter; may be any number, including values outside `[0, 1]`.

Returns a `number`. No clamping, no branching, no special cases.
