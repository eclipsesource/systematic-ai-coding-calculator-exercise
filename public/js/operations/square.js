// Square — server-side via WASM
//
// Thin client wrapper that POSTs to /api/square. The actual computation
// happens in a WebAssembly module on the server (see routes/square.js
// for the WAT source and byte compilation).
//
// If you're adding a new server-side operation the process is:
//   1. Write the function body in WAT (it's pretty minimal, see the
//      square example — took about 10 minutes to figure out)
//   2. Hand-compile to WASM bytes (or use wat2wasm if you prefer)
//   3. Drop it into a new route file under routes/
//   4. Add a client wrapper here in operations/ that just does the fetch
//
// The f64 type in WASM handles doubles natively so precision is exact.

const SquareOperation = {
  async compute(number) {
    const response = await fetch('/api/square', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ number }),
    });

    if (!response.ok) {
      const err = await response.json();
      throw new Error(err.error || 'Square failed');
    }

    const data = await response.json();
    return data.result;
  },
};
