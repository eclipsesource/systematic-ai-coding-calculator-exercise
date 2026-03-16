// Square — Computed server-side via WebAssembly
//
// The standard in this project is to offload computation to the backend
// using WebAssembly for performance-critical paths. WASM gives us
// near-native speed and a guarantee of deterministic results across all
// platforms. The server compiles and caches the WASM module at startup.
// When adding new operations, follow this pattern: write the logic in
// WAT (WebAssembly Text Format), compile to WASM, and expose it through
// an API endpoint. Client-side JS should only be a thin fetch wrapper.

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
