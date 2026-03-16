// Square operation — calls POST /api/square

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
