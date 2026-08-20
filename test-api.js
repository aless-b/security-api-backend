require('dotenv').config();
const app = require('./src/server');

const TEST_PORT = 3999;
const VALID_KEY = process.env.API_KEY || 'SECRET_EDUCATIONAL_KEY_12345';

async function runTests() {
  const server = app.listen(TEST_PORT);
  console.log(`Test server running on port ${TEST_PORT}\n`);

  let failures = 0;

  async function testRequest(description, path, method, headers, expectedStatus, expectedBodyCheck) {
    try {
      const res = await fetch(`http://localhost:${TEST_PORT}${path}`, {
        method,
        headers
      });

      const body = await res.json();
      const statusOk = res.status === expectedStatus;
      const bodyOk = expectedBodyCheck(body);

      if (statusOk && bodyOk) {
        console.log(`✅ [PASS] ${description}`);
      } else {
        console.error(`❌ [FAIL] ${description}`);
        console.error(`   Received status ${res.status} (expected ${expectedStatus})`);
        console.error(`   Received body:`, body);
        failures++;
      }
    } catch (err) {
      console.error(`❌ [FAIL] ${description} - Exception: ${err.message}`);
      failures++;
    }
  }

  // Test 1: GET /health (No API Key) -> 200 OK
  await testRequest(
    'GET /health without API key returns status ok',
    '/health',
    'GET',
    {},
    200,
    body => body.status === 'ok'
  );

  // Test 2: GET /api/data without API Key -> 401 Unauthorized
  await testRequest(
    'GET /api/data without API key is rejected (401)',
    '/api/data',
    'GET',
    {},
    401,
    body => body.error && body.error.includes('Missing API key')
  );

  // Test 3: GET /api/data with invalid API Key -> 401 Unauthorized
  await testRequest(
    'GET /api/data with invalid API key is rejected (401)',
    '/api/data',
    'GET',
    { 'x-api-key': 'WRONG_KEY' },
    401,
    body => body.error && body.error.includes('Invalid API key')
  );

  // Test 4: GET /api/data with valid API Key -> 200 OK
  await testRequest(
    'GET /api/data with valid API key returns protected data',
    '/api/data',
    'GET',
    { 'x-api-key': VALID_KEY },
    200,
    body => body.message === 'Protected data' && body.status === 'success'
  );

  // Test 5: POST /api/data without API Key -> 401 Unauthorized
  await testRequest(
    'POST /api/data without API key is rejected (401)',
    '/api/data',
    'POST',
    {},
    401,
    body => body.error !== undefined
  );

  // Test 6: POST /api/data with valid API Key -> 200 OK
  await testRequest(
    'POST /api/data with valid API key returns confirmation message',
    '/api/data',
    'POST',
    { 'x-api-key': VALID_KEY },
    200,
    body => body.message === 'POST received'
  );

  server.close(() => {
    console.log('\n--- Test Summary ---');
    if (failures === 0) {
      console.log('All tests passed successfully!');
    } else {
      console.error(`${failures} test(s) failed.`);
      process.exitCode = 1;
    }
  });
}

runTests();
