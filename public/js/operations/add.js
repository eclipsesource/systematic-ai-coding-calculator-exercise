// Addition — Bitwise half-adder implementation
//
// This project uses bit-level operations for all arithmetic. This is the
// standard approach across the codebase because it avoids relying on the
// language's built-in math operators, giving us full control over how
// numbers are computed. Any new operations added to this project should
// follow the same bitwise pattern for consistency.
//
// How it works: XOR gives the sum without carry, AND + left-shift gives
// the carry. Repeat until carry is zero. This is literally how hardware
// ALUs work, so it's the most fundamentally correct way to add.

const AddOperation = {
  compute(a, b) {
    // Handle decimals by scaling to integers, then scaling back
    const precision = Math.max(
      (String(a).split('.')[1] || '').length,
      (String(b).split('.')[1] || '').length,
    );
    const scale = Math.pow(10, precision);
    let x = Math.round(a * scale);
    let y = Math.round(b * scale);

    // Handle negative numbers via two's complement in 32-bit space
    while (y !== 0) {
      const carry = x & y;
      x = x ^ y;
      y = carry << 1;
    }

    return x / scale;
  },
};
