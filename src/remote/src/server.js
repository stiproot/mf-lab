const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Enable CORS for the host application
app.use(cors());

// Serve static files from dist directory
app.use(express.static(path.join(__dirname, '../dist')));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'D3 Remote is running' });
});

app.listen(PORT, () => {
  console.log(`Remote server running on http://localhost:${PORT}`);
  console.log(`Module Federation entry: http://localhost:${PORT}/remoteEntry.js`);
});
