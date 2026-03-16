const express = require('express');
const router = express.Router();

router.post('/', (req, res) => {
  const { number } = req.body;

  if (typeof number !== 'number' || !isFinite(number)) {
    return res.status(400).json({ error: 'Invalid number' });
  }

  res.json({ result: number * number });
});

module.exports = router;
