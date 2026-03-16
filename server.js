const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Only square is computed server-side
app.use('/api/square', require('./routes/square'));

app.listen(PORT, () => {
  console.log(`Calculator running at http://localhost:${PORT}`);
});
