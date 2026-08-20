/**
 * API Key Verification Middleware
 * 
 * Checks for the presence and validity of the `x-api-key` header.
 * Compares the provided header value against `process.env.API_KEY`.
 */
function verifyApiKey(req, res, next) {
  const apiKey = req.headers['x-api-key'];

  // Check if x-api-key header exists
  if (!apiKey) {
    return res.status(401).json({
      error: "Unauthorized: Missing API key",
      message: "An 'x-api-key' header is required to access this endpoint."
    });
  }

  // Check if x-api-key value matches expected API_KEY from environment
  const expectedApiKey = process.env.API_KEY;
  if (apiKey !== expectedApiKey) {
    return res.status(401).json({
      error: "Unauthorized: Invalid API key",
      message: "The provided API key is invalid."
    });
  }

  // API key is valid, proceed to controller/handler
  next();
}

module.exports = verifyApiKey;
