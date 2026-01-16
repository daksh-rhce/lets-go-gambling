const express = require('express');
const path = require('path');

const app = express();
const PORT = 6789;

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint to get player balance
app.get('/api/balance', (req, res) => {
  // In a real app, this would come from a database
  // For now, we'll use session/localStorage on client side
  res.json({ balance: 1000 }); // Starting balance
});

// Start server
app.listen(PORT, () => {
  console.log(`🎰 Gambling game server running on http://localhost:${PORT}`);
});

