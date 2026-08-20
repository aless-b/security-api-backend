require('dotenv').config();
const express = require('express');
const cors = require('cors');
const verifyApiKey = require('./middleware/auth');

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS for all cross-origin requests
app.use(cors());

// Middleware for parsing JSON bodies
app.use(express.json());

// -------------------------------------------------------------
// 1. Health Endpoint (Public / Unprotected)
// -------------------------------------------------------------
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// -------------------------------------------------------------
// 2. Protected GET Endpoint
// -------------------------------------------------------------
app.get('/api/data', verifyApiKey, (req, res) => {
  res.status(200).json({
    message: "Protected data",
    course: "Security Exercise",
    status: "success"
  });
});

// -------------------------------------------------------------
// 3. Protected POST Endpoint
// -------------------------------------------------------------
app.post('/api/data', verifyApiKey, (req, res) => {
  res.status(200).json({
    message: "POST received"
  });
});

// Start Server (only if executed directly, not required by tests)
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`API Key expected: ${process.env.API_KEY || '(not set)'}`);
  });
}

module.exports = app;
