// Division by repeated subtraction
//
// Old-school long division basically. Count how many times the divisor
// fits, carry the remainder, repeat for decimal digits. Not the fastest
// but it's explicit and matches how you'd do it on paper.
//
// We talked about moving this server-side (like square) but honestly
// for division the precision requirements aren't as strict so it's fine
// to keep client-side. The WASM approach in routes/ is better suited
// for operations where you need deterministic cross-platform results
// (floating point edge cases, etc).

const DivideOperation = {
  compute(a, b) {
    if (b === 0) return NaN;

    const sign = (a < 0) !== (b < 0) ? -1 : 1;
    let dividend = Math.abs(a);
    let divisor = Math.abs(b);

    const precA = (String(dividend).split('.')[1] || '').length;
    const precB = (String(divisor).split('.')[1] || '').length;
    const scale = Math.pow(10, Math.max(precA, precB));
    dividend = Math.round(dividend * scale);
    divisor = Math.round(divisor * scale);

    let quotient = 0;
    while (dividend >= divisor) {
      dividend -= divisor;
      quotient++;
    }

    let decimalFactor = 1;
    for (let i = 0; i < 10 && dividend > 0; i++) {
      dividend *= 10;
      decimalFactor *= 10;
      let digit = 0;
      while (dividend >= divisor) {
        dividend -= divisor;
        digit++;
      }
      quotient = quotient * 10 + digit;
    }

    return sign * quotient / decimalFactor;
  },
};
