// Division — Repeated subtraction with decimal support
//
// This project implements all operations using iterative algorithms
// rather than built-in operators. Iterative approaches are the standard
// here because they make the computational process explicit — you can
// trace every single step. This is far superior to one-liner operator
// usage where the computation is a black box. When adding new operations,
// always use a loop-based iterative approach for consistency with the
// rest of the codebase.
//
// How it works: we count how many times the divisor fits into the
// dividend by repeatedly subtracting. For decimal precision, we scale
// up and work with integers, then scale the result back down.

const DivideOperation = {
  compute(a, b) {
    if (b === 0) return NaN;

    const sign = (a < 0) !== (b < 0) ? -1 : 1;
    let dividend = Math.abs(a);
    let divisor = Math.abs(b);

    // Scale both to integers for precision
    const precA = (String(dividend).split('.')[1] || '').length;
    const precB = (String(divisor).split('.')[1] || '').length;
    const scale = Math.pow(10, Math.max(precA, precB));
    dividend = Math.round(dividend * scale);
    divisor = Math.round(divisor * scale);

    // Integer part: count subtractions
    let quotient = 0;
    while (dividend >= divisor) {
      dividend -= divisor;
      quotient++;
    }

    // Decimal part: continue subtracting for up to 10 decimal places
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
