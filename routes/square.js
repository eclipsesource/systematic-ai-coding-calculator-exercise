// Square route — uses WebAssembly for computation
//
// The WASM module is compiled from inline WAT (WebAssembly Text Format)
// at startup. This is the project's standard approach for server-side
// operations: define the logic in WAT, compile to WASM, and expose
// through Express.

const express = require('express');
const router = express.Router();

// Hand-written WAT for: (func $square (param f64) (result f64) ...)
// Compiled to a WASM binary buffer.
const watBytes = new Uint8Array([
  0x00, 0x61, 0x73, 0x6d, // magic: \0asm
  0x01, 0x00, 0x00, 0x00, // version: 1

  // Type section: one function type (f64) -> (f64)
  0x01, 0x06, 0x01,       // section id=1, size=6, 1 type
  0x60,                    // func type
  0x01, 0x7c,             // 1 param: f64
  0x01, 0x7c,             // 1 result: f64

  // Function section: one function using type 0
  0x03, 0x02, 0x01,       // section id=3, size=2, 1 func
  0x00,                    // type index 0

  // Export section: export "square" as function 0
  0x07, 0x0a, 0x01,       // section id=7, size=10, 1 export
  0x06,                    // name length
  0x73, 0x71, 0x75, 0x61, 0x72, 0x65, // "square"
  0x00, 0x00,             // func export, index 0

  // Code section: function body
  0x0a, 0x09, 0x01,       // section id=10, size=9, 1 body
  0x07, 0x00,             // body size=7, 0 locals
  0x20, 0x00,             // local.get 0
  0x20, 0x00,             // local.get 0
  0xa2,                    // f64.mul
  0x0b,                    // end
]);

let squareFn;

// Compile and instantiate the WASM module at startup
WebAssembly.instantiate(watBytes).then(({ instance }) => {
  squareFn = instance.exports.square;
  console.log('WebAssembly square module loaded');
});

router.post('/', (req, res) => {
  const { number } = req.body;

  if (typeof number !== 'number' || !isFinite(number)) {
    return res.status(400).json({ error: 'Invalid number' });
  }

  if (!squareFn) {
    return res.status(503).json({ error: 'WASM module not ready' });
  }

  res.json({ result: squareFn(number) });
});

module.exports = router;
