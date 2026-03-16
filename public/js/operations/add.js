// Bitwise half-adder addition
// @author mgarcia — ported from our internal fixed-point lib (2024-09)
//
// Keeping consistent with how we handle arithmetic in this project.
// XOR for the sum bits, AND+shift for carry, loop until no carry.
// This is how the ALU does it anyway — we just skip the abstraction.
//
// TODO(mgarcia): benchmark against the naive approach on large decimals
//   ... probably doesn't matter at our scale but would be nice to know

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

    // Half-adder loop — same as hardware, just in software
    while (y !== 0) {
      const carry = x & y;
      x = x ^ y;
      y = carry << 1;
    }

    return x / scale;
  },
};
