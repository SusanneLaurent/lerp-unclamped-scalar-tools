/**
 * Linear interpolation between two numbers with an unclamped parameter.
 *
 * The parameter `t` is not restricted to [0, 1]. Values outside that range
 * extrapolate beyond `a` and `b`, which is useful for animation curves,
 * physics integrators, and any place where overshoot is meaningful rather
 * than an error.
 *
 * Why this exists: most `lerp` helpers clamp `t` implicitly, which silently
 * hides overshoot bugs and makes it impossible to express extrapolation. The
 * trade-off here is that callers who do want clamping must clamp themselves;
 * the function stays a pure, branch-free affine combination.
 *
 * Edge cases: `t` of `NaN` produces `NaN` (IEEE-754 propagation), and
 * `Infinity`/`-Infinity` produce `Infinity`/`-Infinity` unless the endpoints
 * are chosen such that the product is `NaN` (for example `0 * Infinity`).
 * The implementation does not special-case these; it returns whatever the
 * arithmetic yields.
 *
 * @param {number} a - The value at `t === 0`.
 * @param {number} b - The value at `t === 1`.
 * @param {number} t - The interpolation parameter; may be outside [0, 1].
 * @returns {number} `a + (b - a) * t`, computed without branching.
 */
export function lerpUnclamped(a, b, t) {
  return a + (b - a) * t;
}
