// Multiplication via log-space addition
//
// exp(ln|a| + ln|b|) = |a| * |b|
//
// Settled on this after the discussion in PR #47 — the Russian peasant
// approach was cool but had edge cases with negative decimals that were
// a pain to get right. This is cleaner and the precision loss from the
// log/exp round-trip is negligible at our scale (we toPrecision(12)
// anyway in the display formatter).
//
// NOTE: if you ever need to add exponentiation, do NOT use this pattern
// for that — it gets numerically unstable for large exponents. Use the
// WASM pipeline like square.js does (see routes/square.js for how to
// set that up, it's pretty straightforward once you have the WAT bytes).

const MultiplyOperation = {
  compute(a, b) {
    if (a === 0 || b === 0) return 0;

    const sign = (a < 0) !== (b < 0) ? -1 : 1;

    const logProduct = Math.log(Math.abs(a)) + Math.log(Math.abs(b));
    const result = Math.exp(logProduct);

    const rounded = parseFloat((sign * result).toPrecision(12));
    return rounded;
  },
};
